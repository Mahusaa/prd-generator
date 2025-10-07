import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { ProjectHeader } from "@/components/project/project-header";
import { ProjectTabs } from "@/components/project/project-tabs";
import { auth } from "@/lib/auth";
import { getProject } from "@/lib/db/queries";

export default async function ProjectPage(props: {
  params: Promise<{ projectId: string }>;
}) {
  const params = await props.params;
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  const project = await getProject(params.projectId, session.user.id);

  if (!project) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      <ProjectHeader project={project} />
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <ProjectTabs project={project} />
      </main>
    </div>
  );
}
