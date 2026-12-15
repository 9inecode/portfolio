import { profile } from "@/lib/content";
import Reveal from "./Reveal";
import { ArrowUpRight, SparkIcon } from "./Icons";

export default function Contact() {
  return (
    <section className="section section-contact" id="contacto">
      <div className="container">
        <Reveal>
          <div className="contact-panel">
            <SparkIcon size={34} className="contact-spark spark-a" />
            <SparkIcon size={22} className="contact-spark spark-b" />
            <SparkIcon size={26} className="contact-spark spark-c" />

            <span className="eyebrow eyebrow-lime">06 — Contacto</span>
            <h2>
              ¿Hacemos algo <em>increíble</em> juntos?
            </h2>
            <p>
              Cuéntame qué tienes en mente: un juego, un sistema para tu negocio o una web que
              necesitas ya. Respondo normalmente en menos de 24 horas.
            </p>

            <div className="contact-actions">
              <a href={`mailto:${profile.email}`} className="btn btn-mail">
                Escríbeme
                <ArrowUpRight size={18} />
              </a>
              <a href={`mailto:${profile.email}`} className="contact-email">
                {profile.email}
              </a>
            </div>

            <div className="socials">
              {profile.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
