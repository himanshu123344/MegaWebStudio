import { llmsIndex } from "@/lib/llms";

// Built with the site and refreshed whenever content is saved in the admin panel.
export const dynamic = "force-static";

export async function GET() {
  return new Response(await llmsIndex(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
