"use client";

import { FileText, Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function EmptyState() {
  const router = useRouter();

  return (
    <Card className="p-12 text-center">
      <div className="flex flex-col items-center justify-center">
        <div className="rounded-full bg-neutral-100 p-6 mb-6">
          <FileText className="h-12 w-12 text-neutral-400" />
        </div>
        <h2 className="text-2xl font-semibold text-neutral-900 mb-2">
          No projects yet
        </h2>
        <p className="text-neutral-600 mb-6 max-w-md">
          Get started by creating your first PRD. Answer a few simple questions
          and we'll generate a complete product requirements document for you.
        </p>
        <Button
          size="lg"
          onClick={() => router.push("/project/new")}
          className="gap-2"
        >
          <Plus className="h-5 w-5" />
          Create Your First Project
        </Button>
      </div>
    </Card>
  );
}
