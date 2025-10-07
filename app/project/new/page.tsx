"use client";

import { ArrowLeft, ArrowRight, Save } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { QuestionForm } from "@/components/project/question-form";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import type { ProjectAnswers } from "@/lib/types";
import { questionCategories } from "@/lib/types";

export default function NewProjectPage() {
  const router = useRouter();
  const [currentCategoryIndex, setCurrentCategoryIndex] = useState(0);
  const [answers, setAnswers] = useState<Partial<ProjectAnswers>>({});
  const [loading, setLoading] = useState(false);

  const currentCategory = questionCategories[currentCategoryIndex];
  const progress =
    ((currentCategoryIndex + 1) / questionCategories.length) * 100;

  const handleNext = () => {
    if (currentCategoryIndex < questionCategories.length - 1) {
      setCurrentCategoryIndex(currentCategoryIndex + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleBack = () => {
    if (currentCategoryIndex > 0) {
      setCurrentCategoryIndex(currentCategoryIndex - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: answers.productName || "Untitled Project",
          description: answers.productDescription || "No description",
          type: "web app",
          status: "in_progress",
          answers: answers,
        }),
      });

      if (response.ok) {
        const project = await response.json();
        router.push(`/project/${project.id}`);
      }
    } catch (error) {
      console.error("Failed to save project:", error);
    } finally {
      setLoading(false);
    }
  };

  const _canProceed = () => {
    const requiredFields = currentCategory.questions.map((q) => q.id);
    return requiredFields.some(
      (field) => answers[field as keyof ProjectAnswers],
    );
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      <header className="bg-white border-b border-neutral-200 sticky top-0 z-10">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="flex items-center justify-between h-16">
            <Button
              variant="ghost"
              onClick={() => router.push("/dashboard")}
              className="gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Button>
            <Button
              onClick={handleSave}
              disabled={loading || !answers.productName}
              className="gap-2"
            >
              <Save className="h-4 w-4" />
              {loading ? "Saving..." : "Save & Continue"}
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl font-bold text-neutral-900">New Project</h1>
            <span className="text-sm text-neutral-600">
              Step {currentCategoryIndex + 1} of {questionCategories.length}
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <QuestionForm
          category={currentCategory}
          answers={answers}
          onAnswersChange={setAnswers}
        />

        <div className="flex items-center justify-between mt-8 pt-6 border-t border-neutral-200">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={currentCategoryIndex === 0}
            className="gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Previous
          </Button>

          {currentCategoryIndex < questionCategories.length - 1 ? (
            <Button onClick={handleNext} className="gap-2">
              Next
              <ArrowRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button
              onClick={handleSave}
              disabled={loading || !answers.productName}
              className="gap-2"
            >
              <Save className="h-4 w-4" />
              {loading ? "Saving..." : "Save Project"}
            </Button>
          )}
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {questionCategories.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrentCategoryIndex(index);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={`h-2 rounded-full transition-all ${
                index === currentCategoryIndex
                  ? "w-8 bg-neutral-900"
                  : index < currentCategoryIndex
                    ? "w-2 bg-neutral-400"
                    : "w-2 bg-neutral-200"
              }`}
              aria-label={`Go to step ${index + 1}`}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
