import "./About.css";

export function About() {
  return (
    <section
      className="about section"
      id="about"
      aria-labelledby="about-title"
    >
      <div className="container">
        <div className="section-heading">
          <h2 id="about-title" className="section-title">
            Sobre mim
          </h2>
        </div>

        <div className="about__layout">
          <img
            src="/images/profile.jpg"
            alt="Foto profissional de João Gabriel"
            className="about__photo"
          />

          <div className="about__text">
            <p>
              Fiz o curso técnico em Desenvolvimento Web no Colégio
              Santo Inácio, onde estudei PHP, Laravel, SQL, HTML, CSS
              e JavaScript. Atualmente faço graduação em Análise e
              Desenvolvimento de Sistemas na Universidade Veiga de
              Almeida.
            </p>

            <p>
              No Lions Club, fiz estágio de TI dando suporte a idosos
              e pessoas com deficiência visual no uso de internet,
              smartphones, Windows e Pacote Office. Hoje sou
              estagiário de desenvolvimento RPA na Priner, onde, além
              de desenvolver automações e integrações, também dou
              apoio no levantamento de requisitos, nos testes e na
              documentação técnica.
            </p>

            <p>
              Meu foco agora é o desenvolvimento full stack: tenho
              estudado Java, Spring Boot e PostgreSQL e busco uma
              oportunidade para trabalhar com essas tecnologias.
            </p>
          </div>

          <div className="about__aside">
            <dl className="about__facts">
              <div>
                <dt>Localização</dt>
                <dd>Rio de Janeiro, Brasil</dd>
              </div>

              <div>
                <dt>Atualmente</dt>
                <dd>Estágio em desenvolvimento RPA na Priner</dd>
              </div>

              <div>
                <dt>Formação</dt>
                <dd>
                  Análise e Desenvolvimento de Sistemas —
                  Universidade Veiga de Almeida
                </dd>
              </div>
            </dl>

            <div className="about__actions">
              <a
                href="/cv-joao.pdf"
                download
                className="button button--primary"
              >
                Baixar CV
              </a>

              <a
                href="#contact"
                className="button button--secondary"
              >
                Entrar em contato
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
