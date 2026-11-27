import "./Contact.css";

type ContactChannel = {
  label: string;
  href: string;
  text: string;
};

const channels: ContactChannel[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/jgsantosx/",
    text: "linkedin.com/in/jgsantosx",
  },
  {
    label: "GitHub",
    href: "https://github.com/Jgsantosx",
    text: "github.com/Jgsantosx",
  },
];

export function Contact() {
  return (
    <section className="contact section" id="contact">
      <div className="container">
        <div className="section-heading">
          <h2 className="section-title">Contato</h2>

          <p className="section-description">
            Estou em busca de oportunidades como desenvolvedor e
            aberto a novas conexões profissionais. O LinkedIn é o
            melhor caminho para conversarmos.
          </p>
        </div>

        <ul className="contact__channels">
          {channels.map((channel) => (
            <li className="contact__channel" key={channel.label}>
              <span className="contact__channel-label">
                {channel.label}
              </span>

              <a
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__channel-link"
              >
                {channel.text}
                <span aria-hidden="true"> ↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
