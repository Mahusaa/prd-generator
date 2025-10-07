"use client";

import { formatDistanceToNow } from "date-fns";
import { ArrowLeft, Download } from "lucide-react";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Project } from "@/lib/db/schema";
import { GeneratePRDButton } from "./generate-prd-button";

interface ProjectHeaderProps {
  project: Project;
}

function generateMarkdown(project: Project): string {
  if (!project.generatedPRD) return "";

  const prd = project.generatedPRD as any;

  return `# Product Requirements Document — ${project.name}

Generated: ${new Date(prd.generatedAt).toLocaleDateString()}

## 1. Overview

${prd.overview}

## 2. Problem Statement

${prd.problemStatement}

## 3. Goals

${prd.goals}

## 4. Target Users

${prd.targetUsers}

## 5. Core Features

${prd.coreFeatures}

## 6. User Flow

${prd.userFlow}

## 7. Constraints & Rules

${prd.constraints}

## 8. Future Considerations

${prd.futureConsiderations}
`;
}

export function ProjectHeader({ project }: ProjectHeaderProps) {
  const router = useRouter();

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800 hover:bg-green-100";
      case "in_progress":
        return "bg-blue-100 text-blue-800 hover:bg-blue-100";
      default:
        return "bg-neutral-100 text-neutral-800 hover:bg-neutral-100";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "completed":
        return "Completed";
      case "in_progress":
        return "In Progress";
      default:
        return "Draft";
    }
  };

  return (
    <header className="bg-white border-b border-neutral-200">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="py-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <Button
              variant="ghost"
              onClick={() => router.push("/dashboard")}
              className="gap-2 self-start"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Button>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                className="gap-2"
                onClick={() => {
                  const element = document.createElement("a");
                  const file = new Blob([generateMarkdown(project)], {
                    type: "text/markdown",
                  });
                  element.href = URL.createObjectURL(file);
                  element.download = `${project.name.replace(/\s+/g, "-")}-PRD.md`;
                  document.body.appendChild(element);
                  element.click();
                  document.body.removeChild(element);
                }}
                disabled={!project.generatedPRD}
              >
                <Download className="h-4 w-4" />
                Export
              </Button>
              <GeneratePRDButton
                projectId={project.id}
                hasPRD={!!project.generatedPRD}
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-neutral-900 mb-2">
                {project.name}
              </h1>
              <p className="text-neutral-600 mb-3">{project.description}</p>
              <div className="flex items-center gap-4 text-sm text-neutral-500">
                <span className="capitalize">{project.type}</span>
                <span>•</span>
                <span>
                  Updated{" "}
                  {formatDistanceToNow(new Date(project.updatedAt), {
                    addSuffix: true,
                  })}
                </span>
              </div>
            </div>
            <Badge className={getStatusColor(project.status)}>
              {getStatusLabel(project.status)}
            </Badge>
          </div>
        </div>
      </div>
    </header>
  );
}
