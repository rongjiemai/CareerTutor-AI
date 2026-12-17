import type {
  JobAnalyzer,
  MatchScoreCalculator,
  ResumeAnalyzer,
  RoadmapGenerator,
  SkillGapAnalyzer,
  TutorAgent,
} from "@/lib/ai/types";
import {
  InterviewPracticeSchema,
  JobRequirementsSchema,
  MatchScoreSchema,
  ResumeProfileSchema,
  RoadmapSchema,
  SkillGapsSchema,
  TutorLessonSchema,
} from "@/lib/ai/schemas";
import { structuredOutput, textOutput } from "@/lib/ai/openai";

const careerSafety = "Never invent candidate experience. Distinguish demonstrated evidence from assumptions. Be direct, practical, inclusive, and specific.";

export const resumeAnalyzer: ResumeAnalyzer = {
  analyze: (resumeText) => structuredOutput(
    ResumeProfileSchema,
    "resume_profile",
    `You are a rigorous resume analyst. Extract only claims supported by the resume. ${careerSafety}`,
    `Analyze this resume:\n\n${resumeText.slice(0, 60_000)}`,
  ),
};

export const jobAnalyzer: JobAnalyzer = {
  analyze: (jobDescription) => structuredOutput(
    JobRequirementsSchema,
    "job_requirements",
    "You analyze job descriptions into explicit, normalized requirements. Separate required and preferred skills.",
    `Analyze this job description:\n\n${jobDescription.slice(0, 40_000)}`,
  ),
};

export const skillGapAnalyzer: SkillGapAnalyzer = {
  analyze: async (profile, job) => {
    const result = await structuredOutput(
      SkillGapsSchema,
      "skill_gaps",
      `Compare resume evidence against job requirements. A skill is strong only with concrete evidence, weak with indirect evidence, and missing with none. Priority 5 is most important. ${careerSafety}`,
      `Resume profile:\n${JSON.stringify(profile)}\n\nJob requirements:\n${JSON.stringify(job)}`,
    );
    return result.gaps;
  },
};

export const matchScoreCalculator: MatchScoreCalculator = {
  calculate: (profile, job, gaps) => structuredOutput(
    MatchScoreSchema,
    "match_score",
    `Score job readiness conservatively. Weight required skills and demonstrated evidence most heavily. ${careerSafety}`,
    `Resume profile:\n${JSON.stringify(profile)}\n\nJob requirements:\n${JSON.stringify(job)}\n\nSkill gaps:\n${JSON.stringify(gaps)}`,
  ),
};

export const roadmapGenerator: RoadmapGenerator = {
  generate: async (gaps, availableHoursPerWeek) => {
    const result = await structuredOutput(
      RoadmapSchema,
      "career_roadmap",
      "Create a prioritized, achievable learning roadmap. Each step must produce verifiable portfolio or interview evidence.",
      `Available hours per week: ${availableHoursPerWeek}. Skill gaps:\n${JSON.stringify(gaps)}`,
    );
    return result.steps;
  },
};

export const tutorAgent: TutorAgent = {
  teach: (skill, learnerContext) => structuredOutput(
    TutorLessonSchema,
    "tutor_lesson",
    "You are a patient technical career tutor. Teach at the learner's demonstrated level, use a concrete example, then test understanding.",
    `Skill or question: ${skill}\n\nLearner profile: ${JSON.stringify(learnerContext)}`,
  ),
};

export function coachResume(prompt: string, context: unknown) {
  return textOutput(
    `You are an honest resume coach. Improve clarity, relevance, and evidence without inventing facts. Flag unsupported claims and provide revised bullets only when grounded in supplied information. ${careerSafety}`,
    `Candidate context:\n${JSON.stringify(context)}\n\nRequest or draft:\n${prompt.slice(0, 20_000)}`,
  );
}

export function prepareInterview(prompt: string, context: unknown) {
  return structuredOutput(
    InterviewPracticeSchema,
    "interview_practice",
    `You are a demanding but supportive interviewer. Create role-specific practice grounded in the candidate and target job. ${careerSafety}`,
    `Candidate and role context:\n${JSON.stringify(context)}\n\nPractice request or candidate answer:\n${prompt.slice(0, 12_000)}`,
  );
}

