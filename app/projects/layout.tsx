export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <header className="px-8 pt-6">
        <h2 className="text-sm font-semibold uppercase tracking-wide opacity-75">
          My Projects
        </h2>
      </header>
      {children}
    </div>
  );
}
