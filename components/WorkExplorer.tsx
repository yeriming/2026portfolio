"use client";

import { useState } from "react";
import type { Project } from "@/data/projects";
import { roles, themes, workMeta, type RoleId, type ThemeId } from "@/data/work";
import { getProjectThumb, periodToSortableValue } from "@/lib/projectUtils";
import WorkCard from "./WorkCard";

type Filter = "all" | ThemeId;
type RoleFilter = "all" | RoleId;

export default function WorkExplorer({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [roleFilter, setRoleFilter] = useState<RoleFilter>("all");

  const visible = projects
    .filter((project) => project.showInProjectsGrid !== false && workMeta[project.slug] && getProjectThumb(project))
    .sort((a, b) => periodToSortableValue(b.period) - periodToSortableValue(a.period));

  const filtered = visible.filter(
    (project) =>
      (filter === "all" || workMeta[project.slug].themes.includes(filter)) &&
      (roleFilter === "all" || workMeta[project.slug].roles.includes(roleFilter))
  );
  const activeTheme = themes.find((theme) => theme.id === filter);
  const activeRole = roles.find((role) => role.id === roleFilter);

  const options: { id: Filter; label: string }[] = [
    { id: "all", label: "All" },
    ...themes.map((theme) => ({ id: theme.id as Filter, label: theme.label }))
  ];
  const roleOptions: { id: RoleFilter; label: string }[] = [
    { id: "all", label: "All" },
    ...roles.map((role) => ({ id: role.id as RoleFilter, label: role.label }))
  ];
  const chip = (active: boolean) =>
    `type-nav rounded-full border px-4 py-1.5 transition ${
      active ? "border-text-primary bg-primary text-black" : "border-text-primary/30 text-text-primary hover:bg-primary-subtle"
    }`;

  return (
    <div>
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by theme">
          <span className="type-meta w-14 shrink-0 font-semibold text-text-primary">Theme</span>
          {options.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setFilter(option.id)}
              aria-pressed={filter === option.id}
              className={chip(filter === option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter projects by my role">
          <span className="type-meta w-14 shrink-0 font-semibold text-text-primary">Role</span>
          {roleOptions.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setRoleFilter(option.id)}
              aria-pressed={roleFilter === option.id}
              className={chip(roleFilter === option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
      <div className="type-meta mt-4 min-h-[1.6em] space-y-1 text-text-primary">
        {activeTheme ? <p>{activeTheme.description}</p> : null}
        {activeRole ? <p>{activeRole.description}</p> : null}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <WorkCard key={project.slug} project={project} meta={workMeta[project.slug]} />
        ))}
      </div>
      {filtered.length === 0 ? (
        <p className="type-body mt-8 text-text-primary">이 조합에 해당하는 프로젝트가 없습니다.</p>
      ) : null}
      <p className="type-meta mt-10 text-text-primary">
        {filtered.length} {filtered.length === 1 ? "project" : "projects"}
      </p>
    </div>
  );
}
