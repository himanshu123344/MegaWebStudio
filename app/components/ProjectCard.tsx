import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PROJECT_GRADIENTS, type Project } from "@/lib/projects";
import CardImage from "./CardImage";

const TAG_COLORS = [
  "bg-violet-50 text-violet-700",
  "bg-violet-50 text-violet-700",
  "bg-emerald-50 text-emerald-700",
  "bg-amber-50 text-amber-700",
  "bg-rose-50 text-rose-700",
  "bg-cyan-50 text-cyan-700",
];

export default function ProjectCard({ project, index, priority = false }: { project: Project; index: number; priority?: boolean }) {
  const href = `/portfolio/${project.slug}`;
  return (
    <article className="group flex flex-col rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm transition hover:shadow-xl hover:shadow-slate-200/80 hover:-translate-y-0.5">
      <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
        {project.imageUrl ? (
          <CardImage src={project.imageUrl} alt={project.title} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" priority={priority} className="transition duration-500 group-hover:scale-105" />
        ) : (
          <div className={`absolute inset-0 bg-gradient-to-br ${PROJECT_GRADIENTS[index % PROJECT_GRADIENTS.length]}`} aria-hidden />
        )}
      </div>
      <div className="flex-1 p-6">
        <div className="flex items-center justify-between gap-3">
          <span className={`px-3 py-1 rounded-full text-xs font-bold ${TAG_COLORS[index % TAG_COLORS.length]}`}>{project.category}</span>
          {project.concept ? (
            <span className="shrink-0 rounded-full border border-cyan-200 bg-cyan-50 px-2.5 py-0.5 text-[11px] font-bold text-cyan-700" title="Our own sample design, not a client project">
              Concept project
            </span>
          ) : (
            project.clientName && <span className="text-xs text-slate-400 truncate">{project.clientName}</span>
          )}
        </div>
        <h3 className="mt-4 text-xl font-bold text-slate-900 leading-snug">
          <Link href={href} className="hover:text-violet-600 transition">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{project.summary}</p>
        {!project.concept && project.results[0] && (
          <p className="mt-2.5 text-sm font-bold text-violet-700">
            {project.results[0].value} <span className="font-medium text-slate-600">{project.results[0].label}</span>
          </p>
        )}
        {project.technologies.length > 0 && (
          <ul className="flex flex-wrap gap-1.5 mt-4">
            {project.technologies.slice(0, 4).map((t) => (
              <li key={t} className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-slate-100 text-slate-600">
                {t}
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="border-t border-slate-100 px-6 py-4">
        <Link href={href} className="inline-flex items-center gap-1 text-sm font-semibold text-violet-600 hover:text-violet-700" aria-label={`${project.concept ? "View concept" : "Read case study"}: ${project.title}`}>
          {project.concept ? "View Concept" : "View Case Study"} <ArrowRight className="w-3.5 h-3.5" aria-hidden />
        </Link>
      </div>
    </article>
  );
}
