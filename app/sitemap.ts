import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", ...site.nav.map((item) => item.href), "/contact/", "/privacy/"];
  return routes.map((route) => ({ url: `${site.url}${route}`, changeFrequency: "monthly" }));
}
