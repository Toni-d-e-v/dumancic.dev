import { notFound } from "next/navigation";

/**
 * Nepostojeće adrese. S više root layouta Next ne zna koji bi 404 prikazao,
 * pa ova ruta hvata ostatak i vraća naš 404 sa statusom 404.
 */
export const dynamic = "force-dynamic";

export default function Page() {
  notFound();
}
