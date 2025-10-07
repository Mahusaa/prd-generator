import { desc, eq } from "drizzle-orm";
import { db } from "./index";
import type { InsertProject } from "./schema";
import { projects } from "./schema";

export async function getUserProjects(userId: string) {
  return await db
    .select()
    .from(projects)
    .where(eq(projects.userId, userId))
    .orderBy(desc(projects.updatedAt));
}

export async function getProject(projectId: string, userId: string) {
  const result = await db
    .select()
    .from(projects)
    .where(eq(projects.id, projectId))
    .limit(1);

  if (result.length === 0 || result[0].userId !== userId) {
    return null;
  }

  return result[0];
}

export async function createProject(data: InsertProject) {
  const result = await db.insert(projects).values(data).returning();
  return result[0];
}

export async function updateProject(
  projectId: string,
  userId: string,
  data: Partial<InsertProject>,
) {
  const result = await db
    .update(projects)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(projects.id, projectId))
    .returning();

  if (result.length === 0 || result[0].userId !== userId) {
    return null;
  }

  return result[0];
}

export async function deleteProject(projectId: string, userId: string) {
  const project = await getProject(projectId, userId);
  if (!project) return false;

  await db.delete(projects).where(eq(projects.id, projectId));
  return true;
}
