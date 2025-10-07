import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { EmptyState } from "@/components/dashboard/empty-state";
import { ProjectList } from "@/components/dashboard/project-list";
import { auth } from "@/lib/auth";
import { getUserProjects } from "@/lib/db/queries";

export default async function DashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  const projects = await getUserProjects(session.user.id);

  return (
    <div className="min-h-screen bg-neutral-50">
      <DashboardHeader user={session.user} />
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-neutral-900 mb-2">
            Your Projects
          </h1>
          <p className="text-neutral-600">
            Create and manage your product requirement documents
          </p>
        </div>

        {projects.length === 0 ? (
          <EmptyState />
        ) : (
          <ProjectList projects={projects} />
        )}
      </main>
    </div>
  );
}
