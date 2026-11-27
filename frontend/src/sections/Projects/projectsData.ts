export type ProjectStatus =
  | "concluido"
  | "em-desenvolvimento";

export const projectStatusLabel: Record<ProjectStatus, string> = {
  concluido: "Concluído",
  "em-desenvolvimento": "Em desenvolvimento",
};

export type Project = {
  /** Identificador único (ex.: "inventario-domestico"). */
  id: string;

  title: string;

  /** Resumo curto, exibido no card. */
  description: string;

  /** Problema que o projeto resolve. */
  problem?: string;

  /** Como o problema foi resolvido. */
  solution?: string;

  technologies: string[];

  /** Decisões técnicas relevantes, uma por item. */
  technicalDecisions?: string[];

  status: ProjectStatus;

  /**
   * Imagem opcional (caminho a partir de /public).
   * Sem imagem, o card é exibido sem a área de preview.
   */
  image?: {
    src: string;
    alt: string;
  };

  /** Links opcionais. Só são exibidos quando preenchidos. */
  githubUrl?: string;
  demoUrl?: string;
  videoUrl?: string;
};

/**
 * Projetos exibidos na seção "Projetos".
 * Enquanto a lista estiver vazia, a seção mostra
 * um aviso de que os projetos estão sendo organizados.
 */
export const projects: Project[] = [
  {
    id: "ecommerce",
    title: "E-commerce Full Stack",
    description:
      "Loja virtual com API REST em Java e Spring Boot e frontend em React e TypeScript, com área do cliente e painel administrativo.",
    problem:
      "Construir uma loja virtual completa, do catálogo ao pagamento, em que estoque, pedidos e pagamentos continuem consistentes mesmo com compras simultâneas e cada cliente só acesse os próprios dados.",
    solution:
      "API REST em Spring Boot organizada por funcionalidade (catálogo, estoque, carrinho, endereços, pedidos, pagamentos, imagens e usuários), com autenticação JWT e perfis de acesso. O frontend é uma SPA em React com a loja e um painel administrativo. Banco PostgreSQL versionado com Flyway, ambiente em Docker e testes, incluindo um teste de integração do checkout.",
    technologies: [
      "Java 21",
      "Spring Boot 4",
      "Spring Security",
      "React",
      "TypeScript",
      "Vite",
      "PostgreSQL 17",
      "Docker",
    ],
    technicalDecisions: [
      "Estoque sem venda acima do disponível: baixa com SELECT ... FOR UPDATE, restrição CHECK (quantidade ≥ 0) no banco e locks sempre na mesma ordem (id do produto) para evitar deadlock.",
      "Checkout em uma única transação: baixa de estoque, criação do pedido e limpeza do carrinho são desfeitas juntas se algo falhar.",
      "Ciclo de vida do pedido como máquina de estados; cancelar um pedido devolve o estoque.",
      "Pagamento desacoplado por interface: o valor cobrado vem sempre do banco, nunca do cliente, e um índice único impede dois pagamentos aprovados no mesmo pedido.",
      "JWT stateless com perfis verificados no backend; endereços e pedidos são sempre buscados por id + usuário, então o recurso de outro cliente responde 404.",
    ],
    status: "em-desenvolvimento",
    image: {
      src: "/images/projects/ecommerce.webp",
      alt: "Página inicial da loja: cabeçalho com busca e carrinho, banner principal e destaques de pagamento, acompanhamento e cancelamento de pedidos.",
    },
    githubUrl: "https://github.com/jgsantosx/ecommerce",
  },
  {
    id: "bot-concursos-rj",
    title: "Bot de Concursos e Vagas",
    description:
      "Bot em Python que monitora sites de concursos e vagas, analisa os editais com a API do Gemini e envia pelo Telegram as oportunidades que passam nos filtros.",
    problem:
      "Acompanhar novos concursos e vagas exige checar sites com frequência e ler cada edital para saber se a área, o salário e as datas interessam.",
    solution:
      "A cada 4 horas, o bot coleta as publicações do PCI Concursos e do Concursos no Brasil, descarta os links já analisados, extrai o texto da página ou do edital em PDF e usa o Gemini para obter cargo, salário, datas, banca e benefícios. As vagas que passam nos filtros de área e salário mínimo chegam ao Telegram em mensagem formatada, e um menu no próprio Telegram permite buscar na hora, pausar e ajustar os filtros.",
    technologies: [
      "Python",
      "Telegram Bot API",
      "Gemini API",
      "PostgreSQL",
      "SQLAlchemy",
      "BeautifulSoup",
      "Render",
    ],
    technicalDecisions: [
      "Histórico de links no PostgreSQL com chave primária e ON CONFLICT DO NOTHING: cada vaga é analisada e notificada uma única vez, mesmo depois de reiniciar o serviço.",
      "A IA responde em JSON (cargo, salário, datas, banca), e os filtros de área e salário mínimo são aplicados no código sobre esses campos.",
      "Quando a cota da API do Gemini acaba (erro 429), a vaga não é marcada como vista e volta a ser analisada no ciclo seguinte.",
      "No Render, um servidor Flask mínimo e um auto-ping a cada 10 minutos mantêm o serviço ativo; tokens e conexão com o banco vêm de variáveis de ambiente.",
    ],
    status: "concluido",
    githubUrl: "https://github.com/jgsantosx/bot_concursos_rj",
  },
];
