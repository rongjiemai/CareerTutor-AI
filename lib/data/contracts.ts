export type CreateTargetJobInput = {
  title: string;
  company: string;
  description: string;
};

export type TargetJobRecord = CreateTargetJobInput & {
  id: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
};

export type ResumeRecord = {
  id: string;
  userId: string;
  fileName: string;
  storagePath: string;
  status: "uploaded" | "processing" | "ready" | "error";
  createdAt: string;
  updatedAt: string;
};

export interface TargetJobRepository {
  create(userId: string, input: CreateTargetJobInput): Promise<TargetJobRecord>;
  listByUser(userId: string): Promise<TargetJobRecord[]>;
}

export interface ResumeRepository {
  create(userId: string, fileName: string, storagePath: string): Promise<ResumeRecord>;
  listByUser(userId: string): Promise<ResumeRecord[]>;
}
