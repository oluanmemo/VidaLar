import type { Metadata } from "next";

import { heroMedia } from "@/lib/home-content";

export const siteName = "VidaLar Saúde";
export const siteUrl = "https://vidalarsaude.com.br";

export const siteKeywords = [
  "VidaLar Saúde",
  "home care",
  "atendimento domiciliar",
  "saúde domiciliar",
  "cuidador",
  "cuidador em São Paulo",
  "home care em São Paulo",
  "atendimento domiciliar em São Paulo",
  "equipe multidisciplinar",
  "atendimento 24 horas",
] as const;

export const defaultMetadataDescription =
  "A VidaLar Saúde oferece home care, atendimento domiciliar, cuidador e suporte em saúde domiciliar em São Paulo, com equipe multidisciplinar, cuidado humanizado e atendimento 24 horas.";

function buildMetadataTitle(title: string) {
  return `${title} | ${siteName}`;
}

function mergeKeywords(keywords: string[]) {
  return Array.from(new Set([...siteKeywords, ...keywords]));
}

type CreatePageMetadataOptions = {
  description: string;
  image?: string;
  keywords?: string[];
  noIndex?: boolean;
  path?: string;
  title: string;
};

export function createPageMetadata({
  description,
  image = heroMedia.src,
  keywords = [],
  noIndex = false,
  path = "/",
  title,
}: CreatePageMetadataOptions): Metadata {
  const fullTitle = buildMetadataTitle(title);
  const absoluteImage = image.startsWith("http")
    ? image
    : `${siteUrl}${image}`;

  return {
    title,
    description,
    keywords: mergeKeywords(keywords),
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName,
      locale: "pt_BR",
      type: "website",
      images: [
        {
          url: absoluteImage,
          alt: fullTitle,
          width: 1200,
          height: 630,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [absoluteImage],
    },
    robots: noIndex
      ? {
          index: false,
          follow: true,
        }
      : undefined,
  };
}
