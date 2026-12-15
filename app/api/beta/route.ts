import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { beta } from "@/lib/content";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PROVIDER_TIMEOUT_MS = 10_000;

// Límite de intentos por IP (best-effort, en memoria de cada instancia).
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const attempts = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (attempts.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    attempts.set(ip, recent);
    return true;
  }
  recent.push(now);
  attempts.set(ip, recent);
  if (attempts.size > 5000) attempts.clear();
  return false;
}

type BetaPayload = {
  email: string;
  source: "portfolio-beta";
  game: string;
  submittedAt: string;
};

/** Opción B: cualquier webhook que acepte POST JSON (Google Apps Script, Formspree, Make, Zapier…). */
async function sendToWebhook(url: string, payload: BetaPayload): Promise<void> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(PROVIDER_TIMEOUT_MS),
  });
  if (!res.ok) {
    throw new Error(`el webhook respondió ${res.status}`);
  }
}

/** Opción A: Web3Forms — aviso por correo sin servidor propio. */
async function sendViaWeb3Forms(accessKey: string, payload: BetaPayload): Promise<void> {
  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: accessKey,
      subject: "Nuevo registro a la beta de Yvy Maraey",
      from_name: "Portfolio · Registro beta",
      email: payload.email,
      replyto: payload.email,
      message: `Nuevo registro para la beta de ${payload.game} (${payload.submittedAt})`,
    }),
    signal: AbortSignal.timeout(PROVIDER_TIMEOUT_MS),
  });
  const json = (await res.json().catch(() => null)) as { success?: boolean } | null;
  if (!res.ok || !json?.success) {
    throw new Error(`Web3Forms respondió ${res.status}`);
  }
}

/** En desarrollo sin configuración: guarda los registros en .data/beta-signups.jsonl */
async function saveLocally(payload: BetaPayload): Promise<void> {
  const dir = path.join(process.cwd(), ".data");
  await mkdir(dir, { recursive: true });
  await appendFile(
    path.join(dir, "beta-signups.jsonl"),
    `${JSON.stringify(payload)}\n`,
    "utf8"
  );
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Solicitud inválida." }, { status: 400 });
  }

  const data = (body ?? {}) as Record<string, unknown>;
  const email = typeof data.email === "string" ? data.email.trim().toLowerCase() : "";
  const honeypot = typeof data.website === "string" ? data.website.trim() : "";

  // Bot: respondemos como si todo hubiera ido bien, pero no guardamos nada.
  if (honeypot) {
    return NextResponse.json({ ok: true });
  }

  if (!EMAIL_RE.test(email) || email.length > 254) {
    return NextResponse.json(
      { error: "El correo no parece válido." },
      { status: 400 }
    );
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "local";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Demasiados intentos seguidos. Espera unos minutos y vuelve a probar." },
      { status: 429 }
    );
  }

  const payload: BetaPayload = {
    email,
    source: "portfolio-beta",
    game: "Yvy Maraey — La Tierra Sin Mal",
    submittedAt: new Date().toISOString(),
  };

  const webhook = process.env.BETA_WEBHOOK_URL;
  const web3formsKey = process.env.BETA_WEB3FORMS_KEY;
  const isDev = process.env.NODE_ENV !== "production";

  try {
    if (webhook) {
      await sendToWebhook(webhook, payload);
    } else if (web3formsKey) {
      await sendViaWeb3Forms(web3formsKey, payload);
    } else if (isDev) {
      await saveLocally(payload);
    } else {
      console.error(
        "[beta] Sin proveedor configurado: define BETA_WEB3FORMS_KEY o BETA_WEBHOOK_URL en las variables de entorno."
      );
      return NextResponse.json({ error: beta.errorGeneric }, { status: 503 });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(
      "[beta] No se pudo guardar el registro:",
      err instanceof Error ? err.message : "error desconocido"
    );
    return NextResponse.json({ error: beta.errorGeneric }, { status: 502 });
  }
}
