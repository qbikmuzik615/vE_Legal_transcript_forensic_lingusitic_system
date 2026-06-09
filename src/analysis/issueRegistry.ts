import { IssueFlag } from '../types';

export const MASTER_ISSUE_REGISTRY: IssueFlag[] = [
  {
    id: 'ISS_001',
    category: 'ETHICAL',
    severity: 'CRITICAL',
    shortDesc: 'Wife’s counsel Jair Beeson engages in unsworn advocate testimony to defend personal character from oral argument podium.',
    timestamp: '03:40:56 (Transcript 2)',
    excerpt: 'Jair Beeson: "I\'m not on probation with the board. I\'ve never been arrested... I served this country with the top secret SCI security clearance... I\'m accused of that... some people may not care about their honor, but I do."',
    details: 'During preliminary oral argument, Attorney Beeson defends his and Kelly\'s personal background and security clearances, inserting unsworn, un-cross-examined facts about his own arrest and professional disciplinary record into the record. This violates Model Rule 3.7 (Advocate-Witness) and introduces highly prejudicial statements into the proceedings.',
    applicableLaw: 'Rule 3.7 of the ABA Model Rules of Professional Conduct; State v. Jackson, 521 S.W.3d 311 (Tenn. 2017).',
    citationUrl: 'https://www.americanbar.org/groups/professional_responsibility/publications/model_rules_of_professional_conduct/rule_3_7_advocate_witness/',
    consequences: [
      'Creates structural error on the trial record where the attorney functions as a witness.',
      'Potential disqualification of Wife’s entire legal team if their personal conduct becomes a material, disputed issue of fact.',
      'Exposes the resulting order to intense appeal review under an abuse of discretion standard due to reliance on unsworn assertions.'
    ],
    recommendations: [
      'Husband’s attorney should move to strike all unsworn personal claims by Attorney Beeson from the record.',
      'Sponsor a Motion in Limine prohibiting counsel from presenting of their own background or character as evidence during subsequent hearings.',
      'Construct a contemporaneous objection on the record on any future occurrences of counsel testifying.'
    ],
    iracRef: 'IRAC_001'
  },
  {
    id: 'ISS_002',
    category: 'ETHICAL',
    severity: 'CRITICAL',
    shortDesc: 'Wife’s co-counsel Kevin Kelly engages in unsworn, self-expert cross-examination regarding substance recovery.',
    timestamp: '03:64:14 (Transcript 1)',
    excerpt: 'Kevin Kelly: "Mr. Ehsani, unfortunately you\'re speaking to somebody who\'s very familiar with recovery. Every meeting is an actual group. So what group are you doing your recovery with?"',
    details: 'Co-counsel Kevin Kelly improperly asserts his own unsworn personal expertise with substance abuse recovery on the record during cross-examination as a tool to impeach the declarant PJ Ehsani, attempting to act as an unsworn expert witness under FRE 702.',
    applicableLaw: 'Model Rule 3.7 (Advocate-Witness Rule) and FRE 701/702 (Opinion Testimony by Lay and Expert Witnesses).',
    consequences: [
      'Kelly bootstrap his own personal credibility into the cross-examination, creating unfair prejudice under FRE 403.',
      'Violates the rule that counsel’s arguments or questions do not constitute evidence.',
      'Weakens the record and invites the appellate court to find an abuse of discretion if the judge relied on Kelly’s claims.'
    ],
    recommendations: [
      'Object immediately: "Objection, counsel is testifying and assumes expert qualifications not in evidence under FRE 702."',
      'Ask the judge for a curative instruction directing that Kelly\'s statements are argument only and must be disregarded as evidence.',
      'File a motion to strike Kelly\'s testimony-by-insinuation from the transcript.'
    ],
    iracRef: 'IRAC_001'
  },
  {
    id: 'ISS_003',
    category: 'EVIDENTIARY',
    severity: 'CRITICAL',
    shortDesc: 'Husband PJ Ehsani tries to introduce a 20-page affidavit containing speculative third-party claims and double hearsay.',
    timestamp: '03:17:82 (Transcript 2)',
    excerpt: 'Pejhman Ehsani (Affidavit Par. 52): "What I know and believe to be true, however... is that Miss Lopez was coached and/or coerced or bribed into taking out her protection against me [by my wife\'s attorneys]."',
    details: 'PJ Ehsani attempts in his affidavit to claim that his wife\'s attorneys bribed or coerced Andrea Lopez to obtain an Order of Protection. His transcript, however, contains a statement from Andrea Lopez denying she ever spoke to Eugenia\'s attorneys. This represents multiple layers of speculative hearsay lacking any personal knowledge foundation, in direct violation of FRCP 56/TRCP 56.06.',
    applicableLaw: 'Federal Rules of Evidence 801, 802, and 602 (Personal Knowledge Requirement); Tenn. R. Civ. P. 56.06.',
    citationUrl: 'https://www.law.cornell.edu/rules/fre/rule_801',
    consequences: [
      'The entire affidavit was rendered untrustworthy, leading the judge to strike it in its entirety.',
      'Harms PJ Ehsani\'s overall personal credibility with Judge Robinson, making all of his factual assertions suspect.',
      'Creates exposure under Rule 11/Rule 3.1 for filing frivolous, bad-faith allegations without evidentiary support.'
    ],
    recommendations: [
      'Husband\'s counsel must advise PJ Ehsani that affidavits must be limited strictly to first-hand, personal observations.',
      'Surgical withdrawal of the speculative conspiracy allegations to preserve PJ\'s support claims.',
      'Formally subpoena Andrea Lopez to testify live in court under oath if her statements are truly material, providing opportunity for cross-examination.'
    ],
    iracRef: 'IRAC_003'
  },
  {
    id: 'ISS_004',
    category: 'PROCEDURAL',
    severity: 'CRITICAL',
    shortDesc: 'Husband PJ Ehsani willfully defaults on court orders to undergo 10-panel hair follicle drug testing.',
    timestamp: 'Throughout (Transcript 1 & 2)',
    excerpt: 'Judge Robinson: "Until he obeys my order, I\'m not granting him any parenting time... the financial difficulties for me have been... I understand, but some of this is of your own making."',
    details: 'The court had repeatedly ordered PJ Ehsani to undergo a hair-follicle drug test. He attempted to substitute urine screens, and defended his failure by alleging a snowstorm lost the sample, machine failures at the lab, and financial inability. The court treated these excuses as evasive non-compliance.',
    applicableLaw: 'Model Rule of Civil Procedure 37 (Tenn. R. Civ. P. 37.02); Tenn. Code Ann. § 36-6-301.',
    consequences: [
      'Complete preclusion of PJ Ehsani\'s parenting time/visitation draws (over 500 days of no contact).',
      'The court refuses to award temporary spousal draws or support payments, linking financial draws to compliance with testing.',
      'Ehsani is placed in a highly defensive posture, allowing the judge to draw broad adverse inferences regarding his drug use.'
    ],
    recommendations: [
      'PJ Ehsani must immediately submit to the hair-follicle test at a certified lab with proper chain-of-custody tracking.',
      'His attorney must coordinate the payment directly through available marital assets or mother\'s loan, establishing compliance as top priority.',
      'Formally file a notice of compliance with certified lab results to reopen standard visitation.'
    ],
    iracRef: 'IRAC_002'
  },
  {
    id: 'ISS_005',
    category: 'PROCEDURAL',
    severity: 'MODERATE',
    shortDesc: 'Severe speaker diarization and transcription errors in raw ASR transcript regarding attorney names, roles, and words.',
    timestamp: 'Formatting Phase',
    excerpt: 'ASR raw text: "Mr. Teets", "Mr. Asani", "unputing", "each of you solemnly swear for car and testimony of God this word is the truth..."',
    details: 'The raw ASR transcript is riddled with phonetic distortions of names and roles, and contains garbled transcriptions of the standard witness oath. "Ehsani" is transcribed as "Asani", "Santi", "Sonny", "Sarney", "Sani". Attorneys Kevin Keats and Jair Beeson are mislabeled as "Mr. Teets" and "Mr. Beaston" or "Mr. Keller". The witness oath is garbled into a series of nonsensical statements ("swear for car... truth be violence").',
    applicableLaw: 'Federal Rules of Appellate Procedure Rule 10 (Correction of the Record on Appeal); standard judicial verification canons.',
    consequences: [
      'Renders the raw transcript inadmissible for appeal or review.',
      'Anomalous speaker overlapping makes legal arguments and witness answers confusing or incomprehensible.',
      'Violates general trial court standards for record completeness.'
    ],
    recommendations: [
      'Apply the Stage 1 correction schema to completely sanitize and standardize the corpus.',
      'Replace all mutated name strings with the correct spelling (Ehsani, PJ, Pejhman, Beeson, Kelly, Keats, Davenport).',
      'Restore the formal, traditional text of the witness oath based on Tennessee statutory models.'
    ]
  },
  {
    id: 'ISS_006',
    category: 'FACTUAL',
    severity: 'MODERATE',
    shortDesc: 'Unverified, conflicting factual assertions regarding the mortgage defaults and payment plans on Sleepy Hollow and Allen Road.',
    timestamp: '08:89:00 (Transcript 2)',
    excerpt: 'Mr. Beeson: "there\'s no properties in foreclosure. None. Those two properties. And all that stuff Mr. Teets, I gave it all to him this morning... Mississaune has caught that up and went on a payment plan for the next three months..."',
    details: 'Husband\'s counsel (Mr. Keats) files an emergency motion alleging the properties are in active foreclosure due to the Wife\'s non-payment. Opposing attorney Beeson counters that Eugenia Ehsani has paid of the Sleepy Hollow mortgage in full, and has established a structured payment plan ($2,500/month for 3 months) on the Allen Road duplex. No bank records, receipts, or written agreements are entered as evidence; the court entirely relies on counsel\'s unsworn oral representations.',
    applicableLaw: 'EVIDENTIARY SUBSTANTIVE PROOF MATRICES; FRE 1002 (Best Evidence Rule).',
    consequences: [
      'The court takes the motion under advisement based on unverified representations, delaying crucial support rulings.',
      'Marital assets are left in a state of risk if Beeson\'s claims are inaccurate or if the bank defaults.',
      'No formal, authentic, bind-able discovery has been provided to verify the status of the debt of the marital estate.'
    ],
    recommendations: [
      'Order both parties\' counsel to run an immediate direct audit with the lenders and submit certified financial declarations.',
      'Produce the bank payment confirmation numbers and payment plan agreements in writing.',
      'Prepare a formal, verified ledger mapping the precise mortgage balances and arrears.'
    ]
  }
];
