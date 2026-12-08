"use client";

import { useState } from "react";
import type { Project } from "@/data/projects";
import { categories, workMeta, type CategoryId } from "@/data/work";
import { T } from "@/lib/i18n";
import { getProjectThumb, periodToSortableValue } from "@/lib/projectUtils";
import WorkCard from "./WorkCard";

type Filter = "all" | CategoryId;

export default function WorkExplorer({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("all");

  const visible = projects
    .filter((project) => project.showInProjectsGrid !== false && workMeta[project.slug] && getProjectThumb(project))
    .sort((a, b) => periodToSortableValue(b.period) - periodToSortableValue(a.period));

  const filtered = visible.filter(
    (project) => filter === "all" || workMeta[project.slug].categories.includes(filter)
  );
  const active = categories.find((category) => category.id === filter);

  const options: { id: Filter; label: string }[] = [
    { id: "all", label: "All" },
    ...categories.map((category) => ({ id: category.id as Filter, label: category.label }))
  ];

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="분야별 프로젝트 필터">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => setFilter(option.id)}
            aria-pressed={filter === option.id}
            className={`type-nav rounded-full border px-4 py-1.5 transition ${
              filter === option.id
                ? "border-text-primary bg-primary text-black"
                : "border-text-primary/30 text-text-primary hover:bg-primary-subtle"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
      <div className="type-meta mt-4 min-h-[1.6em] text-text-primary" aria-live="polite">
        {active ? (
          <p>
            <T v={active.description} />
          </p>
        ) : null}
        {filter === "creative" ? <p className="text-muted">I design ways to step into the worlds you love.</p> : null}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <WorkCard key={project.slug} project={project} meta={workMeta[project.slug]} />
        ))}
      </div>
      <p className="type-meta mt-10 text-muted">
        {filtered.length} {filtered.length === 1 ? "project" : "projects"}
      </p>
    </div>
  );
}
