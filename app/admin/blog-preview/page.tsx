import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/admin-auth";
import BlogPreview from "./BlogPreview";

export const metadata: Metadata = { title: "Post preview", robots: { index: false, follow: false } };

/** Preview of the post being edited, read from this browser. Nothing is saved. Admin only, checked on the server. */
export default async function BlogPreviewPage() {
  if (!(await isAdmin())) redirect("/admin");
  return <BlogPreview />;
}
