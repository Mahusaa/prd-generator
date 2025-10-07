export interface Project {
  id: string;
  name: string;
  description: string;
  type: string;
  createdAt: Date;
  updatedAt: Date;
  status: "draft" | "in_progress" | "completed";
  answers: ProjectAnswers;
  generatedPRD?: GeneratedPRD;
}

export interface ProjectAnswers {
  // Product Basics
  productName: string;
  productDescription: string;

  // Problem & Users
  problemSolved: string;
  targetUsers: string;

  // Core Features
  mainFeatures: string;
  mvpFeatures: string;

  // User Flow
  userJourney: string;

  // Technical Requirements
  authenticationRequired: string;
  keyConstraints: string;
}

export interface GeneratedPRD {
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
}

export const questionCategories = [
  {
    id: "basics",
    title: "Product Overview",
    icon: "Package",
    questions: [
      {
        id: "productName",
        label: "What is the name of your product?",
        placeholder: "e.g., TaskMaster Pro",
      },
      {
        id: "productDescription",
        label: "Describe your product in 1-2 sentences.",
        placeholder:
          "e.g., A task management app that helps teams collaborate efficiently...",
        multiline: true,
      },
    ],
  },
  {
    id: "problem",
    title: "Problem & Users",
    icon: "Users",
    questions: [
      {
        id: "problemSolved",
        label: "What problem does your product solve?",
        placeholder: "Describe the main problem your product addresses...",
        multiline: true,
      },
      {
        id: "targetUsers",
        label: "Who are your target users?",
        placeholder: "e.g., Small business owners, freelancers, remote teams",
      },
    ],
  },
  {
    id: "features",
    title: "Features & Functionality",
    icon: "Blocks",
    questions: [
      {
        id: "mainFeatures",
        label: "What are the main features users need?",
        placeholder: "List all key features and capabilities...",
        multiline: true,
      },
      {
        id: "mvpFeatures",
        label: "Which features are must-have for MVP?",
        placeholder: "List the minimum viable features for launch...",
        multiline: true,
      },
    ],
  },
  {
    id: "flow",
    title: "User Journey",
    icon: "Workflow",
    questions: [
      {
        id: "userJourney",
        label: "Describe the main user flow from start to finish.",
        placeholder:
          "e.g., Sign up → Create project → Invite team → Start collaborating",
        multiline: true,
      },
    ],
  },
  {
    id: "technical",
    title: "Technical Requirements",
    icon: "Shield",
    questions: [
      {
        id: "authenticationRequired",
        label: "What type of authentication do you need?",
        placeholder: "e.g., Email/password, Social login, Guest access",
      },
      {
        id: "keyConstraints",
        label: "Any important constraints or requirements?",
        placeholder:
          "e.g., GDPR compliance, mobile-first, offline mode, specific integrations",
        multiline: true,
      },
    ],
  },
];
