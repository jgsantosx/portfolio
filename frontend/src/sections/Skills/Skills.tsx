import "./Skills.css";

type SkillGroup = {
  title: string;
  items: string[];
};

const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React",
      "Vite",
    ],
  },
  {
    title: "Backend",
    items: [
      "Java",
      "Spring Boot",
      "Python",
      "Django",
      "Node.js",
      "Express",
    ],
  },
  {
    title: "Banco de dados",
    items: ["SQL", "PostgreSQL", "MySQL"],
  },
  {
    title: "Automação",
    items: ["Power Automate", "Selenium"],
  },
  {
    title: "Ferramentas",
    items: [
      "Docker",
      "Git",
      "GitHub",
      "Linux / WSL2",
      "Android",
    ],
  },
];

export function Skills() {
  return (
    <section className="skills section" id="skills">
      <div className="container">
        <div className="section-heading">
          <h2 className="section-title">Habilidades</h2>

          <p className="section-description">
            Linguagens, frameworks e ferramentas que uso
            ou estou estudando.
          </p>
        </div>

        <div className="skills__groups">
          {skillGroups.map((group) => (
            <div
              className="skills__group"
              key={group.title}
            >
              <h3 className="skills__group-title">
                {group.title}
              </h3>

              <ul className="skills__list">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
