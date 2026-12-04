import Link from "next/link";

export default function NotFound() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Project or Page Not Found</h1>
      <p className="mt-2">
        Sorry, we could not find the project or page you were looking for.
      </p>
      <div className="mt-4 flex gap-4">
        <Link href="/projects" className="underline">
          View all projects
        </Link>
        <Link href="/" className="underline">
          Back home
        </Link>
      </div>
    </main>
  );
}
