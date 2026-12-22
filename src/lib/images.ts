import path from "path";
import { cache } from "react";
import sharp from "sharp";

/** Stvarne dimenzije slike iz /public, da preglednik rezervira mjesto (bez CLS-a). */
export const imageSize = cache(async (src?: string): Promise<{ width: number; height: number } | undefined> => {
  if (!src?.startsWith("/")) return undefined;
  try {
    const { width, height } = await sharp(path.join(process.cwd(), "public", src)).metadata();
    return width && height ? { width, height } : undefined;
  } catch {
    return undefined;
  }
});
