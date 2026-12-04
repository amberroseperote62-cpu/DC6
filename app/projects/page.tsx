import Link from "next/link";
import { projects } from "@/lib/projects";

export const metadata = {
  title: "Projects - Amber Perote",
};

export default function ProjectsPage() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Projects</h1>
      <p className="mt-2">Select a project to view its details.</p>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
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
    </main>
  );
}
