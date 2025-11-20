// src/lib/matching-engine.ts
export interface Candidate {
  id: string;
  skills: string[];
  desiredSalary: number;
  location: string;
  visaSponsorship: boolean;
}

export interface Job {
  id: string;
  title: string;
  requiredSkills: string[];
  salaryRange: { min: number; max: number };
  location: string;
  offersVisaSponsorship: boolean;
}

export interface MatchResult {
  score: number;
  reasons: string[];
}

export const calculateMatchScore = (candidate: Candidate, job: Job): MatchResult => {
  let score = 0;
  const reasons: string[] = [];

  // Skills matching (50% of score)
  const hasSkill = (skill: string) => candidate.skills.includes(skill);
  const matchedSkills = job.requiredSkills.filter(hasSkill);
  const skillsScore = (matchedSkills.length / job.requiredSkills.length) * 50;
  score += skillsScore;

  if (skillsScore < 50) {
    reasons.push(`Missing required skills: ${job.requiredSkills.filter(skill => !hasSkill(skill)).join(', ')}`);
  }

  // Salary compatibility (30% of score)
  const candidateInRange = candidate.desiredSalary >= job.salaryRange.min && 
                          candidate.desiredSalary <= job.salaryRange.max;
  if (candidateInRange) {
    score += 30;
    reasons.push("Salary expectations match");
  } else {
    reasons.push("Salary expectations don't match range");
  }

  // Location & Visa (20% of score)
  if (candidate.location === job.location) {
    score += 10;
    reasons.push("Location match");
  }

  if (candidate.visaSponsorship && job.offersVisaSponsorship) {
    score += 10;
    reasons.push("Visa sponsorship available");
  }

  return { score: Math.round(score), reasons };
};