import { profile } from "@/lib/content";
import RotatingRole from "./RotatingRole";
import Reveal from "./Reveal";
import { ArrowDown, ArrowUpRight, GamepadIcon, SparkIcon, SystemIcon, WebIcon } from "./Icons";

export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-pill">
            <span className="dot" aria-hidden="true" />
            {profile.availability}
          </p>

          <h1>
            Convierto ideas en <RotatingRole roles={profile.roles} /> que se disfrutan.
          </h1>

          <p className="hero-lead">
            Soy <strong>{profile.name}</strong>, desarrollador creativo. Diseño y programo
            videojuegos, software para negocios y sitios web que se sienten vivos — de la
            primera idea al lanzamiento.
          </p>

          <div className="hero-actions">
            <a href="#proyectos" className="btn btn-primary">
              Ver proyectos
              <ArrowDown size={18} />
            </a>
            <a href="#contacto" className="btn btn-ghost">
              Hablemos
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>

        <Reveal className="hero-stage-wrap" delay={150}>
          <div className="hero-stage" aria-hidden="true">
            <div className="stage-blob" />
            <div className="stage-ring" />
            <svg className="stage-squiggle" viewBox="0 0 120 40" fill="none">
              <path
                d="M4 24c10-18 18 12 28-2s18 12 28-2 18 12 28-2 18 12 28-2"
                stroke="var(--coral)"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </svg>

            <div className="card-float card-game">
              <span className="card-icon-badge">
                <GamepadIcon size={26} />
              </span>
              <div>
                <div className="card-label">Videojuegos</div>
                <div className="card-sub">Unity · Godot · Game design</div>
              </div>
            </div>

            <div className="card-float card-system">
              <span className="card-icon-badge">
                <SystemIcon size={26} />
              </span>
              <div className="mini-bars">
                <span style={{ height: "38%" }} />
                <span style={{ height: "72%" }} />
                <span style={{ height: "54%" }} />
                <span style={{ height: "92%" }} />
                <span style={{ height: "64%" }} />
              </div>
              <div>
                <div className="card-label">Sistemas</div>
                <div className="card-sub">Web apps · Automatización</div>
              </div>
            </div>

            <div className="card-float card-web">
              <span className="card-icon-badge">
                <WebIcon size={26} />
              </span>
              <div>
                <div className="card-label">Páginas web</div>
                <div className="card-sub">Diseño · Código · SEO</div>
              </div>
            </div>

            <div className="badge-spin">
              <svg viewBox="0 0 120 120" className="badge-ring">
                <defs>
                  <path
                    id="badge-circle"
                    d="M60,60 m-42,0 a42,42 0 1,1 84,0 a42,42 0 1,1 -84,0"
                  />
                </defs>
                <text>
                  <textPath href="#badge-circle" startOffset="0">
                    DISPONIBLE PARA PROYECTOS • HABLEMOS •
                  </textPath>
                </text>
              </svg>
              <span className="badge-core">
                <SparkIcon size={26} />
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
