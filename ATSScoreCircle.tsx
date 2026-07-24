export interface ResumeAnalysisResult {
  atsScore: number;
  detectedJobTitle: string;
  summary: string;
  sectionScores: {
    impact: number;
    brevity: number;
    formatting: number;
    style: number;
    keywordMatch: number;
  };
  missingKeywords: Array<{
    keyword: string;
    importance: 'High' | 'Medium' | 'Low';
    category: string;
  }>;
  strengths: Array<{
    title: string;
    description: string;
  }>;
  actionableImprovements: Array<{
    category: string;
    issue: string;
    recommendation: string;
    priority: 'High' | 'Medium' | 'Low';
    exampleBefore?: string;
    exampleAfter?: string;
  }>;
  atsFormattingFeedback: string[];
}

export interface InterviewQuestion {
  id: string;
  category: 'Technical' | 'Behavioral' | 'System Design' | 'Scenario' | 'Leadership';
  questionText: string;
  context: string;
  evaluationCriteria: string[];
  hint: string;
}

export interface AnswerEvaluation {
  questionId: string;
  score: number; // 1 - 10
  verdict: 'Excellent' | 'Good' | 'Needs Improvement' | 'Poor';
  starBreakdown: {
    situation: string;
    task: string;
    action: string;
    result: string;
  };
  strengths: string[];
  missedPoints: string[];
  improvedAnswer: string;
  speechTips?: string;
}

export interface SkillGap {
  skill: string;
  category: string;
  currentLevel: 'None' | 'Beginner' | 'Intermediate' | 'Advanced';
  targetLevel: 'Intermediate' | 'Advanced' | 'Expert';
  priority: 'Critical' | 'Recommended' | 'Optional';
}

export interface RoadmapMilestone {
  id: string;
  title: string;
  description: string;
  estimatedHours: number;
  completed?: boolean;
  resources: Array<{
    title: string;
    type: 'Course' | 'Book' | 'Project' | 'Doc' | 'Certification';
    url?: string;
  }>;
}

export interface RoadmapPhase {
  phaseNumber: number;
  title: string;
  duration: string;
  focus: string;
  milestones: RoadmapMilestone[];
}

export interface CareerRoadmapResult {
  currentRole: string;
  targetRole: string;
  overallReadinessScore: number; // 0 - 100
  estimatedMonthsToGoal: number;
  executiveSummary: string;
  skillGaps: SkillGap[];
  phases: RoadmapPhase[];
  keyCertificationsToTarget: string[];
  recommendedProjects: Array<{
    title: string;
    description: string;
    techStack: string[];
  }>;
}

export interface SampleResume {
  id: string;
  title: string;
  role: string;
  text: string;
}
