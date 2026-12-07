import { readFile } from "node:fs/promises";
import { join } from "node:path";

export async function getFontData() {
  const directory = join(process.cwd(), "public", "fonts");
  const [cabinetGrotesk, clashDisplay] = await Promise.all([
    readFile(join(directory, "CabinetGrotesk-Medium.ttf")),
    readFile(join(directory, "ClashDisplay-Semibold.ttf")),
  ]);
  return { cabinetGrotesk, clashDisplay };
}
