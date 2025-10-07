import { headers } from "next/headers";
import { type NextRequest, NextResponse } from "next/server";
import { generatePRD } from "@/lib/ai/generate-prd";
import { auth } from "@/lib/auth";
import { getProject, updateProject } from "@/lib/db/queries";

export async function POST(
  _request: NextRequest,
  { params }: { params: Promise<{ projectId: string }> },
) {
  try {
    const { projectId } = await params;
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const project = await getProject(projectId, session.user.id);

    if (!project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    // Generate PRD using AI
    const generatedPRD = await generatePRD(project.answers);

    // Update project with generated PRD
    const updatedProject = await updateProject(
      projectId,
      session.user.id,
      {
        generatedPRD: {
          ...generatedPRD,
          generatedAt: new Date(),
        },
        status: "completed",
      },
    );

    return NextResponse.json(updatedProject);
  } catch (error) {
    console.error("Failed to generate PRD:", error);
    return NextResponse.json(
      { error: "Failed to generate PRD" },
      { status: 500 },
    );
  }
}
