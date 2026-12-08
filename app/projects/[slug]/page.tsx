import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";
import FavoriteButton from "./favorite-button";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // 2-second demo delay so loading.tsx can be seen
  await new Promise((resolve) => setTimeout(resolve, 2000));

  if (slug === "broken") {
    throw new Error("Something went wrong while loading this project.");
  }

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">{project.name}</h1>
      <p className="mt-4">{project.description}</p>
      <FavoriteButton />
      <Link href="/projects" className="mt-6 inline-block underline">
        Back to projects
      </Link>
    </main>
  );
}
