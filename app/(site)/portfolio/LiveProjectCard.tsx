import { ExternalLink } from "lucide-react";
import type { LiveProject } from "@/lib/content/live-projects";
import CardImage from "@/app/components/CardImage";

/** Same look as ProjectCard, but it links to the live website instead of a case study page. */
export default function LiveProjectCard({ project, priority = false }: { project: LiveProject; priority?: boolean }) {
  return (
    <article className="group flex flex-col rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm transition hover:shadow-xl hover:shadow-slate-200/80 hover:-translate-y-0.5">
      <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
        <CardImage
          src={project.image}
          alt={`Screenshot of the ${project.name} website`}
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          priority={priority}
          className="object-top transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex-1 p-6">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-violet-50 text-violet-700">{project.category}</span>
        <h3 className="mt-4 text-xl font-bold text-slate-900 leading-snug">{project.name}</h3>
        <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{project.description}</p>
        <p className="mt-3 text-sm text-slate-600">
          <strong className="font-bold text-slate-900">Our role:</strong> {project.role}
        </p>
        <ul className="flex flex-wrap gap-1.5 mt-4" aria-label="Platform">
          {project.platform.map((t) => (
            <li key={t} className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-slate-100 text-slate-600">
              {t}
            </li>
          ))}
        </ul>
      </div>
      <div className="border-t border-slate-100 px-6 py-4">
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-600 hover:text-violet-700"
          aria-label={`Visit live site: ${project.name} (opens in a new tab)`}
        >
          Visit Live Site <ExternalLink className="w-3.5 h-3.5" aria-hidden />
        </a>
      </div>
    </article>
  );
}
