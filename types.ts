
export enum UserRole {
  SYS_ADMIN = '系统管理员',
  QUESTION_ADMIN = '题库管理员',
  EXAM_ADMIN = '考务管理员',
  SITE_ADMIN = '考点管理员',
  ASSESSOR = '现场考评员',
  LEAD_ASSESSOR = '现场考评组长',
  SUPERVISOR = '督导员'
}

export interface KnowledgeNode {
  id: string;
  name: string;
  type: 'occupation' | 'module' | 'project' | 'skill';
  children?: KnowledgeNode[];
  isMandatory?: boolean;
  weight?: number;
}

export interface Question {
  id: string;
  title: string;
  type: 'theory' | 'practical' | 'wps';
  occupation: string;
  level: string;
  status: 'draft' | 'published';
}

export interface ScoringStandard {
  id: string;
  point: string;
  score: number;
  isNegation: boolean; // 一票否决
  isMandatory: boolean; // 必达项
  deductionType: 'direct' | 'per_instance';
}

export interface ExamBatch {
  id: string;
  name: string;
  type: string;
  occupation: string;
  level: string;
  date: string;
  status: 'pending' | 'approved' | 'running' | 'completed';
  site: string;
  candidatesCount: number;
}
