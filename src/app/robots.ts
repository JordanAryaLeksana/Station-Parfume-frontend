import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/admin",
        "/akun",
        "/api/",
        "/checkout",
        "/daftar",
        "/login",
        "/oauth-success",
        "/pembayaran",
        "/pesanan",
        "/tas",
      ],
    },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
