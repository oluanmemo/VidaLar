import { mainServices } from "@/lib/services";

export type NavigationChildItem = {
  description?: string;
  href: string;
  label: string;
  subtitle?: string;
};

export type NavigationItem = {
  children?: readonly NavigationChildItem[];
  href: string;
  label: string;
};

const serviceSubtitles: Record<string, string> = {
  "home-care": "Atendimento completo em casa",
  "cuidador": "Rotina diária e suporte",
  "acompanhamento": "Consultas e deslocamentos",
  "monitoramento-de-pacientes": "Acompanhamento contínuo",
};

const servicePreviews: Record<string, string> = {
  "home-care": "Atendimento completo em casa com equipe especializada, focado em conforto, segurança e continuidade do cuidado.",
  "cuidador": "Apoio diário com foco em bem-estar, higiene e rotina do paciente.",
};

export const servicesNavigation = [
  ...mainServices.map((service) => ({
    href: `/servicos/${service.slug}`,
    label: service.title,
    subtitle: serviceSubtitles[service.slug],
    description: servicePreviews[service.slug] || service.shortDescription,
  })),
  {
    href: "/servicos",
    label: "Ver todos os serviços",
    subtitle: "Visão geral completa",
    description: "Conheça todas as soluções de atendimento domiciliar da VidaLar Saúde.",
  },
] as const;

export const primaryNavigation: readonly NavigationItem[] = [
  { href: "/", label: "Início" },
  { href: "/quem-somos", label: "Quem Somos" },
  { href: "/servicos", label: "Serviços", children: servicesNavigation },
  { href: "/abrangencia", label: "Abrangência" },
  { href: "/trabalhe-conosco", label: "Trabalhe Conosco" },
  { href: "/contato", label: "Contato" },
] as const;

export const desktopNavigation = primaryNavigation.filter(
  (item) => item.href !== "/trabalhe-conosco",
);

export const footerNavigation = primaryNavigation.filter(
  (item) => item.href !== "/trabalhe-conosco",
);

const mapsQuery =
  "Rua Maestro Cardim, 1191 - 5º andar - sala 52 - Liberdade, São Paulo - SP, 01323-001";

export const siteContact = {
  addressLine1: "Rua Maestro Cardim, 1191 – 5° andar – sala 52 – Liberdade",
  addressLine2: "São Paulo – SP / CEP 01323-001",
  availability: "Central de Atendimento 24 horas",
  email: "contato@vidalarsaude.com.br",
  emailHref: "mailto:contato@vidalarsaude.com.br",
  mapsEmbedSrc: `https://www.google.com/maps?q=${encodeURIComponent(mapsQuery)}&z=16&output=embed`,
  mapsHref: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`,
  phoneDisplay: "(11) 3171-3178",
  phoneHref: "tel:+551131713178",
  whatsAppDisplay: "(11) 3171-3178",
  whatsAppHref:
    "https://wa.me/551131713178?text=Olá%2C%20gostaria%20de%20mais%20informações%20sobre%20os%20serviços%20da%20VidaLar%20Saúde.",
  googleReviewsHref: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("VidaLar Saúde Rua Maestro Cardim São Paulo")}`,
} as const;
