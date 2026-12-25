import type { MetadataRoute } from "next";
import { site } from "@/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/projects/gradestack/"].map((path) => ({ url: `${site.url}${path}` }));
}
