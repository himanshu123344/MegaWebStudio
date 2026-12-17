import { readdirSync } from "node:fs";
import { join, relative } from "node:path";
import { NextResponse } from "next/server";

// Built once at build time: the server on the host does not have the public folder to read.
export const dynamic = "force-static";

/** Pictures that ship with the website (public/images), for the picture chooser in Admin → Content. */
export async function GET() {
  const root = join(process.cwd(), "public");
  const walk = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
      d.isDirectory() ? walk(join(dir, d.name)) : /\.(jpe?g|png|webp|avif)$/i.test(d.name) ? ["/" + relative(root, join(dir, d.name)).replace(/\\/g, "/")] : []
    );
  let images: string[] = [];
  try {
    images = walk(join(root, "images")).sort();
  } catch {
    images = [];
  }
  return NextResponse.json({ images });
}
