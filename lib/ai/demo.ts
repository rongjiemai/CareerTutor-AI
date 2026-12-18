import type { JobRequirements, MatchScore, ResumeProfile, RoadmapStep, SkillGap } from "@/lib/ai/types";

const skills = [
  "Python", "JavaScript", "TypeScript", "Java", "C++", "C#", "Go", "Rust", "SQL", "React", "Next.js", "Node.js",
  "HTML", "CSS", "Tailwind CSS", "PostgreSQL", "MySQL", "MongoDB", "Redis", "Supabase", "AWS", "Azure", "GCP",
  "Docker", "Kubernetes", "Git", "Linux", "REST APIs", "GraphQL", "PyTorch", "TensorFlow", "Machine Learning",
  "Data Analysis", "RAG", "LLMs", "System Design", "CI/CD", "Agile", "Communication", "Leadership",
] as const;

const aliases: Record<(typeof skills)[number], string[]> = {
  Python: ["python"], JavaScript: ["javascript", "js"], TypeScript: ["typescript", "ts"], Java: ["java"], "C++": ["c++"], "C#": ["c#", "c sharp"],
  Go: ["golang", "go"], Rust: ["rust"], SQL: ["sql"], React: ["react"], "Next.js": ["next.js", "nextjs"], "Node.js": ["node.js", "nodejs"],
  HTML: ["html"], CSS: ["css"], "Tailwind CSS": ["tailwind"], PostgreSQL: ["postgresql", "postgres"], MySQL: ["mysql"], MongoDB: ["mongodb"],
  Redis: ["redis"], Supabase: ["supabase"], AWS: ["aws", "amazon web services"], Azure: ["azure"], GCP: ["gcp", "google cloud"],
  Docker: ["docker"], Kubernetes: ["kubernetes", "k8s"], Git: ["git", "github"], Linux: ["linux"], "REST APIs": ["rest api", "restful"],
  GraphQL: ["graphql"], PyTorch: ["pytorch"], TensorFlow: ["tensorflow"], "Machine Learning": ["machine learning", "ml model"],
  "Data Analysis": ["data analysis", "data analytics"], RAG: ["retrieval augmented", "rag"], LLMs: ["large language model", "llm"],
  "System Design": ["system design", "distributed systems"], "CI/CD": ["ci/cd", "continuous integration"], Agile: ["agile", "scrum"],
  Communication: ["communication", "communicate"], Leadership: ["leadership", "led a team", "team lead"],
};

const clean = (value: string) => ` ${value.toLowerCase().replace(/[^a-z0-9+#.]+/g, " ").replace(/\s+/g, " ").trim()} `;

function findSkills(text: string) {
  const source = clean(text);
  return skills.filter((skill) => aliases[skill].some((alias) => source.includes(clean(alias))));
}

function evidenceFor(skill: string, resumeText: string) {
  const lines = resumeText.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  const terms = aliases[skill as keyof typeof aliases] ?? [skill.toLowerCase()];
  const match = lines.find((line) => terms.some((term) => line.toLowerCase().includes(term.trim())));
  return match ? [match.slice(0, 180)] : [];
}

export function createDemoCareerAnalysis(resumeText: string, job: { title: string; description: string }, hoursPerWeek: number) {
  const resumeSkills = findSkills(resumeText);
  const jobSkills = findSkills(job.description);
  const requirementsList = jobSkills.length ? jobSkills : ["Communication", "Problem solving", "Role-specific experience"];
  const demonstrated = requirementsList.filter((skill) => resumeSkills.includes(skill as (typeof skills)[number]));
  const missing = requirementsList.filter((skill) => !demonstrated.includes(skill));
  const ratio = demonstrated.length / Math.max(1, requirementsList.length);
  const hasProjects = /\b(project|built|developed|created|implemented|deployed)\b/i.test(resumeText);
  const hasEducation = /\b(university|college|bachelor|master|degree|b\.?s\.?|m\.?s\.?)\b/i.test(resumeText);
  const match = Math.max(20, Math.min(92, Math.round(ratio * 75 + (hasProjects ? 12 : 3) + (hasEducation ? 8 : 3))));

  const profile: ResumeProfile = {
    summary: `Demo extraction found ${resumeSkills.length} recognizable skills and ${hasProjects ? "project evidence" : "limited project evidence"}.`,
    skills: resumeSkills,
    education: hasEducation ? ["Education evidence detected in the resume"] : [],
    experience: /\b(experience|intern|engineer|developer|analyst|manager)\b/i.test(resumeText) ? ["Relevant experience language detected"] : [],
    projects: hasProjects ? ["Project or delivery evidence detected"] : [],
  };
  const requirements: JobRequirements = {
    title: job.title,
    requiredSkills: requirementsList,
    preferredSkills: [],
    responsibilities: ["Demonstrate the role's core skills with specific evidence", "Communicate impact clearly"],
  };
  const gaps: SkillGap[] = requirementsList.slice(0, 12).map((skill, index) => ({
    skill,
    status: demonstrated.includes(skill) ? "strong" : "missing",
    evidence: demonstrated.includes(skill) ? evidenceFor(skill, resumeText) : [],
    priority: demonstrated.includes(skill) ? 2 : Math.max(3, 5 - Math.floor(index / 3)),
  }));
  const score: MatchScore = {
    overall: match,
    rationale: `[Demo mode] Keyword evidence suggests a ${match}% match. This estimate is useful for exploration but is not an AI judgment.`,
    dimensions: {
      technicalSkills: Math.round(ratio * 100),
      experience: profile.experience.length ? 65 : 30,
      education: hasEducation ? 75 : 40,
      evidence: hasProjects ? 70 : 30,
    },
    strengths: demonstrated.length ? demonstrated.slice(0, 6) : resumeSkills.slice(0, 6).length ? resumeSkills.slice(0, 6) : ["Resume uploaded", "Target role selected"],
    recommendations: missing.length
      ? missing.slice(0, 4).map((skill) => `Build a small ${skill} project and document the result.`)
      : ["Add measurable outcomes to your strongest examples.", "Practice explaining one project end to end."],
  };
  const roadmapSkills = missing.length ? missing.slice(0, 6) : requirementsList.slice(0, 3);
  const steps: RoadmapStep[] = roadmapSkills.map((skill, index) => ({
    title: `${index === 0 ? "Learn" : "Practice"} ${skill} with evidence`,
    skill,
    outcome: `Explain the fundamentals of ${skill} and apply them in a role-relevant example.`,
    estimatedHours: Math.max(2, Math.min(12, Math.round(hoursPerWeek / 2))),
    evidenceRequired: `A short project, write-up, or recorded explanation demonstrating ${skill}.`,
  }));
  return { profile, requirements, gaps, score, steps };
}

export function createDemoTutorLesson(prompt: string) {
  const topic = prompt.replace(/\s+/g, " ").trim().slice(0, 160);
  return {
    lesson: `[Demo mode] Start by defining the core idea behind “${topic}”. Break it into inputs, process, and outputs. Then connect each part to a small real-world use case. Focus on being able to explain why the approach is useful, not only how to copy it.`,
    example: `Create a tiny example for “${topic}” using sample data. Write down the expected input, each transformation, and the final output before implementing it.`,
    exercise: `Build a 30–60 minute mini-project about “${topic}”. Add a README with the problem, your approach, one tradeoff, and evidence that it works.`,
    quiz: [
      `How would you explain “${topic}” to a non-technical teammate?`,
      "What is one important tradeoff or failure mode?",
      "What evidence would prove that your implementation works?",
    ],
    nextStep: "Complete the exercise, then paste your explanation into Resume Coach for feedback.",
  };
}

export function createDemoResumeCoaching(prompt: string) {
  const text = prompt.replace(/\s+/g, " ").trim().slice(0, 600);
  return `[Demo mode]\n\nUse this evidence-first structure:\n\nAction + what you built or improved + tools used + verified outcome.\n\nDraft based only on your text:\n• ${text}\n\nImprove it by adding a truthful scope, result, or validation method. Do not add a percentage or metric unless you can support it.`;
}

export function createDemoInterviewPractice(prompt: string) {
  const topic = prompt.replace(/\s+/g, " ").trim().slice(0, 180);
  return {
    question: `[Demo mode] Tell me about a project or experience that best demonstrates: ${topic}`,
    whyItMatters: "Interviewers look for clear evidence, sound decisions, and honest reflection—not just a list of technologies.",
    strongAnswerOutline: ["Situation and goal", "Your specific responsibility", "Actions and tradeoffs", "Result and evidence", "What you would improve next"],
    followUps: ["What was the hardest technical decision?", "How did you verify the result?", "What did you personally own?"],
    coachingTip: "Keep the answer under two minutes and separate your contribution from the team's work.",
  };
}
