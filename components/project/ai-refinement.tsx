"use client";

import { ChevronUp, Loader2, Minimize2, Sparkles, Wand2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface AIRefinementProps {
  questionId: string;
  questionLabel: string;
  currentAnswer: string;
  onAnswerUpdate: (answer: string) => void;
}

export function AIRefinement({
  questionId,
  questionLabel,
  currentAnswer,
  onAnswerUpdate,
}: AIRefinementProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState("");
  const [_mode, setMode] = useState<"followup" | "expand" | "simplify" | null>(
    null,
  );

  const parseOptions = (text: string) => {
    const options: Array<{ text: string; reason: string }> = [];
    const optionRegex = /```OPTION\s*([\s\S]*?)```/g;
    let match: RegExpExecArray | null = null;

    while ((match = optionRegex.exec(text)) !== null) {
      const content = match[1].trim();
      const reasonMatch = content.match(/REASON:\s*(.+)/);

      if (reasonMatch) {
        const optionText = content.replace(/REASON:\s*.+/, "").trim();
        const reason = reasonMatch[1].trim();
        options.push({ text: optionText, reason });
      }
    }

    return options;
  };

  const makeAIRequest = async (
    requestMode: "followup" | "expand" | "simplify",
  ) => {
    setIsLoading(true);
    setIsExpanded(true);
    setAiResponse("");
    setMode(requestMode);

    try {
      const response = await fetch("/api/refine", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          questionLabel,
          currentAnswer,
          mode: requestMode,
        }),
      });

      const data = await response.json();
      if (data.text) {
        setAiResponse(data.text);
      } else if (data.error) {
        setAiResponse(`Error: ${data.error}`);
      }
    } catch (error) {
      console.error("AI request error:", error);
      setAiResponse("Failed to get AI response. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAskFollowUp = () => {
    makeAIRequest("followup");
  };

  const handleExpand = () => {
    if (!currentAnswer) return;
    makeAIRequest("expand");
  };

  const handleSimplify = () => {
    if (!currentAnswer) return;
    makeAIRequest("simplify");
  };

  const handleApplySuggestion = () => {
    if (aiResponse) {
      onAnswerUpdate(aiResponse);
      setIsExpanded(false);
      setAiResponse("");
      setMode(null);
    }
  };

  return (
    <div className="mt-3 space-y-2">
      <div className="flex items-center gap-2 flex-wrap">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleAskFollowUp}
          disabled={isLoading}
          className="gap-2"
        >
          <Sparkles className="h-3.5 w-3.5" />
          AI Suggestions
        </Button>

        {currentAnswer && (
          <>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleExpand}
              disabled={isLoading}
              className="gap-2"
            >
              <Wand2 className="h-3.5 w-3.5" />
              Expand
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleSimplify}
              disabled={isLoading}
              className="gap-2"
            >
              <Minimize2 className="h-3.5 w-3.5" />
              Simplify
            </Button>
          </>
        )}

        {isExpanded && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => {
              setIsExpanded(false);
              setAiResponse("");
              setMode(null);
            }}
            className="gap-1"
          >
            <ChevronUp className="h-3.5 w-3.5" />
            Hide
          </Button>
        )}
      </div>

      {isExpanded && (
        <Card className="p-4 bg-neutral-50 border-neutral-200">
          {isLoading && (
            <div className="flex items-center gap-2 text-sm text-neutral-600">
              <Loader2 className="h-4 w-4 animate-spin" />
              AI is thinking...
            </div>
          )}

          {!isLoading &&
            aiResponse &&
            (() => {
              const options = parseOptions(aiResponse);

              if (options.length > 0) {
                // Show clickable options
                return (
                  <div className="space-y-3">
                    <div className="text-xs font-medium text-neutral-600">
                      Choose a suggestion:
                    </div>
                    {options.map((option, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          onAnswerUpdate(option.text);
                          setIsExpanded(false);
                          setAiResponse("");
                        }}
                        className="w-full text-left p-3 rounded-lg border border-neutral-200 bg-white hover:border-neutral-900 hover:shadow-sm transition-all group"
                      >
                        <div className="font-medium text-sm text-neutral-900 group-hover:text-neutral-900">
                          {option.text}
                        </div>
                        <div className="text-xs text-neutral-500 mt-1">
                          {option.reason}
                        </div>
                      </button>
                    ))}
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setIsExpanded(false);
                        setAiResponse("");
                      }}
                      className="w-full"
                    >
                      Cancel
                    </Button>
                  </div>
                );
              } else {
                // Show regular suggestion with apply button
                return (
                  <div className="space-y-3">
                    <div className="text-sm text-neutral-700 whitespace-pre-wrap">
                      {aiResponse}
                    </div>

                    <div className="flex gap-2 mt-3">
                      <Button
                        type="button"
                        size="sm"
                        onClick={handleApplySuggestion}
                      >
                        Apply suggestion
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setIsExpanded(false);
                          setAiResponse("");
                        }}
                      >
                        Dismiss
                      </Button>
                    </div>
                  </div>
                );
              }
            })()}
        </Card>
      )}
    </div>
  );
}
