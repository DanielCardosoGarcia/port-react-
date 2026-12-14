import { useEffect, useState } from "react";
import { navLinks, profile } from "../data";

// Barra fixa no topo. No celular o botão ☰ abre um menu em tela cheia;
// no desktop os links aparecem direto na barra.
export default function Header() {
  const [open, setOpen] = useState(false);

  // Trava a rolagem da página enquanto o menu está aberto e fecha com ESC.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="header">
      <div className="container header__bar">
        <a href="#inicio" className="brand" onClick={() => setOpen(false)}>
          <span className="brand__logo">{profile.initials}</span>
          <span className="brand__name">{profile.name}</span>
        </a>

        <nav className="nav-desktop" aria-label="Principal">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href}>{l.label}</a>
          ))}
        </nav>

        <button
          className="menu-btn"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
        >
          <span className={`burger ${open ? "burger--open" : ""}`} />
        </button>
      </div>

      {open && (
        <nav className="nav-mobile" aria-label="Menu">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
