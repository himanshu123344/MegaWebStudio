"use client";

import { useState } from "react";
import type { Project } from "@/lib/projects";
import ProjectCard from "@/app/components/ProjectCard";

export default function PortfolioGrid({ projects }: { projects: Project[] }) {
  const filters = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
  const [selected, setSelected] = useState("All");
  const filtered = selected === "All" ? projects : projects.filter((p) => p.category === selected);

  return (
    <>
      <div className="flex flex-wrap gap-2.5 mb-10" role="group" aria-label="Filter projects by category">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setSelected(f)}
            aria-pressed={selected === f}
            className={`px-4 py-2.5 rounded-xl text-sm font-semibold border transition ${
              selected === f ? "bg-slate-900 text-white border-slate-900 shadow-md" : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={projects.indexOf(p)} priority={i < 3} />
        ))}
      </div>
    </>
  );
}
