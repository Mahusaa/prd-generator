"use client";

import * as Icons from "lucide-react";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { ProjectAnswers } from "@/lib/types";
import { questionCategories } from "@/lib/types";

interface AnswersDisplayProps {
  answers: ProjectAnswers;
  projectId: string;
}

export function AnswersDisplay({ answers, projectId }: AnswersDisplayProps) {
  return (
    <div className="space-y-6">
      {questionCategories.map((category) => {
        const IconComponent = Icons[
          category.icon as keyof typeof Icons
        ] as React.ElementType;

        return (
          <Card key={category.id} className="p-6">
            <div className="flex items-center gap-3 mb-6">
              {IconComponent && (
                <div className="rounded-lg bg-neutral-100 p-3">
                  <IconComponent className="h-6 w-6 text-neutral-600" />
                </div>
              )}
              <h2 className="text-xl font-semibold text-neutral-900">
                {category.title}
              </h2>
            </div>

            <div className="space-y-4">
              {category.questions.map((question, index) => {
                const answer =
                  answers[question.id as keyof ProjectAnswers] || "";

                return (
                  <div key={question.id}>
                    {index > 0 && <Separator className="my-4" />}
                    <div>
                      <h3 className="text-sm font-medium text-neutral-700 mb-2">
                        {question.label}
                      </h3>
                      <p className="text-neutral-900 whitespace-pre-wrap">
                        {answer || (
                          <span className="text-neutral-400 italic">
                            No answer provided
                          </span>
                        )}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        );
      })}
    </div>
  );
}
