import { ForensicMetric, SpeakerProfile } from '../types';

export const SPEAKER_PROFILES: SpeakerProfile[] = [
  {
    id: 'EHSANI_PJ',
    name: 'Pejhman "PJ" Ehsani',
    role: 'Husband (Declarant)',
    originalASRNames: ['Speaker 1', 'Mr. Asani', 'Mr. Sani', 'Mr. Sonny', 'Mr. Sarney'],
    credibilityScore: 35,
    factualAccuracyScore: 40,
    powerDynamicsRating: 'Defensive, Evasive, Stressed',
    ethicalComplianceStatus: 'VULNERABLE',
    veracityNotes: 'Admits to methamphetamine use as recently as July, citing a "relapse." Claims zero income and repossessed car, yet has hired five successive attorneys, indicating unrecorded funding. Evades direct questions on credit card specifics and recovery homegroups, relying on verbal hedges like "I don\'t know" or "I go online." Claims to have spent thousands on gifts and cards that are stacked at home due to an Order of Protection but lacks receipts.'
  },
  {
    id: 'EHSANI_EUGENIA',
    name: 'Eugenia Ehsani',
    role: 'Wife (Witness)',
    originalASRNames: ['Mrs. Asani', 'Mrs. Arney', 'Mrs. Sawney', 'Gina Soni', 'Jana', 'Mississaune'],
    credibilityScore: 88,
    factualAccuracyScore: 90,
    powerDynamicsRating: 'Empowered, Cooperative, Stressed',
    ethicalComplianceStatus: 'COMPLIANT',
    veracityNotes: 'Highly credible business owner managing 1220 Vacation Home Services. Cooperatively presents detailed commercial figures ($212,400 gross profit for early 2021). Testifies factually to paying substantial weekly payrolls ($8k-$12k) and personal card structures. Admits PJ was initially useful floating early payroll with $1k but notes her entire operation is dragged down by PJ\'s credit score, repossessions, and active threats. Testifies to PJ\'s intimidation of prospective renters, making the Allen Road side A unrentable.'
  },
  {
    id: 'BEESON_JAIR',
    name: 'Jair Beeson',
    role: "Wife's Attorney",
    originalASRNames: ['Speaker 0', 'Speaker 2', 'Mr. Beaston', 'Mr. Beats'],
    credibilityScore: 60,
    factualAccuracyScore: 70,
    powerDynamicsRating: 'Aggressive, Self-Defending',
    ethicalComplianceStatus: 'VIOLATION_INDICATED',
    veracityNotes: 'Highly competent but exhibits serious ethical boundary breaches by actively engaging in UNSWORN ADVOCATE TESTIMONY. Defends his and co-counsel Kelly\'s honor directly from the podium without being sworn: "I\'ve never been arrested... I served this country with a top secret clearance." Frequently interrupts proceedings to introduce unsworn factual context rather than introducing sworn testimony, exposing his client to procedural waiver on appeal.'
  },
  {
    id: 'KELLY_KEVIN',
    name: 'Kevin Kelly',
    role: "Wife's Co-Counsel",
    originalASRNames: ['Speaker 0', 'Mr. Keller', 'Mr. Deach', 'Mr. Speech'],
    credibilityScore: 50,
    factualAccuracyScore: 65,
    powerDynamicsRating: 'Dominant, Interrogative',
    ethicalComplianceStatus: 'VIOLATION_INDICATED',
    veracityNotes: 'Engages in highly aggressive cross-examination of PJ, bordering on badgering. Improperly injects his own unsworn testimony onto the record to impeach PJ: "Mr. Ehsani, unfortunately you are talking to someone who is very familiar with recovery..." Uses leading, heavily loaded questions that assume facts not in evidence.'
  },
  {
    id: 'KEATS_KEVIN',
    name: 'Kevin Keats / Teets',
    role: "Husband's Attorney",
    originalASRNames: ['Speaker 2', 'Speaker 3', 'Mr. Teach', 'Mr. Tate', 'Mr. States'],
    credibilityScore: 65,
    factualAccuracyScore: 70,
    powerDynamicsRating: 'Reactive, Deficit-Managing',
    ethicalComplianceStatus: 'VULNERABLE',
    veracityNotes: 'PJ\'s fifth attorney, forced to operate at an severe informational deficit. Shows professional composure but struggles with PJ\'s non-compliance regarding the mandatory hair follicle test, offering weak, unsworn excuses. Tries to negotiate a "creative solution" for PJ to operate an Airbnb next door to PJ\'s residence but is quickly shut down by the court due to spoliation, drug, and liability risks.'
  },
  {
    id: 'JUDGE_ROBINSON',
    name: 'Presiding Judge Robinson',
    role: 'Presiding Judge',
    originalASRNames: ['Speaker 3', 'Speaker 1'],
    credibilityScore: 95,
    factualAccuracyScore: 95,
    powerDynamicsRating: 'Authoritative, Controlled, Pragmatic',
    ethicalComplianceStatus: 'COMPLIANT',
    veracityNotes: 'Maintains extreme procedural and conceptual control. Outraged by PJ\'s repeated willful defiance of hair follicle drug screening orders, declaring: "Until he obeys my order, I\'m not granting him any parenting time... No drug screen, no parenting time. Period." Correctly applies the law of preclusion and strikes PJ\'s speculative, hearsay-filled affidavit. Rejects alternative Airbnb arrangements due to seizure/liability risks, and pragmatically awards PJ the DJ equipment ($20,000 value) to offset the support burden.'
  }
];

export const FORENSIC_METRICS_TRANSCRIPT_1: ForensicMetric[] = [
  {
    speakerName: 'Pejhman "PJ" Ehsani',
    role: 'Husband (Declarant)',
    wordCount: 1475,
    speechPercentage: 42.1,
    interruptionsMade: 8,
    interruptedBy: 18,
    questionsAsked: 2,
    questionsReceived: 45,
    hedgingCount: 54, // "um", "uh", "probaby", "I don't know", "I believe"
    certaintyCount: 12  // "definitely", "absolutely", "100%"
  },
  {
    speakerName: 'Judge Robinson',
    role: 'Presiding Judge',
    wordCount: 1120,
    speechPercentage: 31.9,
    interruptionsMade: 14,
    interruptedBy: 2,
    questionsAsked: 22,
    questionsReceived: 1,
    hedgingCount: 11,
    certaintyCount: 29
  },
  {
    speakerName: 'Kevin Kelly / Beeson',
    role: "Wife's Council",
    wordCount: 710,
    speechPercentage: 20.2,
    interruptionsMade: 19,
    interruptedBy: 4,
    questionsAsked: 18,
    questionsReceived: 0,
    hedgingCount: 6,
    certaintyCount: 18
  },
  {
    speakerName: 'Mr. Keats / Teets',
    role: "Husband's Council",
    wordCount: 205,
    speechPercentage: 5.8,
    interruptionsMade: 3,
    interruptedBy: 6,
    questionsAsked: 5,
    questionsReceived: 0,
    hedgingCount: 4,
    certaintyCount: 2
  }
];

export const FORENSIC_METRICS_TRANSCRIPT_2: ForensicMetric[] = [
  {
    speakerName: 'Jair Beeson',
    role: "Wife's Attorney",
    wordCount: 580,
    speechPercentage: 55.4,
    interruptionsMade: 5,
    interruptedBy: 1,
    questionsAsked: 0,
    questionsReceived: 3,
    hedgingCount: 3,
    certaintyCount: 16 // "never", "obviously", "proper", "not on probation", "not proper"
  },
  {
    speakerName: 'Judge Robinson',
    role: 'Presiding Judge',
    wordCount: 320,
    speechPercentage: 30.6,
    interruptionsMade: 1,
    interruptedBy: 0,
    questionsAsked: 4,
    questionsReceived: 0,
    hedgingCount: 4,
    certaintyCount: 8
  },
  {
    speakerName: 'Court Clerk / Bailiff',
    role: 'Clerk / Officer',
    wordCount: 145,
    speechPercentage: 14.0,
    interruptionsMade: 0,
    interruptedBy: 0,
    questionsAsked: 2,
    questionsReceived: 0,
    hedgingCount: 2,
    certaintyCount: 1
  }
];

export interface LinguisticMarkerInstance {
  timestamp: string;
  speaker: string;
  type: 'HEDGING' | 'CERTAINTY' | 'EVASIVE_CHOICE' | 'RESPONSIBILITY_DEFLECTION' | 'UNSWORN_ADVOCATE_TESTIMONY';
  textCut: string;
  explanation: string;
}

export const LINGUISTIC_MARKERS_CATALOGUE: LinguisticMarkerInstance[] = [
  {
    timestamp: '00:07:14',
    speaker: 'Pejhman "PJ" Ehsani',
    type: 'HEDGING',
    textCut: 'Um... Well... I\'d say...',
    explanation: 'Verbal fillers demonstrating severe cognitive load when asked to name specific credit cards from his submitted debt schedules. Indicates evasiveness or lack of familiarity with his own debt documents.'
  },
  {
    timestamp: '00:19:16',
    speaker: 'Pejhman "PJ" Ehsani',
    type: 'RESPONSIBILITY_DEFLECTION',
    textCut: 'I didn\'t use any business funds for... persons of the lawyers.',
    explanation: 'Passive or scrambled grammatical syntax used to deflect the core accusation of commingling marital business cash flow to pay personal legal invoices.'
  },
  {
    timestamp: '01:43:00',
    speaker: 'Pejhman "PJ" Ehsani',
    type: 'RESPONSIBILITY_DEFLECTION',
    textCut: 'my personal also were tied to the business... My personal cards also went',
    explanation: 'Use of passive construction and nominalization ("were tied to", "went") to describe credit card defaults, hiding his own agency in running up the balances and stopping payments.'
  },
  {
    timestamp: '03:17:82',
    speaker: 'Kevin Kelly',
    type: 'UNSWORN_ADVOCATE_TESTIMONY',
    textCut: 'you\'re speaking to somebody who\'s very familiar with recovery. every meeting is an actual group.',
    explanation: 'Highly improper statement where Wife\'s attorney Kevin Kelly uses the first person and cites his own personal knowledge/experience to impeach the witness, creating a profound ethical violation of the advocate-witness rule.'
  },
  {
    timestamp: '03:40:56',
    speaker: 'Jair Beeson',
    type: 'UNSWORN_ADVOCATE_TESTIMONY',
    textCut: 'I\'m not on probation with the board. I\'ve never been arrested... I serve this country with the top secret security clearance...',
    explanation: 'Attorney Beeson testifying about his own background, background checks, and Board of Professional Responsibility standing during an unsworn oral argument, making himself a material witness.'
  },
  {
    timestamp: '02:08:16',
    speaker: 'Pejhman "PJ" Ehsani',
    type: 'EVASIVE_CHOICE',
    textCut: 'I don\'t feel the need to put myself out there in harm\'s way...',
    explanation: 'Using COVID exposure safety as a high-valence moral shield to justify complete voluntary underemployment, which the court subsequently characterized as a failure to seek available work.'
  }
];
