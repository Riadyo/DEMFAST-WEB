import type { MetadataRoute } from "next";
import { company, nav } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return nav.map(({ href }) => ({ url: new URL(href, company.url).toString() }));
}
