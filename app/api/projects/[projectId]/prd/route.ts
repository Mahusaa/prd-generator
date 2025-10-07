import { eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { projects } from "@/lib/db/schema";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ projectId: string }> },
) {
  try {
    const { projectId } = await params;
    const updates = await req.json();

    // Get current project
    const currentProject = await db.query.projects.findFirst({
      where: eq(projects.id, projectId),
    });

    if (!currentProject || !currentProject.generatedPRD) {
      return new Response("Project or PRD not found", { status: 404 });
    }

    // Update PRD fields
    const updatedPRD = {
      ...currentProject.generatedPRD,
      ...updates,
    };

    await db
      .update(projects)
      .set({ generatedPRD: updatedPRD })
      .where(eq(projects.id, projectId));

    return new Response(JSON.stringify(updatedPRD), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Failed to update PRD:", error);
    return new Response("Failed to update PRD", { status: 500 });
  }
}
