import "./Hero.css";

export function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero__content">
        <div className="hero__text">
          <h1 className="hero__title">
            <span className="hero__name">João Gabriel</span>{" "}
            <span className="hero__role">
              Desenvolvedor Full Stack Júnior
            </span>
          </h1>

          <p className="hero__description">
            Atualmente faço estágio em desenvolvimento RPA na Priner,
            onde trabalho com automação de processos, aplicações web,
            APIs REST e processamento de dados. Em paralelo, estou
            aprofundando meus conhecimentos em Java e Spring Boot.
          </p>

          <div className="hero__actions">
            <a
              href="#projects"
              className="button button--primary hero__button"
            >
              Ver projetos
            </a>
          </div>

          <div className="hero__socials">
            <a
              href="https://github.com/Jgsantosx"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/jgsantosx/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
