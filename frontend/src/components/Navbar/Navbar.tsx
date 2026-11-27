import { useEffect, useRef, useState } from "react";

import "./Navbar.css";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Escape fecha o menu mobile (listener ativo só com o menu aberto)
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") {
        return;
      }

      // Se o foco estava num link do menu, devolve para o botão do menu
      if (navRef.current?.contains(document.activeElement)) {
        toggleRef.current?.focus();
      }

      setIsOpen(false);
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <header className="navbar">
      <div className="container navbar__content">
        <a
          href="#home"
          className="navbar__brand"
          onClick={closeMenu}
          aria-label="Ir para o início"
        >
          <span className="navbar__brand-name">
            João Gabriel
          </span>
        </a>

        <nav
          ref={navRef}
          id="primary-navigation"
          className={`navbar__nav ${
            isOpen ? "navbar__nav--open" : ""
          }`}
          aria-label="Navegação principal"
        >
          <ul className="navbar__links">
            <li>
              <a href="#home" onClick={closeMenu}>
                Início
              </a>
            </li>

            <li>
              <a href="#about" onClick={closeMenu}>
                Sobre
              </a>
            </li>

            <li>
              <a
                href="#experience"
                onClick={closeMenu}
              >
                Experiência
              </a>
            </li>

            <li>
              <a
                href="#projects"
                onClick={closeMenu}
              >
                Projetos
              </a>
            </li>

            <li>
              <a href="#skills" onClick={closeMenu}>
                Habilidades
              </a>
            </li>

            <li>
              <a
                href="#contact"
                onClick={closeMenu}
              >
                Contato
              </a>
            </li>
          </ul>
        </nav>

        <a
          href="/cv-joao.pdf"
          className="button button--primary navbar__cta"
          download
        >
          Baixar CV
        </a>

        <button
          ref={toggleRef}
          type="button"
          className={`navbar__toggle ${
            isOpen
              ? "navbar__toggle--open"
              : ""
          }`}
          onClick={() =>
            setIsOpen((current) => !current)
          }
          aria-label={
            isOpen
              ? "Fechar menu"
              : "Abrir menu"
          }
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}