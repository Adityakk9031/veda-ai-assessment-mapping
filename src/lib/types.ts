export interface BoundingBox {
  ymin: number; // 0 - 100 percentage or 0 - 1000 scale
  xmin: number;
  ymax: number;
  xmax: number;
}

export interface AnswerRegion {
  pageNumber: number; // 1-indexed
  bbox: BoundingBox;
  segmentLabel?: string; // e.g. "Part 1 (Page 1)", "Part 2 (Page 2 continued)"
}

export type EvaluationStatus = 'correct' | 'partial' | 'incorrect' | 'unanswered';
export type MappingStatus = 'mapped' | 'out_of_order' | 'unanswered' | 'extra_unmatched';

export interface RubricItem {
  criterion: string;
  marksEarned: number;
  maxMarks: number;
  reason: string;
}

export interface QuestionItem {
  id: string;
  orderIndex: number;
  questionNumber: string; // e.g., "1", "2", "3", "11 (a)", "11 (b)"
  parentQuestionId?: string; // for subparts
  section?: string; // e.g., "Section A", "Section B"
  text: string;
  maxMarks: number;
  status: MappingStatus;
  answerRegions: AnswerRegion[];
  studentAnswerText: string;
  awardedMarks: number;
  evaluation: EvaluationStatus;
  aiFeedback: string;
  rubricBreakdown?: RubricItem[];
  outOfOrderNote?: string;
  confidenceScore?: number; // 0 - 100%
}

export interface UnmatchedAnswer {
  id: string;
  pageNumber: number;
  bbox: BoundingBox;
  transcribedText: string;
  notes: string;
  possibleQuestionRef?: string;
}

export interface AssessmentResult {
  id: string;
  title: string;
  studentName: string;
  rollNumber: string;
  subject: string;
  totalMaxMarks: number;
  totalAwardedMarks: number;
  questionPaperPages: string[]; // data URLs / image URLs
  answerSheetPages: string[];   // data URLs / image URLs
  questions: QuestionItem[];
  unmatchedAnswers: UnmatchedAnswer[];
  overallFeedback: string;
  strengths: string[];
  areasForImprovement: string[];
  processedAt: string;
  modelUsed: string;
}

export type GeminiModelOption =
  | 'gemini-3.1-flash-lite'
  | 'gemini-2.5-flash-lite'
  | 'gemini-2.0-flash';

export interface ProcessingStep {
  id: string;
  label: string;
  description: string;
  status: 'pending' | 'in_progress' | 'completed' | 'error';
}
