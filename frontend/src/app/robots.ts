import type { MetadataRoute } from "next";
import { SEARCH_ENGINE_USER_AGENTS, SITE_IS_INDEXABLE } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  if (SITE_IS_INDEXABLE) {
    return { rules: { userAgent: "*", allow: "/" } };
  }

  return {
    rules: [
      { userAgent: [...SEARCH_ENGINE_USER_AGENTS], allow: "/" },
      { userAgent: "*", disallow: "/" },
    ],
  };
}
