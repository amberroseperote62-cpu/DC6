"use client";

export default function ProjectsError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  const message =
    error instanceof Error ? error.message : "An unexpected error occurred.";

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Something went wrong</h1>
      <p className="mt-2">{message}</p>
      <button
        type="button"
        onClick={() => retry()}
        className="mt-4 border px-4 py-2 rounded-lg cursor-pointer"
      >
        Try again
      </button>
    </main>
  );
}
