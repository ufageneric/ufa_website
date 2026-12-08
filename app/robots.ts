import type { MetadataRoute } from "next";
import { absolute } from "./site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/sign-in" },
    sitemap: absolute("/sitemap.xml"),
  };
}
