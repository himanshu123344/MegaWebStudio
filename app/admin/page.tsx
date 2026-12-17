import { getAdmin } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";
import LoginForm from "./_components/LoginForm";
import AdminDashboard, { type AdminTab } from "./_components/AdminDashboard";

const TABS: AdminTab[] = ["overview", "content", "inquiries", "proposals", "blog", "portfolio", "reviews", "seo", "settings"];

type Props = { searchParams: Promise<{ tab?: string }> };

export default async function AdminPage({ searchParams }: Props) {
  const admin = await getAdmin();
  if (!admin) return <LoginForm />;

  const { tab } = await searchParams;
  const initialTab = TABS.includes(tab as AdminTab) ? (tab as AdminTab) : "overview";

  const [newInquiries, totalInquiries, publishedPosts, draftPosts, projects, recent] = await Promise.all([
    prisma.inquiry.count({ where: { status: "NEW" } }),
    prisma.inquiry.count(),
    prisma.blogPost.count({ where: { published: true } }),
    prisma.blogPost.count({ where: { published: false } }),
    prisma.project.count(),
    prisma.inquiry.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      select: { id: true, name: true, service: true, status: true, createdAt: true },
    }),
  ]);

  return (
    <AdminDashboard
      admin={{ name: admin.name, email: admin.email }}
      initialTab={initialTab}
      stats={{ newInquiries, totalInquiries, publishedPosts, draftPosts, projects }}
      recentInquiries={recent.map((r) => ({ ...r, createdAt: r.createdAt.toISOString() }))}
    />
  );
}
