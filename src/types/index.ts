export interface Module {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  icon: string;
  route: string;
  color: string;
}

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  content: LessonContent[];
}

export interface LessonContent {
  type: 'text' | 'list' | 'diagram' | 'table' | 'checklist';
  content: string | string[] | TableData;
  heading?: string;
}

export interface TableData {
  headers: string[];
  rows: string[][];
}

export interface BreastCase {
  id: string;
  lesion: string;
  architecture?: string;
  nuclear_grade?: string;
  biomarkers?: {
    ER?: string;
    PR?: string;
    HER2?: string;
    Ki67?: string;
    Ecadherin?: string;
  };
  question: string;
  options: string[];
  correct: string;
  rationale: string;
}

export interface BiomarkerEntry {
  id: string;
  pattern: string;
  category: string;
}

export interface MarginCase {
  id: string;
  specimen: string;
  orientation: string[];
  inking: Record<string, string>;
  finding: string;
  interpretation: string;
}

export interface AssessmentQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  category: string;
}

export interface InteractiveTool {
  id: string;
  title: string;
  description: string;
  type: 'biomarker-scoring' | 'differential' | 'margin-navigator' | 'calcification';
}
