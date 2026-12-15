"use client";

import { useState } from "react";
import { trailer } from "@/lib/content";
import Reveal from "./Reveal";
import { PlayIcon } from "./Icons";

export default function Trailer() {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="section section-trailer" id="trailer">
      <div className="container">
        <Reveal>
          <div className="section-head">
            <span className="eyebrow eyebrow-coral">03 — Tráiler</span>
            <h2>{trailer.title}</h2>
            <p className="lead">{trailer.description}</p>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className={`trailer-frame ${playing ? "is-playing" : ""}`}>
            {playing ? (
              <video
                className="trailer-video"
                src={trailer.video}
                poster={trailer.poster}
                controls
                autoPlay
                playsInline
                preload="auto"
              >
                Tu navegador no admite video HTML5.
              </video>
            ) : (
              <button
                type="button"
                className="trailer-poster"
                onClick={() => setPlaying(true)}
                aria-label={`Reproducir el tráiler de ${trailer.game}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={trailer.poster}
                  alt={`Fotograma del tráiler de ${trailer.game}: personaje junto a una fogata en un campamento nocturno`}
                />
                <span className="trailer-badge">
                  <PlayIcon size={11} />
                  Tráiler · {trailer.duration}
                </span>
                <span className="trailer-play">
                  <PlayIcon size={36} />
                </span>
                <span className="trailer-caption">
                  <strong>{trailer.game}</strong>
                  <small>{trailer.caption}</small>
                </span>
              </button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
