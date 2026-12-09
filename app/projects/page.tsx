import { projects } from "@/lib/projects";
import ProjectSearch from "./project-search";

export const metadata = {
  title: "Projects - Amber Perote",
};

export default function ProjectsPage() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Projects</h1>
      <p className="mt-2">Select a project to view its details.</p>
      <ProjectSearch projects={projects} />
    </main>
  );
}
