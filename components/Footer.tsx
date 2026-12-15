import { profile } from "@/lib/content";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>
          © {year} {profile.name} · Hecho a mano, sin plantillas.
        </span>
        <a href="#inicio" className="footer-top">
          Volver arriba ↑
        </a>
      </div>
    </footer>
  );
}
