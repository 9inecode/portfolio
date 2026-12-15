import { processSteps, profile } from "@/lib/content";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section className="section" id="sobre-mi">
      <div className="container">
        <div className="about-grid">
          <Reveal>
            <div className="about-copy">
              <span className="eyebrow eyebrow-coral">05 — Sobre mí</span>
              <h2>Código, diseño y juego en la misma mesa.</h2>
              {profile.bio.map((paragraph) => (
                <p className="about-text" key={paragraph.slice(0, 24)}>
                  {paragraph}
                </p>
              ))}

              <h3 className="stack-title">Con lo que trabajo</h3>
              <ul className="stack-pills">
                {profile.stack.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="stats-grid">
              {profile.stats.map((stat) => (
                <div className="stat" key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="process">
          {processSteps.map((step, index) => (
            <Reveal key={step.number} delay={index * 80} className="cell">
              <div className="step">
                <span className="step-num">{step.number}</span>
                <h4>{step.title}</h4>
                <p>{step.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
