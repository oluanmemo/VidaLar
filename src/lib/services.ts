export type ServiceCategory = "main" | "complementary";

export type Service = {
  benefits: string[];
  category: ServiceCategory;
  icon: string;
  idealCases: string[];
  imageAlt?: string;
  imageSrc?: string;
  longDescription: string;
  shortDescription: string;
  slug: string;
  supportingDescription: string;
  title: string;
};

export const services: Service[] = [
  {
    slug: "home-care",
    title: "Home Care",
    category: "main",
    icon: "stethoscope",
    shortDescription:
      "Planejamento assistencial em casa com supervisão de enfermagem e acompanhamento multiprofissional conforme a necessidade do paciente.",
    longDescription:
      "O Home Care da VidaLar organiza o cuidado domiciliar de forma integrada, respeitando a rotina da família e a condição clínica de cada paciente. O atendimento é estruturado com avaliação individual, definição de plano assistencial e acompanhamento próximo da equipe responsável.",
    supportingDescription:
      "Esse serviço pode envolver diferentes profissionais e níveis de apoio, sempre conforme indicação e necessidade real. A proposta é oferecer continuidade do cuidado com segurança, comunicação clara e presença técnica no ambiente domiciliar.",
    benefits: [
      "Mais continuidade no cuidado após alta hospitalar ou em situações crônicas.",
      "Acompanhamento organizado de acordo com a realidade clínica e familiar.",
      "Mais conforto para o paciente no ambiente em que se sente seguro.",
    ],
    idealCases: [
      "Recuperação após internações ou procedimentos recentes.",
      "Pacientes idosos ou fragilizados que precisam de assistência frequente.",
      "Situações em que a família precisa de suporte profissional no domicílio.",
    ],
    imageSrc: "/images/service-home-care.jpg",
    imageAlt:
      "Paciente em atendimento domiciliar com familiar e profissional de saúde.",
  },
  {
    slug: "cuidador",
    title: "Serviços de Cuidador",
    category: "main",
    icon: "heart-handshake",
    shortDescription:
      "Apoio à rotina diária com atenção à higiene, conforto, alimentação, mobilidade e organização do ambiente com segurança.",
    longDescription:
      "O serviço de cuidador oferece suporte prático e atento para as atividades do dia a dia, com foco em bem-estar, conforto e preservação da autonomia possível de cada paciente. A atuação é feita com respeito, discrição e alinhamento com os hábitos da casa.",
    supportingDescription:
      "Mais do que cumprir tarefas, o cuidador participa da rotina com presença humana e observação responsável. Isso ajuda a família a ter mais tranquilidade e o paciente a contar com acompanhamento contínuo no cotidiano.",
    benefits: [
      "Apoio regular para atividades essenciais da rotina diária.",
      "Mais segurança em deslocamentos, alimentação e momentos de higiene.",
      "Presença acolhedora que contribui para o conforto do paciente e da família.",
    ],
    idealCases: [
      "Pessoas idosas que precisam de supervisão ou auxílio diário.",
      "Pacientes com limitação de mobilidade ou maior fragilidade funcional.",
      "Famílias que precisam dividir responsabilidades de cuidado com apoio profissional.",
    ],
    imageSrc: "/images/service-cuidador.jpg",
    imageAlt: "Cuidadora servindo uma bebida para paciente idosa em casa.",
  },
  {
    slug: "acompanhamento",
    title: "Serviços de Acompanhamento",
    category: "main",
    icon: "calendar-check",
    shortDescription:
      "Presença qualificada em internações, exames e deslocamentos quando a família não pode estar ao lado do paciente.",
    longDescription:
      "O serviço de acompanhamento foi pensado para momentos em que o paciente precisa sair de casa, passar por exames, consultas ou períodos de observação, e a família não consegue estar presente o tempo todo. A atuação busca oferecer segurança prática e apoio humano ao longo de todo o processo.",
    supportingDescription:
      "Esse acompanhamento ajuda a reduzir inseguranças em deslocamentos e procedimentos de rotina, além de manter a família informada sobre o andamento do atendimento quando necessário.",
    benefits: [
      "Mais tranquilidade em exames, consultas e períodos de observação.",
      "Presença profissional em deslocamentos e compromissos de saúde.",
      "Apoio organizado para pacientes que não devem ficar sozinhos nessas situações.",
    ],
    idealCases: [
      "Consultas, exames ou procedimentos agendados fora de casa.",
      "Períodos de internação em que a família precisa de apoio complementar.",
      "Situações em que o paciente demanda companhia atenta durante deslocamentos.",
    ],
    imageSrc: "/images/service-acompanhamento.jpg",
    imageAlt:
      "Profissional acompanhando uma paciente idosa em conversa acolhedora.",
  },
  {
    slug: "monitoramento-de-pacientes",
    title: "Monitoramento de Pacientes",
    category: "main",
    icon: "activity",
    shortDescription:
      "Acompanhamento sistemático para condições crônicas ou fragilizadas, com orientação contínua e apoio à família.",
    longDescription:
      "O monitoramento de pacientes permite acompanhar sinais importantes da rotina assistencial com mais proximidade, especialmente em situações que exigem observação contínua e orientação recorrente. O objetivo é manter a família amparada e o cuidado mais bem organizado.",
    supportingDescription:
      "A forma de monitoramento varia conforme cada caso, podendo envolver visitas, observação de parâmetros e alinhamento constante com quem participa da rotina de cuidado. Tudo parte de uma avaliação responsável e individual.",
    benefits: [
      "Mais previsibilidade no acompanhamento de quadros que exigem atenção contínua.",
      "Apoio à família para identificar mudanças relevantes na rotina do paciente.",
      "Organização do cuidado com foco em segurança e resposta oportuna.",
    ],
    idealCases: [
      "Pacientes com condição crônica que precisam de observação frequente.",
      "Pessoas fragilizadas após alta ou em fases de maior instabilidade.",
      "Famílias que precisam de suporte mais próximo para conduzir a rotina de cuidados.",
    ],
    imageSrc: "/images/service-monitoramento.jpg",
    imageAlt:
      "Profissionais aferindo a pressão arterial de uma paciente idosa em casa.",
  },
  {
    slug: "consulta-medica-domiciliar",
    title: "Consulta Médica Domiciliar",
    category: "complementary",
    icon: "user-check",
    shortDescription:
      "Consultas clínicas em casa para situações do cotidiano, com mais conforto, segurança e orientação.",
    longDescription:
      "A consulta médica domiciliar leva avaliação clínica até a casa do paciente, oferecendo mais comodidade em situações em que o deslocamento é difícil, cansativo ou pouco indicado. O atendimento é conduzido com atenção ao histórico, ao momento de saúde e ao contexto familiar.",
    supportingDescription:
      "Esse serviço pode apoiar decisões assistenciais, orientar condutas e ajudar a organizar os próximos passos do cuidado, sempre dentro dos limites de uma avaliação responsável e individualizada.",
    benefits: [
      "Mais conforto para quem encontra dificuldade para sair de casa.",
      "Avaliação clínica feita no ambiente em que o paciente vive.",
      "Orientação mais próxima para a família em situações do cotidiano.",
    ],
    idealCases: [
      "Pacientes com mobilidade reduzida ou maior fragilidade.",
      "Famílias que precisam de avaliação médica no domicílio.",
      "Momentos em que o deslocamento pode gerar desgaste desnecessário.",
    ],
  },
  {
    slug: "procedimentos-especializados-de-enfermagem",
    title: "Procedimentos Especializados de Enfermagem",
    category: "complementary",
    icon: "clipboard-list",
    shortDescription:
      "Curativos, medicações e outros procedimentos executados com técnica, segurança e atenção individual.",
    longDescription:
      "Os procedimentos especializados de enfermagem são realizados no domicílio por profissionais habilitados, conforme avaliação e necessidade de cada caso. A proposta é oferecer suporte técnico com organização, cuidado e comunicação clara com a família.",
    supportingDescription:
      "A atuação pode incluir procedimentos pontuais ou recorrentes, sempre respeitando o contexto assistencial do paciente e as orientações pertinentes ao cuidado domiciliar.",
    benefits: [
      "Execução técnica de procedimentos no ambiente domiciliar.",
      "Mais comodidade para o paciente e para a família.",
      "Acompanhamento com foco em segurança e boa condução da rotina assistencial.",
    ],
    idealCases: [
      "Pacientes que precisam de curativos ou medicações no domicílio.",
      "Rotinas assistenciais que demandam apoio de enfermagem especializado.",
      "Situações em que a família precisa de suporte técnico complementar.",
    ],
  },
  {
    slug: "administracao-de-dieta-enteral",
    title: "Administração de Dieta Enteral",
    category: "complementary",
    icon: "apple",
    shortDescription:
      "Orientação e suporte para preparo, administração e acompanhamento da dieta enteral no domicílio.",
    longDescription:
      "A administração de dieta enteral exige rotina cuidadosa, técnica adequada e atenção constante a detalhes do preparo e da oferta. A VidaLar oferece suporte para conduzir esse processo com mais segurança no ambiente domiciliar.",
    supportingDescription:
      "O serviço ajuda a família a organizar a rotina alimentar, compreender etapas importantes do cuidado e contar com apoio profissional para manter o acompanhamento de forma responsável.",
    benefits: [
      "Mais segurança na rotina de administração da dieta enteral.",
      "Apoio profissional para orientar família e cuidadores.",
      "Organização do cuidado alimentar no ambiente domiciliar.",
    ],
    idealCases: [
      "Pacientes que dependem de dieta enteral em casa.",
      "Famílias que estão iniciando ou reorganizando essa rotina.",
      "Situações que exigem suporte técnico para condução mais segura do processo.",
    ],
  },
  {
    slug: "adaptacao-de-domicilios",
    title: "Adaptação de Domicílios",
    category: "complementary",
    icon: "home",
    shortDescription:
      "Avaliação do ambiente para tornar a casa mais segura, funcional e adequada à condição do paciente.",
    longDescription:
      "A adaptação de domicílios ajuda a identificar riscos, ajustar fluxos e propor melhorias para que a casa responda melhor às necessidades do paciente. O olhar é sempre prático: circulação, apoio, conforto e segurança no uso dos espaços.",
    supportingDescription:
      "Esse serviço pode contribuir tanto para situações temporárias quanto para rotinas de longo prazo, reduzindo barreiras e apoiando um cuidado mais funcional dentro de casa.",
    benefits: [
      "Mais segurança no uso diário dos ambientes da casa.",
      "Adequações pensadas para a rotina real do paciente e da família.",
      "Melhor organização do espaço para apoiar mobilidade e conforto.",
    ],
    idealCases: [
      "Pacientes com limitação de mobilidade ou maior risco de quedas.",
      "Casas que precisam de ajustes para receber cuidados contínuos.",
      "Famílias que desejam tornar o ambiente mais funcional e seguro.",
    ],
  },
  {
    slug: "servicos-personalizados",
    title: "Serviços Personalizados",
    category: "complementary",
    icon: "sliders",
    shortDescription:
      "Projetos assistenciais desenhados de forma individualizada para necessidades específicas de saúde.",
    longDescription:
      "Nem todo cuidado cabe em um formato pronto. Os serviços personalizados da VidaLar reúnem diferentes recursos assistenciais para estruturar um atendimento coerente com a condição clínica, a rotina e as prioridades de cada família.",
    supportingDescription:
      "A proposta é construir soluções sob medida, com diálogo, clareza e avaliação cuidadosa, evitando excessos e concentrando esforços no que realmente faz sentido para o caso.",
    benefits: [
      "Composição assistencial ajustada ao contexto de cada paciente.",
      "Mais flexibilidade para atender necessidades específicas.",
      "Planejamento construído com escuta e alinhamento com a família.",
    ],
    idealCases: [
      "Situações que combinam mais de um tipo de necessidade assistencial.",
      "Famílias que buscam um arranjo de cuidado sob medida.",
      "Casos em que o acompanhamento precisa ser desenhado de forma individual.",
    ],
  },
];

export const mainServices = services.filter(
  (service) => service.category === "main",
);

export const complementaryServices = services.filter(
  (service) => service.category === "complementary",
);

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function getRelatedServices(currentSlug: string, limit = 3) {
  const currentService = getServiceBySlug(currentSlug);

  if (!currentService) {
    return services.slice(0, limit);
  }

  const sameCategory = services.filter(
    (service) =>
      service.slug !== currentSlug && service.category === currentService.category,
  );

  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }

  const fallback = services.filter(
    (service) =>
      service.slug !== currentSlug && service.category !== currentService.category,
  );

  return [...sameCategory, ...fallback].slice(0, limit);
}
