import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSiteSettings, whatsappLink } from "@/lib/site";
import { toExplorerCategories } from "@/lib/service-meta";
import Breadcrumbs from "@/app/components/Breadcrumbs";
import ServiceCard from "@/app/components/ServiceCard";
import CtaBanner from "@/app/components/CtaBanner";
import { CategoryIcon } from "@/app/components/icons";
import { container, eyebrow, lead } from "@/app/components/ui";

type Props = { params: Promise<{ categorySlug: string }> };

async function getCategory(slug: string) {
  return prisma.serviceCategory.findUnique({
    where: { slug },
    include: { services: { orderBy: { title: "asc" } } },
  });
}

export async function generateStaticParams() {
  const cats = await prisma.serviceCategory.findMany({ select: { slug: true } });
  return cats.map((c) => ({ categorySlug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { categorySlug } = await params;
  const cat = await getCategory(categorySlug);
  if (!cat) return {};
  return {
    title: { absolute: cat.seoTitle || `${cat.title} Services | MegaWebStudio` },
    description: cat.seoDesc || cat.shortDesc,
    alternates: { canonical: `/services/${cat.slug}` },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { categorySlug } = await params;
  const [category, settings] = await Promise.all([getCategory(categorySlug), getSiteSettings()]);
  if (!category) notFound();
  const [data] = toExplorerCategories([category]);

  return (
    <>
      <section className="bg-slate-50 border-b border-slate-200">
        <div className={`${container} py-14 sm:py-16`}>
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Services", href: "/services" },
              { name: category.title, href: `/services/${category.slug}` },
            ]}
          />
          <div className="mt-8 flex items-start gap-5">
            <span className="hidden sm:flex w-14 h-14 rounded-2xl bg-white border border-slate-200 shadow-sm items-center justify-center shrink-0">
              <CategoryIcon name={category.icon} className="w-6 h-6" />
            </span>
            <div className="max-w-3xl">
              <p className={eyebrow}>{data.services.length} Specialised Services</p>
              <h1 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">{category.title} Services</h1>
              <p className={`${lead} mt-4`}>{category.shortDesc}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className={`${container} grid sm:grid-cols-2 lg:grid-cols-4 gap-6`}>
          {data.services.map((s) => (
            <ServiceCard key={s.id} s={s} />
          ))}
        </div>
      </section>

      <CtaBanner title={`Need ${category.title}? Let's talk.`} whatsapp={whatsappLink(settings.whatsappNumber)} />
    </>
  );
}
