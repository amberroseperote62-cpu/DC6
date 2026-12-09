"use client";

import { useState } from "react";
import Link from "next/link";
import type { Project } from "@/lib/projects";

export default function ProjectSearch({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState("");

  const normalizedQuery = query.trim().toLowerCase();
  const filteredProjects = projects.filter(
    (project) =>
      project.name.toLowerCase().includes(normalizedQuery) ||
      project.description.toLowerCase().includes(normalizedQuery)
  );

  return (
    <div className="mt-6">
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search projects..."
        aria-label="Search projects"
        className="w-full max-w-md border px-4 py-2 rounded-lg bg-transparent"
      />

      {filteredProjects.length === 0 ? (
        <p className="mt-6">No projects found.</p>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="block border p-4 rounded-lg hover:opacity-80 transition"
            >
              <h2 className="text-xl font-bold">{project.name}</h2>
              <p className="mt-2">{project.description}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
