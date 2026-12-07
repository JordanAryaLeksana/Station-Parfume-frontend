import { env } from "@/lib/env";

export const SITE_NAME = "Station Parfume";

export const SITE_URL = env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).toString();
}

export const OPEN_GRAPH = {
  siteName: SITE_NAME,
  locale: "id_ID",
  type: "website",
} as const;

export const DEFAULT_OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Logo Station Parfume, atelier racik parfum dari Karawang sejak 2010",
};

export function jsonLd(data: Record<string, unknown>): { __html: string } {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
