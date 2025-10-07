"use client";

import { RefreshCw, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";

interface GeneratePRDButtonProps {
  projectId: string;
  hasPRD: boolean;
}

export function GeneratePRDButton({
  projectId,
  hasPRD,
}: GeneratePRDButtonProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/projects/${projectId}/generate-prd`, {
        method: "POST",
      });

      if (response.ok) {
        router.refresh();
      } else {
        alert("Failed to generate PRD. Please try again.");
      }
    } catch (error) {
      console.error("Failed to generate PRD:", error);
      alert("Failed to generate PRD. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button onClick={handleGenerate} disabled={loading} className="gap-2">
      {loading ? (
        <>
          <RefreshCw className="h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Sparkles className="h-4 w-4" />
          {hasPRD ? "Regenerate PRD" : "Generate PRD"}
        </>
      )}
    </Button>
  );
}
