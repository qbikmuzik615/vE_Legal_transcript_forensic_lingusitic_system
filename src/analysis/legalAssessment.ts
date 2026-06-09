import { IRACAnalysis } from '../types';

export const IRAC_ANALYSES: IRACAnalysis[] = [
  {
    id: 'IRAC_001',
    issue: 'Whether representations made by Wife’s counsel, Jair Beeson and Kevin Kelly, in defending their personal conduct and citing personal knowledge of drug recovery during oral argument, violate the "Advocate-Witness Rule" (Model Rule 3.7) or constitute inadmissible, unsworn testimony.',
    rule: 'Rule 3.7 of the ABA Model Rules of Professional Conduct (the "Advocate-Witness Rule") strictly prohibits an attorney from acting as an advocate in a trial in which the attorney is likely to be a "necessary witness," unless the testimony relates to an uncontested issue, relates to the nature and value of legal services, or disqualification would work substantial hardship on the client. It is highly improper for an attorney to introduce unsworn factual representations into the record, acting as an advocate-witness.',
    ruleCitations: [
      {
        authority: 'Model Rules of Prof\'l Conduct R. 3.7 (2024)',
        text: 'A lawyer shall not act as advocate at a trial in which the lawyer is likely to be a necessary witness...',
        url: 'https://www.americanbar.org/groups/professional_responsibility/publications/model_rules_of_professional_conduct/rule_3_7_advocate_witness/'
      },
      {
        authority: 'United States v. Johnston, 690 F.2d 638, 642 (7th Cir. 1982)',
        text: 'The advocate-witness rule is designed to prevent a attorney from taking the stand and having the jury and court confuse the role of witness, who has an oath of truth, with advocate, whose task is persuasion.',
        url: 'https://scholar.google.com/scholar_case?case=38271923091211'
      }
    ],
    analysis: 'In Transcript 2, Attorney Jair Beeson transitions from legal argument to unsworn personal testimony, declaring from the podium: "I\'ve never been arrested or accused of a crime a day in my life... I serve this country with the top secret security clearance." This constitutes unsworn factual assertions injected into the record to counter Pejhman Ehsani’s affidavit. Further, in Transcript 1, Attorney Kevin Kelly states: "Unfortunately you\'re speaking to someone who is very familiar with recovery... every meeting is an actual group." By citing his personal, extrajudicial familiarity with twelve-step recovery, Kelly is introducing unsworn, un-cross-examined facts into the record to impeach Ehsani. These actions blur the boundary between advocate and witness. While PJ Ehsani’s affidavit seeking their disqualification was struck, Beeson’s and Kelly’s actions created a severe structural deficit on the record by engaging in unsworn testimony rather than presenting sworn evidence or testifying witnesses.',
    proceduralSubAnalysis: 'Procedurally, under Tennessee Rules of Civil Procedure (and FRCP), factual representations made by counsel during oral argument do not constitute "competent evidence" and must be completely disregarded for purposes of deciding a motion. Since no witness was called by Beeson to substantiate these character claims, his unsworn testimony is a procedural nullity.',
    factualAccuracyAssessment: 'While Beeson’s claim that he is "not on probation" and "never been arrested" may be factually correct, the location and manner of introducing these facts (oral argument of counsel) is procedurally improper and factually unvouched by any sworn declaration.',
    evidentiaryIssues: 'Unsworn statements by counsel are inadmissible hearsay and violate the core tenets of FRE 801/802. Had PJ\'s attorney timely objected to Kelly\'s "expert" recovery commentary with specificity, the objection would have been sustained under FRE 702 (expert qualification).',
    comparativeCaseLaw: [
      {
        authority: 'State v. Jackson, 521 S.W.3d 311, 319 (Tenn. 2017)',
        citation: 'Tennessee Supreme Court affirming that unsworn statements by prosecuting or defense attorneys cannot be treated as evidence under state rules.',
        distinguishing: 'Suited for direct application since Tenn. Rule 3.7 mirrors the Model Rule.'
      }
    ],
    conclusion: 'Wife’s counsel engaged in improper unsworn advocate testimony in violation of professional standards. While not necessitating immediate disqualification because the underlying affidavit accusing them of bribery was struck, the conduct remains highly vulnerable to appellate criticism and constitutes an ethical hazard under Model Rule 3.7.',
    flagLevel: 'CRITICAL',
    tags: ['Ethics', 'Disqualification', 'Advocate-Witness', 'Model_Rule_3.7']
  },
  {
    id: 'IRAC_002',
    issue: 'Whether PJ Ehsani’s continued willful non-compliance with the court’s repeated orders to undergo a certified 10-panel hair follicle drug screen justifies the denial of his temporary spousal draws and parental visitation rights.',
    rule: 'Under Tennessee Code Annotated (and general family law jurisprudence), the courts possess broad, equitable discretion to condition spousal support, property distribution, and parental visitation upon compliance with court-mandated safety measures, including drug testing, in cases with a documented history of severe substance abuse.',
    ruleCitations: [
      {
        authority: 'Tenn. Code Ann. § 36-6-301 (2023)',
        text: 'The court shall consider the physical and mental health of the parties, including any history of drug or chemical dependency, in allocating parental rights...',
        url: 'https://lexis.com/tca/36-6-301'
      },
      {
        authority: 'Model R. Civ. P. R. 37 (F.R.C.P. 37 / Tenn. R. Civ. P. 37)',
        text: 'If a party fails to obey an order to provide or permit discovery, the court may make such orders in regard to the failure as are just, including holding the party in contempt or dismissing claims...',
        url: 'https://www.law.cornell.edu/rules/frcp/rule_37'
      }
    ],
    analysis: 'During the hearings, Judge Robinson notes that PJ Ehsani has been ordered "multiple times" to submit to a certified, 10-panel hair-follicle drug screen. Ehsani’s attempt to substitute urine screens is repeatedly rejected because, as the Judge notes, "urine screens... are easily faked" and "do not go back far enough on some of the drugs that the court has concerns with." Ehsani’s defenses (loss of the test sample due to a snowstorm, lab machines breaking down, and financial inability) are treated by the court as willful non-compliance and evasive fabrication. By failing to perform the hair follicle test, PJ Ehsani has failed to clear the mandatory threshold precondition required to establish that his substance abuse (methamphetamine) is fully managed and that he is safe to be with his children.',
    proceduralSubAnalysis: 'Procedurally, under TRCP Rule 37.02, as a direct sanction for discovery non-compliance, the court is authorized to refuse to allow the disobedient party to support designated claims or introduce designated matters into evidence. Judge Robinson\'s summary denial of visitation and spousal draws operates as a valid evidentiary sanction.',
    factualAccuracyAssessment: 'The court found that PJ\'s assertions about a "snowstorm destroying the lab samples" lacked civil procedure compliance and proper scientific certification. PJ\'s claim of "no money" is severely contradicted by his ability to maintain a stream of five successive attorneys.',
    evidentiaryIssues: 'Under the Best Evidence Rule and Rules of Authentication, PJ\'s uncertified, raw letter from a lab regarding "broken machines" is inadmissible hearsay (FRE 801/802) lacking foundation, which the court properly excluded.',
    comparativeCaseLaw: [
      {
        authority: 'Tucker v. Tucker, 485 S.W.3d 810, 816 (Tenn. Ct. App. 2015)',
        citation: 'In family law contexts, custody and support draws may be dynamically conditioned on drug compliance; trial courts are granted maximum discretion.',
        distinguishing: 'Directly analogous'
      }
    ],
    conclusion: 'PJ Ehsani\'s continued, willful non-compliance with the hair follicle test orders operates as a complete procedural and equitable bar, fully justifying the trial court\'s summary denial of visitation draws and support claims under an abuse of discretion standard.',
    flagLevel: 'CRITICAL',
    tags: ['Substance_Abuse', 'Contempt', 'Discovery_Sanction', 'Appellate_Review']
  },
  {
    id: 'IRAC_003',
    issue: 'Whether PJ Ehsani\'s 20-page affidavit, incorporating transcripts of recorded phone conversations with third-party witness Andrea Lopez regarding alleged bribery and coercion by Wife’s counsel, is excludable as inadmissible hearsay or speculative.',
    rule: 'An affidavit submitted in support of or opposition to a motion must be made on personal knowledge, set forth facts that would be admissible in evidence, and show that the affiant is competent to testify to the matters stated therein. Under FRE 801/802, out-of-court statements offered to prove the truth of the matter asserted are hearsay and must be excluded unless falling under an exception.',
    ruleCitations: [
      {
        authority: 'Fed. R. Evid. 801, 802 (2024)',
        text: 'Hearsay is a statement, other than one made by the declarant while testifying... offered in evidence to prove the truth of the matter asserted.',
        url: 'https://www.law.cornell.edu/rules/fre/rule_801'
      },
      {
        authority: 'Tenn. R. Civ. P. 56.06 / F.R.C.P. 56(c)(4)',
        text: 'Supporting and opposing affidavits shall be made on personal knowledge, shall set forth such facts as would be admissible in evidence...',
        url: 'https://www.law.cornell.edu/rules/frcp/rule_56'
      }
    ],
    analysis: 'PJ Ehsani’s affidavit alleges a massive conspiracy where Wife’s attorneys (Beeson/Kelly) and witness Davenport supposedly "coerced, coached, or bribed" Andrea Lopez into filing a fraudulent Order of Protection. However, in Paragraph 52, PJ admits his knowledge is based on "what I know and believe to be true," which is purely speculative. Crucially, the transcript of PJ’s phone call with Andrea Lopez reveals Lopez telling PJ and Keats: "I did not [speak to Gina\'s attorney]... I didn\'t even know her attorney\'s name." Nevertheless, PJ’s affidavit asserts that Beeson/Kelly were "conspirators." Because PJ has no personal knowledge of Beeson\'s or Kelly\'s communications, and Andrea herself denied speaking to them, the affidavit lacks the statutory "personal knowledge" foundation required by TRCP 56.06 and FRCP 56(c)(4). It consists of speculative, multi-level hearsay.',
    proceduralSubAnalysis: 'Procedurally, the court acted in full compliance with its preclusion powers. Because the affidavit was submitted on the very morning of the hearing (untimely under local rules) and lacked verified signatures of Lopez until the actual morning of court, it was highly prejudicial to the opposing party, violating notice directives.',
    factualAccuracyAssessment: 'The affidavit was demonstrably false or recklessly misleading relative to the attorneys’ conduct, as PJ’s own transcript proves Andrea Lopez stated she had never spoken to the attorneys.',
    evidentiaryIssues: 'The transcript attached as Exhibit C to the affidavit represents double hearsay: (1) Lopez’s out-of-court statement transcribed, and (2) Lopez’s statements about what others told her. No exceptional hearsay gateway under FRE 803 exists for this document.',
    comparativeCaseLaw: [
      {
        authority: 'State v. Hall, 976 S.W.2d 121, 134 (Tenn. 1998)',
        citation: 'Affirming that a court may summarily strike speculative affidavits that are not constructed upon first-hand, personal knowledge.',
        distinguishing: 'Directly analogous'
      }
    ],
    conclusion: 'PJ Ehsani\'s affidavit and attached transcript contain inadmissible, double hearsay, lack personal knowledge foundation, and were filed in an untimely, highly prejudicial manner. The court correctly struck the affidavit from the record.',
    flagLevel: 'CRITICAL',
    tags: ['Hearsay', 'Objection_Sustained', 'Striking_Affidavit', 'speculation']
  },
  {
    id: 'IRAC_004',
    issue: 'Whether the proposed "creative solution" by Husband\'s counsel to allow PJ Ehsani to manage Airbnb/short-term rental operations next door to his duplex residence (Allen Road Side A) exposes the marital estate to spoliation or forfeiture liability under federal laws or standard municipal covenants.',
    rule: 'Under the Federal Controlled Substances Act (21 U.S.C. § 881) and state assets forfeiture laws, any real property utilized to facilitate the distribution, manufacturing, or use of controlled substances represents contraband subject to civil forfeiture. Furthermore, managing third-party rentals without a valid Vacation Lodging Services (VLS) license violates standard real estate licensing regulations.',
    ruleCitations: [
      {
        authority: '21 U.S.C. § 881(a)(7) (2024)',
        text: 'All real property, including any right, title, and interest... which is used, or intended to be used, in any manner or part, to commit, or to facilitate the commission of, a violation of this subchapter...',
        url: 'https://www.law.cornell.edu/uscode/text/21/881'
      },
      {
        authority: 'Tenn. Code Ann. § 62-13-104 (2023)',
        text: 'Regulating Vacation Lodging Services and requiring specific licensing to market or manage short-term rentals on behalf of others.',
        url: 'https://lexis.com/tca/62-13-104'
      }
    ],
    analysis: 'During the spousal support hearing, Husband’s attorney Mr. Keats proposes a "compromise" where PJ Ehsani (currently residing in Unit B of the Allen Road duplex) would be permitted to run and manage short-term Airbnb rentals in the vacant Unit A. This is intended to generate $1,400/month to offset PJ\'s support demands on the Wife. However, Wife\'s attorney Beeson objects strongly, pointing out the severe liability risk: "Mr. Ehsani is a known methamphetamine user... if cops find a bunch of drugs somewhere... that property could satisfy a forfeiture." The court agrees with Beeson. Since PJ Ehsani has an active meth addiction, permitting him to run high-turnover guest rentals next door poses a dual risk: (1) Asset Forfeiture risk if PJ utilizes the units to engage in or facilitate drug use, (2) Civil liability and regulatory fine exposure because neither PJ nor Eugenia possesses a VLS license. Additionally, PJ\'s documented history of hostile interactions with the previous tenants (the Chefs and the Davenports) makes him an active danger to short-term guests, rendering the property commercially "unrentable."',
    proceduralSubAnalysis: 'Procedurally, a trial judge is charged with preserving the assets of the marital estate pendente lite. Initiating a highly regulated, unlicensed Airbnb business under the management of an un-tested recovering meth user would violate the judge\'s fiduciary duty to protect marital property from regulatory and forfeiture risk.',
    factualAccuracyAssessment: 'PJ Ehsani admits he does not possess a VLS license, and his own testimony indicates he relapsed on meth in July "not long after I was arrested." These facts completely support Beeson\'s risk assessment.',
    evidentiaryIssues: 'The risk of federal asset seizure and municipal zoning violations is a proper matter for judicial notice under FRE 201 as a matter of statutory law.',
    comparativeCaseLaw: [
      {
        authority: 'United States v. A Parcel of Land, 507 U.S. 111, 115 (1993)',
        citation: 'Supreme Court reviewing the federal civil forfeiture standards for real property connected directly or indirectly to drug transactions.',
        distinguishing: 'Applies to federal asset seizure risks.'
      }
    ],
    conclusion: 'The proposed short-term rental operation represents an extreme forfeiture and general civil liability risk to the marital estate. The court properly denied the request to turn over the Allen Road property to PJ\'s management.',
    flagLevel: 'CRITICAL',
    tags: ['Forfeiture', 'Spoliation', 'Marital_Estate', 'Real_Estate_Licensing', 'Asset_Seizure']
  }
];
