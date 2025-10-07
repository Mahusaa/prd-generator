"use client";

import * as Icons from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { ProjectAnswers } from "@/lib/types";
import { AIRefinement } from "./ai-refinement";

interface QuestionFormProps {
  category: {
    id: string;
    title: string;
    icon: string;
    questions: {
      id: string;
      label: string;
      placeholder: string;
      multiline?: boolean;
    }[];
  };
  answers: Partial<ProjectAnswers>;
  onAnswersChange: (answers: Partial<ProjectAnswers>) => void;
}

export function QuestionForm({
  category,
  answers,
  onAnswersChange,
}: QuestionFormProps) {
  const IconComponent = Icons[
    category.icon as keyof typeof Icons
  ] as React.ElementType;

  const handleChange = (id: string, value: string) => {
    onAnswersChange({
      ...answers,
      [id]: value,
    });
  };

  return (
    <Card className="p-6 md:p-8">
      <div className="flex items-center gap-3 mb-6">
        {IconComponent && (
          <div className="rounded-lg bg-neutral-100 p-3">
            <IconComponent className="h-6 w-6 text-neutral-600" />
          </div>
        )}
        <h2 className="text-2xl font-semibold text-neutral-900">
          {category.title}
        </h2>
      </div>

      <div className="space-y-6">
        {category.questions.map((question) => (
          <div key={question.id} className="space-y-2">
            <Label htmlFor={question.id} className="text-base">
              {question.label}
            </Label>
            {question.multiline ? (
              <Textarea
                id={question.id}
                placeholder={question.placeholder}
                value={answers[question.id as keyof ProjectAnswers] || ""}
                onChange={(e) => handleChange(question.id, e.target.value)}
                rows={4}
                className="resize-none"
              />
            ) : (
              <Input
                id={question.id}
                placeholder={question.placeholder}
                value={answers[question.id as keyof ProjectAnswers] || ""}
                onChange={(e) => handleChange(question.id, e.target.value)}
              />
            )}
            <AIRefinement
              questionId={question.id}
              questionLabel={question.label}
              currentAnswer={answers[question.id as keyof ProjectAnswers] || ""}
              onAnswerUpdate={(newAnswer) =>
                handleChange(question.id, newAnswer)
              }
            />
          </div>
        ))}
      </div>
    </Card>
  );
}
