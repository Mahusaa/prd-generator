"use client";

import { Edit, FileText } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Project } from "@/lib/db/schema";
import type { ProjectAnswers, GeneratedPRD } from "@/lib/types";
import { AnswersDisplay } from "./answers-display";
import { PRDDisplay } from "./prd-display";

interface ProjectTabsProps {
  project: Project;
}

export function ProjectTabs({ project }: ProjectTabsProps) {
  const answers = project.answers as ProjectAnswers;
  const hasPRD = !!project.generatedPRD;

  return (
    <Tabs defaultValue="answers" className="w-full">
      <TabsList className="grid w-full max-w-md grid-cols-2 mb-6">
        <TabsTrigger value="answers" className="gap-2">
          <Edit className="h-4 w-4" />
          Answers
        </TabsTrigger>
        <TabsTrigger value="prd" className="gap-2">
          <FileText className="h-4 w-4" />
          PRD
        </TabsTrigger>
      </TabsList>

      <TabsContent value="answers">
        <AnswersDisplay answers={answers} projectId={project.id} />
      </TabsContent>

      <TabsContent value="prd">
        {hasPRD ? (
          <PRDDisplay
            prd={project.generatedPRD! as GeneratedPRD}
            projectName={project.name}
            projectId={project.id}
          />
        ) : (
          <Card className="p-12 text-center">
            <div className="flex flex-col items-center justify-center">
              <div className="rounded-full bg-neutral-100 p-6 mb-6">
                <FileText className="h-12 w-12 text-neutral-400" />
              </div>
              <h2 className="text-2xl font-semibold text-neutral-900 mb-2">
                No PRD Generated Yet
              </h2>
              <p className="text-neutral-600 mb-6 max-w-md">
                Click the "Generate PRD" button in the header to create a
                professional product requirements document based on your
                answers.
              </p>
            </div>
          </Card>
        )}
      </TabsContent>
    </Tabs>
  );
}
