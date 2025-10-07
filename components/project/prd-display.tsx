"use client";

import { formatDistanceToNow } from "date-fns";
import { Check, Download, Edit2, FileText, X } from "lucide-react";
import { useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

interface PRDDisplayProps {
  prd: {
    overview: string;
    problemStatement: string;
    goals: string;
    targetUsers: string;
    coreFeatures: string;
    userFlow: string;
    constraints: string;
    databaseSchema?: string;
    futureConsiderations: string;
    generatedAt: Date;
  };
  projectName: string;
  projectId: string;
  onUpdate?: (updatedPRD: any) => void;
}

export function PRDDisplay({
  prd,
  projectName,
  projectId,
  onUpdate,
}: PRDDisplayProps) {
  const [editingSection, setEditingSection] = useState<string | null>(null);
  const [editedContent, setEditedContent] = useState("");
  const [prdContent, setPrdContent] = useState(prd);
  const prdRef = useRef<HTMLDivElement>(null);

  const sections = [
    { key: "overview", title: "1. Overview", content: prdContent.overview },
    {
      key: "problemStatement",
      title: "2. Problem Statement",
      content: prdContent.problemStatement,
    },
    { key: "goals", title: "3. Goals", content: prdContent.goals },
    {
      key: "targetUsers",
      title: "4. Target Users",
      content: prdContent.targetUsers,
    },
    {
      key: "coreFeatures",
      title: "5. Core Features",
      content: prdContent.coreFeatures,
    },
    { key: "userFlow", title: "6. User Flow", content: prdContent.userFlow },
    {
      key: "constraints",
      title: "7. Constraints & Rules",
      content: prdContent.constraints,
    },
    {
      key: "databaseSchema",
      title: "8. Database Schema (Drizzle + better-auth)",
      content: prdContent.databaseSchema,
    },
    {
      key: "futureConsiderations",
      title: "9. Future Considerations",
      content: prdContent.futureConsiderations,
    },
  ];

  const handleEdit = (sectionKey: string, content: string) => {
    setEditingSection(sectionKey);
    setEditedContent(content);
  };

  const handleSave = async (sectionKey: string) => {
    const updatedPRD = { ...prdContent, [sectionKey]: editedContent };
    setPrdContent(updatedPRD);
    setEditingSection(null);

    // Save to database
    try {
      const response = await fetch(`/api/projects/${projectId}/prd`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ [sectionKey]: editedContent }),
      });

      if (response.ok) {
        toast.success("Section updated");
        onUpdate?.(updatedPRD);
      }
    } catch (error) {
      console.error("Failed to save:", error);
      toast.error("Failed to save changes");
    }
  };

  const handleCancel = () => {
    setEditingSection(null);
    setEditedContent("");
  };

  const exportToMarkdown = () => {
    let markdown = `# Product Requirements Document\n## ${projectName}\n\n`;
    markdown += `*Generated ${formatDistanceToNow(new Date(prdContent.generatedAt), { addSuffix: true })}*\n\n---\n\n`;

    sections.forEach((section) => {
      markdown += `## ${section.title}\n\n${section.content}\n\n`;
    });

    const blob = new Blob([markdown], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${projectName.replace(/\s+/g, "-")}-PRD.md`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Exported to Markdown");
  };

  const exportToPDF = async () => {
    try {
      const jsPDF = (await import("jspdf")).default;
      const pdf = new jsPDF("p", "mm", "a4");

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 20;
      const maxWidth = pageWidth - margin * 2;
      let yPosition = margin;

      // Helper to add text with word wrapping
      const addText = (text: string, fontSize: number, isBold = false) => {
        pdf.setFontSize(fontSize);
        pdf.setFont("helvetica", isBold ? "bold" : "normal");

        const lines = pdf.splitTextToSize(text, maxWidth);

        for (const line of lines) {
          if (yPosition + fontSize / 2 > pageHeight - margin) {
            pdf.addPage();
            yPosition = margin;
          }
          pdf.text(line, margin, yPosition);
          yPosition += fontSize / 2 + 2;
        }
        yPosition += 3;
      };

      // Helper to process markdown-like content
      const addMarkdownText = (content: string) => {
        if (!content) return;
        const contentStr = String(content);
        const lines = contentStr.split('\n');

        for (const line of lines) {
          if (!line.trim()) {
            yPosition += 5;
            continue;
          }

          // Headers
          if (line.startsWith('### ')) {
            addText(line.replace('### ', ''), 12, true);
          } else if (line.startsWith('## ')) {
            addText(line.replace('## ', ''), 14, true);
          } else if (line.startsWith('# ')) {
            addText(line.replace('# ', ''), 16, true);
          }
          // Bold text
          else if (line.includes('**')) {
            const cleaned = line.replace(/\*\*/g, '');
            addText(cleaned, 10, true);
          }
          // List items
          else if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
            addText('  • ' + line.trim().substring(2), 10);
          }
          else if (line.match(/^\d+\.\s/)) {
            addText('  ' + line.trim(), 10);
          }
          // Regular text
          else {
            addText(line, 10);
          }
        }
      };

      // Title
      addText('Product Requirements Document', 20, true);
      addText(projectName, 16, true);
      addText(`Generated ${formatDistanceToNow(new Date(prdContent.generatedAt), { addSuffix: true })}`, 9);
      yPosition += 10;

      // Add sections
      sections.forEach((section) => {
        if (!section.content) return;

        addText(section.title, 14, true);
        addMarkdownText(section.content);
        yPosition += 5;
      });

      pdf.save(`${projectName.replace(/\s+/g, "-")}-PRD.pdf`);
      toast.success("Exported to PDF");
    } catch (error) {
      console.error("PDF export failed:", error);
      toast.error("Failed to export PDF");
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2 justify-end">
        <Button onClick={exportToMarkdown} variant="outline" className="gap-2">
          <FileText className="h-4 w-4" />
          Export MD
        </Button>
        <Button onClick={exportToPDF} variant="outline" className="gap-2">
          <Download className="h-4 w-4" />
          Export PDF
        </Button>
      </div>

      <Card className="p-8 md:p-12" ref={prdRef}>
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-neutral-900 mb-2">
            Product Requirements Document
          </h1>
          <h2 className="text-2xl font-semibold text-neutral-700 mb-4">
            {projectName}
          </h2>
          <p className="text-sm text-neutral-500">
            Generated{" "}
            {formatDistanceToNow(new Date(prdContent.generatedAt), {
              addSuffix: true,
            })}
          </p>
        </div>

        <Separator className="my-8" />

        <div className="space-y-8">
          {sections.map((section) => (
            <div key={section.key}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-neutral-900">
                  {section.title}
                </h2>
                {editingSection !== section.key && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleEdit(section.key, section.content || "")}
                    className="gap-2"
                  >
                    <Edit2 className="h-4 w-4" />
                    Edit
                  </Button>
                )}
              </div>

              {editingSection === section.key ? (
                <div className="space-y-3">
                  <Textarea
                    value={editedContent}
                    onChange={(e) => setEditedContent(e.target.value)}
                    rows={10}
                    className="font-mono text-sm"
                  />
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={() => handleSave(section.key)}
                      className="gap-2"
                    >
                      <Check className="h-4 w-4" />
                      Save
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={handleCancel}
                      className="gap-2"
                    >
                      <X className="h-4 w-4" />
                      Cancel
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="prose prose-neutral max-w-none text-neutral-700">
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                      p: ({ children, ...props }) => (
                        <p className="mb-4" {...props}>
                          {children}
                        </p>
                      ),
                      ul: ({ children, ...props }) => (
                        <ul className="list-disc pl-6 mb-4" {...props}>
                          {children}
                        </ul>
                      ),
                      ol: ({ children, ...props }) => (
                        <ol className="list-decimal pl-6 mb-4" {...props}>
                          {children}
                        </ol>
                      ),
                      li: ({ children, ...props }) => (
                        <li className="mb-2" {...props}>
                          {children}
                        </li>
                      ),
                      strong: ({ children, ...props }) => (
                        <strong className="font-semibold" {...props}>
                          {children}
                        </strong>
                      ),
                      code: ({ children, inline, ...props }: any) =>
                        inline ? (
                          <code
                            className="bg-neutral-100 px-2 py-1 rounded text-sm font-mono"
                            {...props}
                          >
                            {children}
                          </code>
                        ) : (
                          <code {...props}>{children}</code>
                        ),
                      pre: ({ children, ...props }) => (
                        <pre
                          className="bg-neutral-100 p-4 rounded overflow-x-auto mb-4"
                          {...props}
                        >
                          {children}
                        </pre>
                      ),
                      h1: ({ children, ...props }) => (
                        <h1 className="text-2xl font-bold mb-4 mt-6" {...props}>
                          {children}
                        </h1>
                      ),
                      h2: ({ children, ...props }) => (
                        <h2 className="text-xl font-bold mb-3 mt-5" {...props}>
                          {children}
                        </h2>
                      ),
                      h3: ({ children, ...props }) => (
                        <h3
                          className="text-lg font-semibold mb-2 mt-4"
                          {...props}
                        >
                          {children}
                        </h3>
                      ),
                    }}
                  >
                    {String(section.content || "")}
                  </ReactMarkdown>
                </div>
              )}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
