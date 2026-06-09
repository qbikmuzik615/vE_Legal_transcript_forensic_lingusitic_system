/**
 * Core types for the Litigation Transcript Analysis & Forensic Linguistic System.
 * Fully typed to ensure neuro-symbolic mapping integrity.
 */

export interface TranscriptItem {
  id: string;
  index: number;
  timestamp: string;
  speakerId: 'SPEAKER_0' | 'SPEAKER_1' | 'SPEAKER_2' | 'SPEAKER_3' | 'SYSTEM' | string;
  rawSpeakerName: string; // "Speaker 0", "Speaker 1", etc.
  correctedSpeakerName: string; // "Beeson", "Kelly", "Ehsani", etc.
  speakerRole: string; // "Wife's Attorney", "Husband (Declarant)", "Judge", etc.
  rawText: string; // Text containing ASR errors
  correctedText: string; // Text corrected to Ehsani, PJ, Pejhman, etc.
  asrPatched: boolean; // True if ASR corrections were applied
  flaggedIssues: string[]; // Reference to Issue IDs
  linguisticMarkers?: {
    type: 'HEDGING' | 'CERTAINTY' | 'EVASIVE' | 'MILITARY_CLAWBACK' | 'UNSWORN_TESTIMONY' | string;
    phrase: string;
    explanation: string;
  }[];
}

export interface ForensicMetric {
  speakerName: string;
  role: string;
  wordCount: number;
  speechPercentage: number;
  interruptionsMade: number;
  interruptedBy: number;
  questionsAsked: number;
  questionsReceived: number;
  hedgingCount: number;
  certaintyCount: number;
}

export interface SpeakerProfile {
  id: string;
  name: string;
  role: string;
  originalASRNames: string[];
  credibilityScore: number; // 0 - 100
  veracityNotes: string;
  powerDynamicsRating: string; // e.g. "Dominant", "Defensive"
  factualAccuracyScore: number; // 0 - 100
  ethicalComplianceStatus: 'COMPLIANT' | 'VULNERABLE' | 'VIOLATION' | string;
}

export interface IRACAnalysis {
  id: string;
  issue: string;
  rule: string;
  ruleCitations: {
    authority: string;
    text: string;
    url?: string;
  }[];
  analysis: string;
  proceduralSubAnalysis: string;
  factualAccuracyAssessment: string;
  evidentiaryIssues: string;
  comparativeCaseLaw: {
    authority: string;
    distinguishing?: string;
    citation: string;
  }[];
  conclusion: string;
  flagLevel: 'CRITICAL' | 'MODERATE' | 'MINOR' | 'INFORMATIONAL';
  tags: string[];
}

export interface IssueFlag {
  id: string; // e.g. "ISSUE_001"
  category: 'FACTUAL' | 'LEGAL' | 'PROCEDURAL' | 'ETHICAL' | 'EVIDENTIARY' | 'CREDIBILITY' | 'STRATEGIC';
  severity: 'CRITICAL' | 'MODERATE' | 'MINOR' | 'INFORMATIONAL';
  shortDesc: string;
  timestamp: string;
  excerpt: string;
  details: string;
  applicableLaw: string;
  citationUrl?: string;
  consequences: string[];
  recommendations: string[];
  iracRef?: string;
}

export interface ProofMatrixNode {
  legalElement: string;
  supportingFactualAssertion: string;
  evidenceId: string;
  evidenceSource: string;
  witness: string;
  status: 'CLEARED' | 'PENDING' | 'VULNERABLE';
  objection: string;
  rebuttal: string;
}

export interface StrategicPerspective {
  persona: string;
  title: string;
  stance: string;
  coreArguments: string[];
  vulnerabilitiesUncovered: string[];
  tacticalCountermoves: string[];
}

export interface AuditCheckItem {
  id: string;
  section: string;
  description: string;
  status: 'COMPLIANT' | 'PARTIAL' | 'NON_COMPLIANT';
  verificationEvidence: string;
}

export interface QuantitativeRiskMatrix {
  legalMeritScore: number;       // 0 - 100
  evidentiaryStrengthScore: number; // 0 - 100
  proceduralVulnerabilityScore: number; // 0 - 100 (high = bad)
  appellateReversalRisk: number;  // 0 - 100
  sanctionsRisk: number;          // 0 - 100
  constitutionalVolatility: number; // 0 - 100
  settlementLeverageScore: number; // 0 - 100
}
