import { z } from "zod";

export const ResumeProfileSchema = z.object({
  summary: z.string(),
  skills: z.array(z.string()),
  education: z.array(z.string()),
  experience: z.array(z.string()),
  projects: z.array(z.string()),
});

export const JobRequirementsSchema = z.object({
  title: z.string(),
  requiredSkills: z.array(z.string()),
  preferredSkills: z.array(z.string()),
  responsibilities: z.array(z.string()),
});

export const SkillGapSchema = z.object({
  skill: z.string(),
  status: z.enum(["strong", "weak", "missing"]),
  evidence: z.array(z.string()),
  priority: z.number().int().min(1).max(5),
});

export const SkillGapsSchema = z.object({ gaps: z.array(SkillGapSchema) });

export const MatchScoreSchema = z.object({
  overall: z.number().int().min(0).max(100),
  rationale: z.string(),
  dimensions: z.object({
    technicalSkills: z.number().int().min(0).max(100),
    experience: z.number().int().min(0).max(100),
    education: z.number().int().min(0).max(100),
    evidence: z.number().int().min(0).max(100),
  }),
  strengths: z.array(z.string()),
  recommendations: z.array(z.string()),
});

export const RoadmapStepSchema = z.object({
  title: z.string(),
  skill: z.string(),
  outcome: z.string(),
  estimatedHours: z.number().int().min(1).max(200),
  evidenceRequired: z.string(),
});

export const RoadmapSchema = z.object({ steps: z.array(RoadmapStepSchema).min(1).max(12) });

export const TutorLessonSchema = z.object({
  lesson: z.string(),
  example: z.string(),
  exercise: z.string(),
  quiz: z.array(z.string()).min(2).max(5),
  nextStep: z.string(),
});

export const InterviewPracticeSchema = z.object({
  question: z.string(),
  whyItMatters: z.string(),
  strongAnswerOutline: z.array(z.string()),
  followUps: z.array(z.string()),
  coachingTip: z.string(),
});

export type ResumeProfileOutput = z.infer<typeof ResumeProfileSchema>;
export type JobRequirementsOutput = z.infer<typeof JobRequirementsSchema>;
export type SkillGapOutput = z.infer<typeof SkillGapSchema>;
export type MatchScoreOutput = z.infer<typeof MatchScoreSchema>;
export type RoadmapStepOutput = z.infer<typeof RoadmapStepSchema>;

