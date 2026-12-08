"use client";

import { useEffect, useRef, useState } from "react";
import type { Project } from "@/data/projects";
import { categories, tracks, workMeta, type CategoryId, type TrackId } from "@/data/work";
import { T } from "@/lib/i18n";
import { getProjectThumb, periodToSortableValue } from "@/lib/projectUtils";
import WorkCard from "./WorkCard";

type Role = "all" | TrackId;
type Field = "all" | CategoryId;

function FilterRow<Id extends string>({
  name,
  options,
  value,
  onChange
}: {
  name: string;
  options: { id: Id; label: string }[];
  value: Id;
  onChange: (id: Id) => void;
}) {
  return (
    <div className="grid gap-2 sm:grid-cols-[64px_1fr] sm:items-start">
      <p className="type-nav pt-1.5 font-semibold text-text-primary">{name}</p>
      <div className="flex flex-wrap gap-2" role="group" aria-label={name}>
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            onClick={() => onChange(option.id)}
            aria-pressed={value === option.id}
            className={`type-nav rounded-full border px-4 py-1.5 transition ${
              value === option.id
                ? "border-text-primary bg-primary text-black"
                : "border-text-primary/30 text-text-primary hover:bg-primary-subtle"
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function WorkExplorer({ projects, initialRole = "all" }: { projects: Project[]; initialRole?: Role }) {
  const [role, setRole] = useState<Role>(initialRole);
  const [field, setField] = useState<Field>("all");
  const rootRef = useRef<HTMLDivElement>(null);

  // A role link (/work?for=...) opens straight at the filtered list.
  useEffect(() => {
    if (initialRole !== "all") rootRef.current?.closest("section")?.scrollIntoView({ behavior: "auto" });
  }, [initialRole]);

  const changeRole = (id: Role) => {
    setRole(id);
    window.history.replaceState(null, "", id === "all" ? "/work" : `/work?for=${id}`);
  };

  const visible = projects
    .filter((project) => project.showInProjectsGrid !== false && workMeta[project.slug] && getProjectThumb(project))
    .sort((a, b) => periodToSortableValue(b.period) - periodToSortableValue(a.period));

  const track = tracks.find((item) => item.id === role);
  const byRole = track ? track.slugs.flatMap((slug) => visible.filter((project) => project.slug === slug)) : visible;
  const filtered = byRole.filter((project) => field === "all" || workMeta[project.slug].categories.includes(field));
  const activeField = categories.find((category) => category.id === field);

  return (
    <div ref={rootRef}>
      <div className="space-y-3">
        <FilterRow<Role>
          name="Role"
          options={[{ id: "all", label: "All" }, ...tracks.map(({ id, label }) => ({ id, label }))]}
          value={role}
          onChange={changeRole}
        />
        <FilterRow<Field>
          name="Field"
          options={[{ id: "all", label: "All" }, ...categories.map(({ id, label }) => ({ id, label }))]}
          value={field}
          onChange={setField}
        />
      </div>
      <div className="type-meta mt-4 min-h-[1.6em] text-text-primary" aria-live="polite">
        {track ? (
          <p>
            <T v={track.intro} />
          </p>
        ) : null}
        {activeField ? (
          <p>
            <T v={activeField.description} />
          </p>
        ) : null}
        {field === "creative" ? <p className="text-muted">I design ways to step into the worlds you love.</p> : null}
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
