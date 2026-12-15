import { services } from "@/lib/content";
import Reveal from "./Reveal";
import { ArrowUpRight, BoltIcon, GamepadIcon, SystemIcon, WebIcon } from "./Icons";

const icons = {
  game: GamepadIcon,
  system: SystemIcon,
  web: WebIcon,
};

export default function Services() {
  return (
    <section className="section" id="servicios">
      <div className="container">
        <Reveal>
          <div className="section-head">
            <span className="eyebrow">01 — Qué hago</span>
            <h2>Tres formas de dar vida a tus ideas.</h2>
            <p className="lead">
              Puedes contratar una sola o combinarlas: un juego que promociona tu negocio, un
              sistema con una web que lo explica de maravilla.
            </p>
          </div>
        </Reveal>

        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = icons[service.icon];
            return (
              <Reveal key={service.number} delay={index * 90} className="cell">
                <article className={`service-card tone-${service.tone}`}>
                  <div className="service-top">
                    <span className="service-icon">
                      <Icon size={30} />
                    </span>
                    <span className="service-num">{service.number}</span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <ul className="service-list">
                    {service.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}

          <Reveal delay={270} className="cell">
            <article className="service-card cta-card">
              <span className="service-icon cta-icon">
                <BoltIcon size={28} />
              </span>
              <div>
                <h3>¿Tienes algo distinto en mente?</h3>
                <p>
                  Un juego raro, un sistema imposible o una web que nadie haya hecho así.
                  Escríbeme y lo aterrizamos juntos.
                </p>
              </div>
              <a href="#contacto" className="cta-link">
                Cuéntame tu idea
                <ArrowUpRight size={18} />
              </a>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
