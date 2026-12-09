import { revalidatePath } from "next/cache";

/** Refresh every public page after admin content changes. */
export function revalidateSite() {
  revalidatePath("/", "layout");
}
