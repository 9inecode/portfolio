import type { CSSProperties } from "react";
import type { Project } from "@/lib/content";

type Props = {
  variant: Project["cover"];
  accent: [string, string];
};

export default function ProjectCover({ variant, accent }: Props) {
  const style = { "--a": accent[0], "--b": accent[1] } as CSSProperties;

  if (variant === "game") {
    return (
      <div className="cover cover-game" style={style} aria-hidden="true">
        <div className="cover-game-glow" />
        <div className="cover-hud">
          <span className="cover-rec">REC</span>
          <span>LVL 07</span>
        </div>
        <div className="cover-planet" />
        <div className="cover-platform" />
        <div className="cover-game-title">PRESS START</div>
      </div>
    );
  }

  if (variant === "system") {
    return (
      <div className="cover cover-system" style={style} aria-hidden="true">
        <div className="cover-window">
          <div className="cover-side">
            <span className="cover-side-dot" />
            <span className="cover-side-line" />
            <span className="cover-side-line short" />
            <span className="cover-side-line" />
            <span className="cover-side-line short" />
          </div>
          <div className="cover-main">
            <div className="cover-main-top">
              <span className="cover-main-title" />
              <span className="cover-main-pill" />
            </div>
            <div className="cover-bars">
              <span style={{ height: "42%" }} />
              <span style={{ height: "74%" }} />
              <span style={{ height: "56%" }} />
              <span style={{ height: "92%" }} />
              <span style={{ height: "66%" }} />
              <span style={{ height: "84%" }} />
            </div>
            <div className="cover-rows">
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cover cover-web" style={style} aria-hidden="true">
      <div className="cover-browser">
        <div className="cover-browser-bar">
          <span className="cover-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="cover-url" />
        </div>
        <div className="cover-browser-body">
          <div className="cover-web-copy">
            <span className="cover-web-title" />
            <span className="cover-web-line" />
            <span className="cover-web-line short" />
            <span className="cover-web-btn" />
          </div>
          <div className="cover-web-art">
            <span className="cover-web-circle" />
            <span className="cover-web-block" />
          </div>
        </div>
      </div>
    </div>
  );
}
