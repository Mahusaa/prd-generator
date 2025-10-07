import { createOpenAI } from "@ai-sdk/openai";
import { generateText } from "ai";

const openai = createOpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { questionLabel, currentAnswer, mode, conversationHistory } = body;

    let systemPrompt = "";
    let userPrompt = "";

    if (mode === "chat") {
      // Multi-turn conversation mode
      systemPrompt = `You are a helpful assistant helping users to fill the form.

The user is working on answering: "${questionLabel}"

Your role is to:
1. Ask 1-3 simple, focused questions to gather essential information
2. Keep questions short and easy to answer
3. Don't overwhelm with too many questions at once
4. Be conversational and friendly

IMPORTANT: Only ask 1-3 questions maximum per response. Keep it simple and focused.`;

      userPrompt =
        "Start by asking 1-3 simple questions to help me answer this.";
    } else if (mode === "followup") {
      // Always provide 3-5 options with reasons for ALL questions
      if (currentAnswer && currentAnswer.trim().length > 0) {
        // User has input - provide variations and improvements
        systemPrompt = `You are a helpful assistant helping users to fill the form.

The user is answering: "${questionLabel}"
Their current input: "${currentAnswer}"

Your task is to generate 3-5 alternative suggestions based on their input. Each should be:
- A variation or improvement of their input
- Different in tone, detail level, or approach
- Professional and ready to use

For each suggestion, provide:
1. The suggested text
2. A brief reason why it's a good option

Format your response EXACTLY like this (use triple backticks to separate):
\`\`\`OPTION
Suggestion text here (can be short or long depending on the question)
REASON: Brief explanation why this is good
\`\`\`

\`\`\`OPTION
Another suggestion text
REASON: Brief explanation
\`\`\`

Keep suggestions varied - different lengths, tones, or focus areas to give real choice.`;
      } else {
        // No input yet - provide common example options
        systemPrompt = `You are a helpful assistant helping users to fill the form.

The user is answering: "${questionLabel}"

Your task is to generate 3-5 example suggestions that commonly work well for this type of question. Each should be:
- A realistic, useful answer example
- Different in approach or focus
- Professional and ready to use

For each suggestion, provide:
1. The suggested text
2. A brief reason why it's a good option

Format your response EXACTLY like this (use triple backticks to separate):
\`\`\`OPTION
Suggestion text here (can be short or long depending on the question)
REASON: Brief explanation why this is good
\`\`\`

\`\`\`OPTION
Another suggestion text
REASON: Brief explanation
\`\`\`

Keep suggestions varied to give real choice.`;
      }
      userPrompt = "Please generate suggestions for this question.";
    } else if (mode === "expand") {
      systemPrompt = `You are a helpful assistant helping users create a Product Requirements Document (PRD).

The user is answering: "${questionLabel}"
Their current answer: "${currentAnswer}"

Your task is to help expand and improve their answer. Provide a more detailed, well-structured version that includes:
- More specific details
- Clear examples if relevant
- Better organization
- Any missing important points

Keep the tone professional but accessible for developers. Return ONLY the improved answer text, no preamble.`;
      userPrompt = "Please expand this answer.";
    } else if (mode === "simplify") {
      systemPrompt = `You are a helpful assistant helping users create a Product Requirements Document (PRD).

The user is answering: "${questionLabel}"
Their current answer: "${currentAnswer}"

Your task is to simplify their answer while keeping the key information. Make it:
- More concise
- Easier to understand
- Focused on the most important points

Return ONLY the simplified answer text, no preamble.`;
      userPrompt = "Please simplify this answer.";
    } else if (mode === "finalize") {
      systemPrompt = `You are a helpful assistant helping users create a Product Requirements Document (PRD).

The user is answering: "${questionLabel}"

Based on the conversation history provided, synthesize all the information into a comprehensive, well-structured answer. Make it:
- Complete and detailed
- Professional but accessible
- Well-organized
- Ready to use in a PRD document

Return ONLY the final answer text, no preamble or extra commentary.`;
      userPrompt = "Based on our conversation, please create the final answer.";
    }

    let result: Awaited<ReturnType<typeof generateText>>;

    // For chat mode with conversation history, use messages
    if (
      mode === "chat" &&
      conversationHistory &&
      conversationHistory.length > 0
    ) {
      result = await generateText({
        model: openai("gpt-5-mini"),
        system: systemPrompt,
        messages: conversationHistory,
      });
    }
    // For finalize mode, use messages with conversation history
    else if (
      mode === "finalize" &&
      conversationHistory &&
      conversationHistory.length > 0
    ) {
      result = await generateText({
        model: openai("gpt-5-mini"),
        system: systemPrompt,
        messages: conversationHistory,
      });
    }
    // For all other cases (including initial chat), use prompt
    else {
      result = await generateText({
        model: openai("gpt-5-mini"),
        system: systemPrompt,
        prompt: userPrompt,
      });
    }

    return new Response(JSON.stringify({ text: result.text }), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Refinement error:", error);
    return new Response(
      JSON.stringify({ error: "Failed to process request" }),
      { status: 500 },
    );
  }
}
