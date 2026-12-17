import { getWorkGroups, splitTitle } from "@/lib/work";
import { SITE_URL } from "@/lib/seo";
import { about, calendarLink, contactEmail, person, services } from "@/content/site";

export const dynamic = "force-static";

/** Sažetak stranice za AI asistente (llmstxt.org): tko, što, projekti, kontakt. */
export function GET() {
  const lines = [
    `# dumancic.dev`,
    "",
    `> ${person.name} — Web3 & full-stack developer from ${person.location}. ${about.intro}`,
    "",
    "## Services",
    ...services.map((s) => `- ${s.title}: ${s.desc}`),
    "",
    ...getWorkGroups().flatMap((g) => [
      `## ${g.title}`,
      ...g.posts.map((p) => `- [${splitTitle(p.metadata.title).name}](${SITE_URL}/work/${p.slug}): ${p.metadata.summary}`),
      "",
    ]),
    "## Contact",
    `- [Book a call](${calendarLink})`,
    `- Email: ${contactEmail}`,
    `- [About](${SITE_URL}/about)`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
