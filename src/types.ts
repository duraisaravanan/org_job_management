export interface Organization {
  id: string;
  name: string;
  parentId?: string | null;
}

export interface Job {
  id: string;
  orgId: string;
  title: string;
  department?: string;
}

export interface Candidate {
  id: string;
  jobId: string;
  name: string;
  email: string;
  phone: string;
  description?: string;
  experienceYears?: number;
  expectedSalary?: number;
  resumeDataUrl?: string | null;
}

export interface DB {
  organizations: Organization[];
  jobs: Job[];
  candidates: Candidate[];
}
