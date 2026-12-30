import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/download", "/security", "/roadmap", "/changelog", "/privacy"].map((p) => ({ url: `https://getveilapp.vercel.app${p}` }));
}
