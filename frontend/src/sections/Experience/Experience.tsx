import "./Experience.css";

const experiences = [
  {
    id: 1,
    period: "2025 — Atual",
    role: "Estagiário Desenvolvimento RPA",
    company: "Priner",
    description:
      "Desenvolvimento de automações e aplicações web, integração entre sistemas, consumo de APIs REST, manipulação e processamento de dados, além de apoio no levantamento de requisitos, realização de testes e elaboração de documentação técnica.",
  },
  {
    id: 2,
    period: "2025 — 2026",
    role: "Estagiário de TI",
    company: "Lions Club",
    description:
      "Suporte e orientação a usuários idosos e pessoas com deficiência visual na utilização de internet, smartphones, Windows e Pacote Office, prestando auxílio no uso de ferramentas digitais e na resolução de dúvidas relacionadas à tecnologia.",
  },
];

const education = [
  {
    id: 1,
    period: "2024 — 2026",
    course: "Análise e Desenvolvimento de Sistemas",
    institution: "Universidade Veiga de Almeida",
    status: "Em andamento",
    description:
      "Formação voltada para desenvolvimento de software, banco de dados, engenharia de sistemas e construção de aplicações.",
  },
  {
    id: 2,
    period: "2016 — 2019",
    course: "Técnico em Desenvolvimento Web",
    institution: "Colégio Santo Inácio",
    status: "Concluído",
    description:
      "Formação técnica voltada ao desenvolvimento de aplicações web, com conhecimentos em PHP, Laravel, SQL, HTML, CSS e JavaScript. Durante o curso, também foram abordados fundamentos de redes de computadores, arquitetura de computadores, banco de dados e conceitos relacionados ao desenvolvimento e funcionamento de sistemas.",
  },
];

export function Experience() {
  return (
    <section className="experience section" id="experience">
      <div className="container">
        <div className="section-heading">
          <h2 className="section-title">
            Experiência e formação
          </h2>
        </div>

        <div className="experience__columns">
          <div className="experience__column">
            <h3 className="experience__column-title">
              Experiência
            </h3>

            <div className="timeline">
              {experiences.map((item) => (
                <article
                  className="timeline__item"
                  key={item.id}
                >
                  <p className="timeline__period">
                    {item.period}
                  </p>

                  <h4 className="timeline__role">
                    {item.role}
                  </h4>

                  <p className="timeline__company">
                    {item.company}
                  </p>

                  <p className="timeline__description">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="experience__column">
            <h3 className="experience__column-title">
              Formação
            </h3>

            <div className="timeline">
              {education.map((item) => (
                <article
                  className="timeline__item"
                  key={item.id}
                >
                  <p className="timeline__period">
                    {item.period}
                  </p>

                  <h4 className="timeline__role">
                    {item.course}
                  </h4>

                  <p className="timeline__company">
                    {item.institution}

                    <span className="timeline__status">
                      {" · "}
                      {item.status}
                    </span>
                  </p>

                  <p className="timeline__description">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
