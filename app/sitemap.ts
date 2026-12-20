import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/download", "/security", "/roadmap", "/changelog"].map((p) => ({ url: `https://veil.app${p}` }));
}
