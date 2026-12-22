import { getServices } from "@/content/services";
import { calendarLink, contactEmail, social } from "@/content/site";
import { ui } from "@/content/ui";
import { locales, localeName, routes } from "@/i18n/routes";
import { getPosts } from "@/lib/posts";
import { absoluteUrl } from "@/lib/seo";
import { getWorkGroups, metaDescription, splitTitle } from "@/lib/work";

export const dynamic = "force-static";

/** Sažetak za AI alate (llmstxt.org), iz istog sadržaja kao i stranice. Dopuna, ne zamjena za SEO. */
export function GET() {
  const insights = getPosts("insights");
  const lines = [
    "# dumancic.dev",
    "",
    `> ${ui.en.overview.what}`,
    "",
    ...ui.en.overview.rows.map(([k, v]) => `- ${k}: ${v}`),
    "",
    "## Services",
    ...getServices("en").map((s) => `- [${s.name}](${absoluteUrl(routes[s.key].en)}): ${s.card}`),
    "",
    "## Studio",
    `- [About Toni Dumančić](${absoluteUrl(routes.about.en)}): experience, awards, press`,
    `- [Software studio in Mostar](${absoluteUrl(routes.local.en)}): local work and remote collaboration`,
    `- [Contact](${absoluteUrl(routes.contact.en)}): ${contactEmail}`,
    `- [Book a call](${calendarLink})`,
    `- [GitHub](${social.github})`,
    `- [LinkedIn](${social.linkedin})`,
    "",
    "## Languages",
    ...locales.map((l) => `- [${localeName[l]}](${absoluteUrl(routes.home[l])})`),
    "",
    ...getWorkGroups().flatMap((g) => [
      `## Case studies: ${g.title}`,
      ...g.posts.map((p) => `- [${splitTitle(p.metadata.title).name}](${absoluteUrl(`/work/${p.slug}`)}): ${metaDescription(p.metadata.summary, 240)}`),
      "",
    ]),
    ...(insights.length
      ? ["## Insights", ...insights.map((p) => `- [${p.metadata.title}](${absoluteUrl(`/insights/${p.slug}`)}): ${p.metadata.summary}`), ""]
      : []),
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
