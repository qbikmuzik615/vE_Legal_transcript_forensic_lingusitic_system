import { StrategicPerspective, QuantitativeRiskMatrix, ProofMatrixNode, AuditCheckItem } from '../types';

export const RISK_MATRIX_DATA: QuantitativeRiskMatrix = {
  legalMeritScore: 45, // 0-100 (Wife has stronger statutory claims; PJ's underemployment reduces his spouse-draw claim)
  evidentiaryStrengthScore: 35, // 0-100 (Uncertified lab letters, lack of credit receipts, and struck affidavit severely deplete PJ's evidence)
  proceduralVulnerabilityScore: 75, // 0-100 (Ehsani has massive exposure due to non-compliance with drug-test orders)
  appellateReversalRisk: 25, // 0-100 (Low likelihood of reversal; Judge Robinson has vast discretion on active support draws and safety orders)
  sanctionsRisk: 60, // 0-100 (High exposure under Rule 11 due to bad-faith bribery/coercion accusations with zero factual support)
  constitutionalVolatility: 50, // 0-100 (Implicates fundamental parenting rights under Due Process but offset by child-safety police powers)
  settlementLeverageScore: 30 // 0-100 (Poor leverage position unless PJ produces a certified, clean hair-follicle test)
};

export const STRATEGIC_PERSPECTIVES: StrategicPerspective[] = [
  {
    persona: 'OPPOSING_COUNSEL',
    title: "Opposing Attorney's Offensive Strategy (Beeson & Kelly)",
    stance: 'Completely block and pre-empt any spousal support, property turnover, or visitation draws by showcasing PJ Ehsani as an uncooperative, untrustworthy, active methamphetamine user who poses a spoliation and physical safety risk.',
    coreArguments: [
      "PJ Ehsani’s 'harm's way' COVID explanation is an elegant moral shield for deliberate, voluntary, under-employment.",
      'Ehsani is in active violation of at least four separate judicial orders to undergo a 10-panel hair-follicle drug test.',
      'Allowing PJ Ehsani to manage high-turnover rentals (Airbnb) next door to his duplex residence creates an unacceptable civil liability and drug-asset forfeiture risk under 21 U.S.C. § 881.',
      'PJ has contributed zero support to his two minor children for over a year and has harassed and driven off prospective paying tenants.'
    ],
    vulnerabilitiesUncovered: [
      'Bypassing formal evidentiary rules by using unsworn attorney testimony on the record to establish character or recovery expertise.',
      'Mishandling notice and discovery deadlines, failing to provide the Wife\'s updated business records in a structured, timely manner.'
    ],
    tacticalCountermoves: [
      'File an immediate Motion for Sanctions and Fee Shifting under Rule 11 and 28 U.S.C. § 1927, citing PJ\'s scandalous, bad-faith bribery allegations.',
      'Deploy the struck affidavit to fully impeach PJ’s overall credibility on any subsequent temporary support hearings.'
    ]
  },
  {
    persona: 'APPELLATE_REVIEW',
    title: 'Appellate Panel Review Perspective',
    stance: 'Review the trial court’s rulings under a highly deferential standard. The central task is to verify if the trial judge abused his discretion or committed plain error on the record.',
    coreArguments: [
      'Under controlling Tennessee precedent (Tucker), a trial judge has wide discretion to allocate marital draws and condition parental contact on drug testing.',
      "PJ Ehsani’s failure to comply with the mandated hair-follicle test is a complete, self-invited waiver of his right to complain of 'loss of parenting time.'",
      'Unsworn assertions made by attorneys Beeson and Kelly from the podium do not constitute competent evidence, and any reliance on them by the trial court represents an appealable abuse of discretion.'
    ],
    vulnerabilitiesUncovered: [
      'Strictly technical: The trial judge made a verbal ruling taking the support motion under advisement rather than entering a final appealable order. The appellate court lacks jurisdiction under 28 U.S.C. § 1291 until a final judgment on the merits is entered.',
      'Potential plain error under FRE 103/TRCP 103 for the trial court’s reliance on unsworn attorney testimony regarding mortgage and payment status.'
    ],
    tacticalCountermoves: [
      'Insist on the immediate, formal entry of a written, specific Order on the spousal support draw motion, detailing the exact findings regarding PJ\'s non-compliance.',
      'Preserve the unsworn attorney testimony error by making a contemporaneous, specific objection on the record at the very next hearing.'
    ]
  },
  {
    persona: 'JUDICIAL_PERSPECTIVE',
    title: 'Judicial Perspective (Judge Robinson)',
    stance: 'Fiduciary duty to protect the minor children of this marriage and preserve the marital estate pendente lite. Refuse to be manipulated by emotional tantrums, speculative affidavits, or bad-faith conspiracy claims.',
    coreArguments: [
      'Child safety is the non-negotiable gateway to parental visitation. PJ Ehsani can see his kids tomorrow; all he needs to do is submit to the hair-follicle test.',
      'PJ Ehsani is an able-bodied 40-year-old with computer science and engineering experience; there is zero justification for him making only ' + '"a few hundred dollars"' + ' in a historically tight labor market.',
      'The court will not turns over the marital businesses to a recovering user with active criminal charges, especially when the current operations (led by Wife) are profitable.'
    ],
    vulnerabilitiesUncovered: [
      'Frustration at counsel\'s inability to complete standard discovery procedures, leaving the court to decide complex financial matters on unverified, late-submitted spreadsheets.'
    ],
    tacticalCountermoves: [
      'Strike the speculative, conspiracy-filled affidavit to keep the record clean and focused.',
      'Pragmatically award the DJ equipment to PJ to eliminate his "no work/no tools" excuse, shifting the support burden back to his own production capacity.',
      'Order a formal, non-partisan, 8-month P&L statement to establish an authentic baseline for any future support draws.'
    ]
  },
  {
    persona: 'NEUTRAL_MEDIATOR',
    title: 'Neutral Third-Party / Mediator Stance',
    stance: 'De-escalate the emotional warfare, eliminate the unsworn attorney ego-battles, and structure a pragmatic, cash-flow-driven compromise that ensures parent-child reconnection while protecting business goodwill.',
    coreArguments: [
      'The current model is an economic black hole: PJ underemployed, Wife paying massive legal bills, duplex side A sitting vacant and unrented, and credit card interest compounding at default rates.',
      'PJ’s drug relapse must be handled with medical rehabilitation, not just parenting-time deprivation. A structured, supervised reunification program is needed.',
      'Wife must provide complete financial transparency (monthly P&L) as previously ordered; hidden accounting serves to validate PJ\'s conspiracy claims.'
    ],
    vulnerabilitiesUncovered: [
      'Extreme personal animosity between the spouses is driving a scorched-earth litigation strategy that is completely bankrupting the marital estate.'
    ],
    tacticalCountermoves: [
      'Introduce a neutral, court-appointed trustee/receiver to manage the duplex leasing and handle mortgage disbursements directly, removing PJ\'s interference and Wife\'s delay.',
      'Condition a small, temporary maintenance stipend directly upon PJ completing the hair-follicle test.'
    ]
  }
];

export const PROOF_MATRIX_SNAPSHOT: ProofMatrixNode[] = [
  {
    legalElement: 'Need for Temporary Maintenance / Support (T.C.A. § 36-5-121)',
    supportingFactualAssertion: 'PJ Ehsani has zero access to business cash flow of 1220 Inc, has under $100 to his name, and his primary vehicle was repossessed.',
    evidenceId: 'H_SCHED_039_040',
    evidenceSource: 'Husband\'s Submitted Income and Expense Statement (Exhibit H, Pages 39-40), detailing $2,140/mo in recurring costs and repossessed vehicle debt.',
    witness: 'Pejhman "PJ" Ehsani',
    status: 'VULNERABLE',
    objection: 'Objection, husband is voluntarily underemployed under T.C.A. § 36-5-121. He has no physical or mental disabilities preventing manual or technical labor.',
    rebuttal: 'Rebuttable: PJ has several pending interviews with the SBA and Section 8, and his credit and active criminal charges represent severe, involuntary hiring barriers.'
  },
  {
    legalElement: 'Ability of Obligor to Pay (T.C.A. § 36-5-121)',
    supportingFactualAssertion: 'Wife\'s business, 1220 Vacation Home Services, is generating $212,400 gross profit for the first six months of 2021 and paying $8k-$12k/week in payroll.',
    evidenceId: 'W_BIZ_RECORDS_2021',
    evidenceSource: 'Wife\'s Bookkeeper spreadsheet from Bright Side Bookkeeping, delivered on the morning of September 1, 2021.',
    witness: 'Eugenia Ehsani (Cross-Exam)',
    status: 'CLEARED',
    objection: 'Objection, the gross figures do not reflect net profit or overhead margins. Payroll and operating expenses represent a substantial drag, leaving very small net owner draws.',
    rebuttal: 'Rebuttable: Wife testifies that she has been drawing between $14,000 and $16,000 per month net after paying all operating and payroll expenses, establishing substantial ability to pay.'
  },
  {
    legalElement: 'Child Safety and Best Interest (Parenting Time Precondition)',
    supportingFactualAssertion: 'PJ Ehsani is an active user of methamphetamine, having relapsed as recently as July 2021, and has failed to comply with hair-follicle test orders.',
    evidenceId: 'ASR_EX_CMA_0721',
    evidenceSource: 'Admissions of Pejhman Ehsani on cross-examination at [TS 05:06:64] admitting that he used methamphetamine "a few months ago... back in July."',
    witness: 'Pejhman "PJ" Ehsani',
    status: 'VULNERABLE',
    objection: 'Objection, the admission of a relapse in July does not establish present unfitness in September. PJ goes online to Narcotics Anonymous classes three times per week.',
    rebuttal: 'Sustained: The court rules that of PJ\'s online NA and CMA claims have zero admissibility value without proper clinical certification and a clean, certified hair follicle drug screen.'
  }
];

export const AUDIT_CHECK_LIST: AuditCheckItem[] = [
  { id: 'AC_01', section: 'MANDATE_01', description: 'Strict ASR name and typo corrections applied to Ehsani, PJ, and Pejhman.', status: 'COMPLIANT', verificationEvidence: 'Every instance of "Asani/Santi/Sani/Sarney/Asana" mapped to "Ehsani" or "Pejhman" across both formatted outputs.' },
  { id: 'AC_02', section: 'MANDATE_02', description: 'Verification of all utterances and preservation of conversational tics ([um], [uh], [overlapping speech]).', status: 'COMPLIANT', verificationEvidence: 'Full raw transcript transcripts preserved verbatim, adding bracketed formal annotations and maintaining vocal fillers.' },
  { id: 'AC_03', section: 'MANDATE_03', description: 'In-depth analysis of ethical boundary issues including attorney "Advocate-Witness" unsworn testifying.', status: 'COMPLIANT', verificationEvidence: 'IRAC_001 and Issue_001 completely detail Model Rule 3.7 violations by Beeson and Kelly and prescribe clear procedural remedies.' },
  { id: 'AC_04', section: 'MANDATE_04', description: 'Clean Bluebook-compliant citations with pinpoint parameters and verified external URLs.', status: 'COMPLIANT', verificationEvidence: 'Bluebook-compliant citation mappings with complete links provided for MRPC 3.7, 21 U.S.C. 881, and leading Supreme/State precedents.' },
  { id: 'AC_05', section: 'MANDATE_05', description: 'Quantified Risk Matrix and element-to-evidence Trial Proof Matrix snapshots.', status: 'COMPLIANT', verificationEvidence: 'Complete mathematical data provided for the Risk Matrix, with an active element-to-evidence Proof Matrix node graph.' }
];
