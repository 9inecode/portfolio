"use client";

import { useEffect, useState } from "react";
import { profile } from "@/lib/content";

const links = [
  { href: "#servicios", label: "Servicios" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#trailer", label: "Tráiler" },
  { href: "#beta", label: "Beta" },
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#contacto", label: "Contacto" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="nav-wrap">
      <nav className={`nav ${scrolled ? "scrolled" : ""}`} aria-label="Navegación principal">
        <a href="#inicio" className="nav-logo" onClick={() => setOpen(false)}>
          <span className="logo-mark">{profile.brand}</span>
          <span className="logo-name">{profile.name}</span>
        </a>

        <ul className="nav-links">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>

        <a href="#contacto" className="nav-cta">
          Hablemos
        </a>

        <button
          type="button"
          className={`nav-burger ${open ? "open" : ""}`}
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>

        {open && (
          <div className="nav-mobile" id="menu-movil">
            {links.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            ))}
            <a href="#contacto" className="nav-mobile-cta" onClick={() => setOpen(false)}>
              Hablemos
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
