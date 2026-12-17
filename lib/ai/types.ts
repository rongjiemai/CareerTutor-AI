export type ResumeProfile = {
  summary: string;
  skills: string[];
  education: string[];
  experience: string[];
  projects: string[];
};

export type JobRequirements = {
  title: string;
  requiredSkills: string[];
  preferredSkills: string[];
  responsibilities: string[];
};

export type SkillGap = { skill: string; status: "strong" | "weak" | "missing"; evidence: string[]; priority: number };
export type MatchScore = { overall: number; rationale: string; dimensions: Record<string, number>; strengths: string[]; recommendations: string[] };
export type RoadmapStep = { title: string; skill: string; outcome: string; estimatedHours: number; evidenceRequired: string };

export interface ResumeAnalyzer { analyze(resumeText: string): Promise<ResumeProfile> }
export interface JobAnalyzer { analyze(jobDescription: string): Promise<JobRequirements> }
export interface SkillGapAnalyzer { analyze(profile: ResumeProfile, job: JobRequirements): Promise<SkillGap[]> }
export interface MatchScoreCalculator { calculate(profile: ResumeProfile, job: JobRequirements, gaps: SkillGap[]): Promise<MatchScore> }
export interface RoadmapGenerator { generate(gaps: SkillGap[], availableHoursPerWeek: number): Promise<RoadmapStep[]> }
export interface TutorAgent { teach(skill: string, learnerContext: ResumeProfile): Promise<{ lesson: string; exercise: string; quiz: string[] }> }
