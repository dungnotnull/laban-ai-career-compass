export interface CareerAnalysisItem {
  id: string;
  rank: number;
  title: string;
  titleVi: string;
  category: 'trending' | 'vulnerable';
  resilienceScore: number; // 0-100
  automationExposure: number; // 0-100%
  laborDemandIndex?: number; // 0-100% (Chỉ số cung cầu lao động)
  demandGrowthRate: string; // e.g. "+38% (2024-2028)" or "-24% (2024-2028)"
  averageSalaryVND: string; // e.g. "30,000,000 - 55,000,000 VND"
  whyTrendingOrVulnerable: string;
  keySkillsRequiredOrAtRisk: string[];
  humanMoatFactor: string;
  citedResearchPaper: {
    title: string;
    institution: string;
    year: number;
    quoteOrKeyFinding: string;
  };
  transitionAdvice: string;
}

export interface ComprehensiveCareerAnalysisResult {
  candidateProfileSummary: {
    strengths: string[];
    weaknesses: string[];
    interests: string[];
    currentSkills: string[];
    currentRole: string;
  };
  trendingCareers: CareerAnalysisItem[]; // 10 careers
  vulnerableCareers: CareerAnalysisItem[]; // 10 careers
  strategicTakeawaysVi: string;
  academicMethodologyBasis: string;
}
