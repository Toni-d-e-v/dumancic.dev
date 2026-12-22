import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

/**
 * Crawleri koji sadržaj skupljaju za treniranje modela. Uključuju se tek kad
 * vlasnik to odobri: dovoljno je isprazniti ovaj popis.
 * Pretraga i dohvat na zahtjev korisnika (OAI-SearchBot, ChatGPT-User,
 * PerplexityBot, Claude-SearchBot, Claude-User, Googlebot, Bingbot) ostaju
 * otvoreni kroz pravilo "*". Google-Extended namjerno nije na popisu: osim
 * treniranja upravlja i prikazom u Geminiju. Detalji: docs/seo/MANUAL_ACTIONS.md.
 */
const trainingCrawlers = ["GPTBot", "ClaudeBot", "CCBot", "Applebot-Extended", "meta-externalagent", "Bytespider"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/api/" },
      ...(trainingCrawlers.length ? [{ userAgent: trainingCrawlers, disallow: "/" }] : []),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
