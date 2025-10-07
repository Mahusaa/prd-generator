import { openai } from "@ai-sdk/openai";
import { generateText } from "ai";

interface ProjectAnswers {
  productName?: string;
  productDescription?: string;
  productType?: string;
  problemSolved?: string;
  targetUsers?: string;
  currentSolution?: string;
  whyBetter?: string;
  mainGoal?: string;
  expectedResults?: string;
  successMetrics?: string;
  userTypes?: string;
  userCapabilities?: string;
  mainFeatures?: string;
  mvpFeatures?: string;
  futureFeatures?: string;
  userJourney?: string;
  specificSteps?: string;
  restrictions?: string;
  securityRequirements?: string;
  authenticationRequired?: string;
  contentTypes?: string;
  userGeneratedContent?: string;
  futureFeatures2?: string;
  futureUsers?: string;
}

export async function generatePRD(answers: unknown) {
  const projectAnswers = answers as ProjectAnswers;

  const prompt = `You are an expert product manager. Generate a professional, detailed Product Requirements Document (PRD) based on the following information:

**Product Information:**
- Name: ${projectAnswers.productName}
- Description: ${projectAnswers.productDescription}
- Type: ${projectAnswers.productType}

**Problem & Motivation:**
- Problem Solved: ${projectAnswers.problemSolved}
- Target Users: ${projectAnswers.targetUsers}
- Current Solution: ${projectAnswers.currentSolution}
- Why Better: ${projectAnswers.whyBetter}

**Goals & Success:**
- Main Goal: ${projectAnswers.mainGoal}
- Expected Results: ${projectAnswers.expectedResults}
- Success Metrics: ${projectAnswers.successMetrics}

**Users & Roles:**
- User Types: ${projectAnswers.userTypes}
- User Capabilities: ${projectAnswers.userCapabilities}

**Features:**
- Main Features: ${projectAnswers.mainFeatures}
- MVP Features: ${projectAnswers.mvpFeatures}
- Future Features: ${projectAnswers.futureFeatures}

**User Flow:**
- User Journey: ${projectAnswers.userJourney}
- Specific Steps: ${projectAnswers.specificSteps}

**Constraints:**
- Restrictions: ${projectAnswers.restrictions}
- Security Requirements: ${projectAnswers.securityRequirements}
- Authentication: ${projectAnswers.authenticationRequired}

**Content:**
- Content Types: ${projectAnswers.contentTypes}
- User Generated Content: ${projectAnswers.userGeneratedContent}

**Future Vision:**
- Future Features: ${projectAnswers.futureFeatures2}
- Future Users: ${projectAnswers.futureUsers}

Please generate a comprehensive PRD with the following sections. Return the response in the following JSON format:
{
  "overview": "A clear, concise overview of what the product is and what it does (2-3 paragraphs)",
  "problemStatement": "Detailed description of the user's pain point and how the product solves it (2-3 paragraphs)",
  "goals": "Key outcomes, impact, and specific success metrics (bullet points or paragraphs)",
  "targetUsers": "Detailed list of user types with their motivations and characteristics (bullet points or paragraphs)",
  "coreFeatures": "Comprehensive list of features with descriptions, organized by priority (MVP vs Future) (bullet points or paragraphs)",
  "userFlow": "Step-by-step description of how users will navigate and interact with the product (numbered steps or paragraphs)",
  "constraints": "Technical constraints, security requirements, business rules, and edge cases that engineers must consider (bullet points or paragraphs)",
  "databaseSchema": "A complete Drizzle ORM schema with better-auth integration. Include: 1) All necessary tables for the product features, 2) better-auth tables (user, session, account, verification), 3) Relationships and foreign keys, 4) Indexes for performance, 5) Proper TypeScript types. Format as a complete, ready-to-use drizzle schema file.",
  "futureConsiderations": "Planned features, scalability considerations, and long-term vision (bullet points or paragraphs)"
}

Make it professional, actionable, and ready for engineering teams to use. Be specific and detailed. Use markdown formatting for better readability (bold, bullet points, numbered lists, etc.).

For the database schema, generate complete Drizzle ORM code using PostgreSQL syntax with pgTable, including all necessary columns, data types, and relationships. Include better-auth schema tables.`;

  try {
    const { text } = await generateText({
      model: openai("gpt-4o"),
      prompt: prompt,
      temperature: 0.7,
    });

    // Parse the JSON response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("Failed to parse AI response");
    }

    const prdData = JSON.parse(jsonMatch[0]);

    return {
      overview: prdData.overview || "",
      problemStatement: prdData.problemStatement || "",
      goals: prdData.goals || "",
      targetUsers: prdData.targetUsers || "",
      coreFeatures: prdData.coreFeatures || "",
      userFlow: prdData.userFlow || "",
      constraints: prdData.constraints || "",
      databaseSchema: prdData.databaseSchema || "",
      futureConsiderations: prdData.futureConsiderations || "",
    };
  } catch (error) {
    console.error("Error generating PRD:", error);
    throw new Error("Failed to generate PRD");
  }
}
