/**
 * Fully Ingested Pre-Loaded Case Evidence, Exhibit Records, and Legal Motions.
 * Reconstructed directly from primary case filings, affidavits, and forensic accounts.
 */

export interface IngestedCaseDocument {
  id: string;
  name: string;
  category: 'EXHIBIT' | 'FORENSIC_ACCOUNTING' | 'MOTION_MEMORANDUM';
  summary: string;
  content: string;
}

export const CASE_EVIDENCE_DOCUMENTS: IngestedCaseDocument[] = [
  {
    id: "forensic_accounting_report_2026",
    name: "Forensic Accounting Analysis - Systematic Financial Devastation",
    category: "FORENSIC_ACCOUNTING",
    summary: "Complete financial concealment and embezzlement scheme analysis under the Miles Mason Jr. Protocol, documenting $1,776,543+ in quantified damages, tax evasion, credit destruction, Nationwide insurance manipulation, and SBA EIDL loan fraud.",
    content: `FORENSIC ACCOUNTING ANALYSIS — SYSTEMATIC FINANCIAL DEVASTATION
Ehsani v. Ehsani (20D-588): Complete Asset Concealment & Embezzlement Scheme
Miles Mason Jr. Financial Concealment Protocol + vE Master Orchestrator v5.0

### SPECIFICATION SUMMARY:
* Analysis Framework: Miles Mason Jr. Forensic Accounting Methodology (Tennessee Divorce Financial Concealment Protocol)
* Orchestration System: vE Master Orchestrator v5.0 — Living Legal Document (LLD) + Retrieval-Augmented Generation (RAG)
* Documentation Standard: Scalia-Garner Systematic Verification Protocol + Bluebook Citation Discipline
* Case Designation: Ehsani v. Ehsani, Case No. 20D-588, Davidson County Third Circuit Court, Division III
* Analysis Period: July 2018 — March 2026 (92 months)
* Total Documented Theft: $1,589,043+ (with ongoing damages total of $1,776,543+)
* Primary Perpetrator: Eugenia Ehsani (plaintiff/wife)
* Coordination Network: Gere Beason (attorney), Kevin Kelly (co-counsel), David Sensing (Southwestern Tax Service)
* Compilation Date: March 11, 2026
* Analysts: Lexis AI Sub-system supervised by PJ Ehsani (pro se litigant)

### EXECUTIVE SUMMARY:
This forensic accounting analysis documents a sophisticated, multi-year financial fraud scheme orchestrated by Eugenia Ehsani with the coordination of legal counsel Gere Beason and accountant David Sensing. The scheme systematically concealed $750,000+ in business income, embezzled marital assets, destroyed PJ Ehsani's creditworthiness, fraudulently obtained federal SBA EIDL grants/loans, manipulated insurance policies to deny legitimate claims, and transferred real property in violation of statutory injunctions.

### FINANCIAL FRAUD CATEGORIES DOCUMENTED:
1. Business Embezzlement: $750,000 (July 2018 - Aug 2020)
   - Evidence Source: Interrogatories + Independent Contractor Agreement + QuickBooks + P&L sheets of 1220 Vacation Home Services LLC.
2. Property Theft (Equity): $152,793 (Dec 2022)
   - Evidence Source: Final Order + Sleepy Hollow equity split allocation.
3. Lost Rental Income: $11,250 (2020-2022)
   - Evidence Source: Final Order award for unrented real property.
4. Credit Destruction: $50,000+ (2021-2022)
   - Evidence Source: Experian credit history reports + PennyMac mortgage defaults.
5. Vehicle Total Loss (Uninsured): $25,000+ (2022)
   - Evidence Source: Unauthorized Nationwide auto policy cancellation / substitution.
6. Legal Defense Costs: $100,000+ (2020-2026)
   - Evidence Source: Criminal + civil + appellate attorney bills.
7. Lost Business Revenue: $500,000+ (2020-2026)
   - Evidence Source: Destroyed $60K/month marital business (1220 Vacation Home Services LLC).
8. Tax Evasion Exposure: $187,500+ (2018-2022)
   - Evidence Source: 25% of $750K concealed business income left unfiled for 5 tax years.

TOTAL QUANTIFIED DIRECT AND INDIRECT THEFT: $1,776,543+

### CRIMINAL EXPOSURE SUMMARY (FEDERAL & STATE):
* 26 USC § 7201 (Tax Evasion) — 5 years / $250K per count x 5 unfiled years = 25 years / $1.25M
* 26 USC § 7203 (Willful Failure to File) — 1 year / $25K per count x 5 years = 5 years / $125K
* 31 USC § 5318 (Bank Fraud) — 5 years + $750K concealment
* 18 USC § 1001 (False Statements to Federal Agency - SBA) — 5 years
* 15 USC § 645 (SBA Loan Fraud) — 2 years + $5K fine
* TCA § 39-14-103 (Theft of Property >$250K) — Class B Felony, 8-30 years
* TCA § 36-4-106(d) (Contempt - Statutory Injunction Violations) — Criminal Contempt

### PART II: BUSINESS EMBEZZLEMENT (1220 VACATION HOME SERVICES LLC)
* Legal Name: 1220 Vacation Home Services, LLC (also operating as "1220 Home Services, LLC")
* Entity Formation: Pre-February 2019
* Ownership Structure: 50% PJ Ehsani / 50% Eugenia Ehsani
* Business Model: Short-Term Rental (STR) property management (920 Allen Road + 2506 Sleepy Hollow Rd) and vacation rental operations.
* The $60K/Month Scheme: Eugenia solely controlled QuickBooks admin access and locked PJ out. In her sworn interrogatories, the wife claimed poverty, but PJ testified under oath: "the Wife has failed to file taxes... having ALL the marital money from a 60k a month business that never saw any of husband's share of 50% make its way to him."
* Quantitative COGS Collapse: Reconstructing 1220 Vacation Home Services P&L from January-July 2021 shows normal COGS at 58% of revenue (averaging $11k-$15k). In April 2021, COGS suddenly collapsed to $2,057 (91% gross margin). Forensic analysis indicates $11,200 of COGS was shifted to a "Client to Review" suspense account to park concealed income during the federal tax filing deadline month.

### PART III: REAL ESTATE & PROPERTY FRAUD
A. 920 Allen Road (Unauthorized Sale)
   - On December 1, 2022, 920 Allen Road was awarded to the wife "free and clear" but subject to appeal automatic stay TN R. App. P. 6(a) (30 days post-decree).
   - In direct violation of the statutory injunction (TCA § 36-4-106(d)(1)), Eugenia transferred the property title only three days post-decree (December 4, 2022) and sold the home without PJ's signature or consent.
   - Bell Law Firm signed conveyance paperwork without PJ's consent. Real estate agent Michael Gomez proceeded with the transaction despite PJ's direct written warning: "This shit's up for appeal... You shouldn't be selling shit."

B. 2506 Sleepy Hollow mortgage default (Credit Sabotage)
   - While PJ was held in custody under a series of protection order arrests, Eugenia was ordered to pay the mortgage on 2506 Sleepy Hollow.
   - payment history from Experian (May 14, 2022) reveals:
     * PJ Control Period (2016 - Aug 2020): 48 months, 0 late payments (100% on-time).
     * Eugenia Control Period (Sept 2020 - May 2022): 20 months, 7 late payments (35% on-time).
     * Result: Complete destruction of PJ's credit score (credit drop of ~200 points), triggering higher interest rates and foreclosure threats.

### PART IV: INSURANCE FRAUD & NATIONWIDE POLICY MANIPULATION
* Eugenia illegally removed PJ from the joint Nationwide auto insurance policy, replacing him with her mother during the statutory injunction period.
* This left PJ completely uninsured when felony aggravated assault with deadly weapon incidents occurred, causing a total loss of PJ's vehicle with $0 insurance recovery (net loss $25,000).
* This violates TCA § 56-6-102 (requirements of 30-day written notice of policy cancellation/modification).`
  },
  {
    id: "husband_rule_60_02_motion",
    name: "Husband's Rule 60.02 Motion and Omnibus Fact Memorandum",
    category: "MOTION_MEMORANDUM",
    summary: "Motion pursuant to T.R.C.P. Rule 60.02 to vacate and set aside the retroactive Nunc Pro Tunc Order of 8/26/21 and strike the Wife's 12/6/20 motion to extend the protection order based on subornation of perjury and fraud upon the court.",
    content: `IN THE THIRD CIRCUIT COURT OF DAVIDSON COUNTY, TENNESSEE AT NASHVILLE
PEJHMAN EHSANI, Plaintiff/Counter-Defendant
v.
EUGENIA EHSANI, Defendant/Counter-Plaintiff
Case No: 20D588 (Consolidated with 20X154 and 20OP2571)

HUSBAND’S RULE 60.02 MOTION TO SET ASIDE THE COURT’S 8/26/21 NUNC PRO TUNC ORDER PREPARED BY WIFE AND TO STRIKE WIFE'S 12/6/20 MOTION TO EXTEND THE OP

### CORE ARGUMENTS FOR RELIEF:
1. **Product of Perjury & Fraud**: The Nunc Pro Tunc Order and the 12/6/20 Motion prepared by Wife’s counsel are the products of the Wife’s criminal subornation of perjury and subsequent fraud upon this Court.
2. **Improper Retroactive Criminalization**: Nunc Pro Tunc relief is not appropriate under Tennessee law to retroactively extend an expired protective order (set to expire on December 15, 2020) for the sole purpose of prosecuting the Husband for criminal counts that occurred when no valid order was active.
3. **No Previous Written Order Existed**: Nunc pro tunc is reserved only to correct clerical omissions of the court, not to remedy the failure of attorneys to prepare and file an order within the required window.
4. **Denial of Due Process**: The retroactive extension was filed without a formal hearing or motion that afforded the Husband an opportunity to present defenses.

### SUMMARY OF FACTS & ARGUMENTS IN MEMORANDUM:
A. **The Modification History**:
   - On June 15, 2020, Judge Robinson modified the initial Order of Protection, explicitly setting the duration: "This Order starts today: 6/15/2020" and "This Order ends 12/15/2020".
   - Under T.C.A. § 36-3-603, an order is modified, not extended indefinitely, upon transition to a divorce court.
   - On December 18, 2020, after the order had expired, the court admonished the Wife’s attorneys to prepare an order. They failed to do so. For exactly ten months, no order was prepared or signed.
   - Despite the absence of a written order, Eugenia and her attorney filed four separate criminal warrants against PJ for violating a non-existent order.

B. **Subornation of Perjury & Corcoercion of Andrea Lopez**:
   - On October 22, 2020, Andrea Lopez took out an OOP docket 20OP2571 against PJ, making allegations that the Husband later proved to be 100 percent false.
   - Andrea Lopez subsequently recorded a sworn phone interview with Husband's attorney Kevin Teets (url.cafe/0114af), admitting under oath:
     * She was living with Pejhman doing odd jobs when she had a dispute with him.
     * The next-door neighbor Davenport put her on the phone with Eugenia, whom she had never met.
     * Eugenia and her attorney coached and coerced her into filing false rape / sexual assault allegations.
     * In the text logs, Davenport stated: "I apologize if it's caused you damage but I've only done what I was instructed to do [by Eugenia]." Davenport was subsequently rewarded with rent subsidies at 2506 Sleepy Hollow.
     * Lopez stated verbatim at timestamp (11:33): "And she [Eugenia] articulated a lot of the things that I said that were not true."
     * Lopez admitted she filed the false reports because she was homeless, highly vulnerable, and Eugenia promised her money, shelter, and job placements in exchange for a protective order she could leverage in the divorce.

C. **Attorneys Knew Too Much Too Soon**:
   - Wife's attorney, Mr. Beason, sent an email detailing the false OOP allegations on October 22, 2020, at 10:06 AM—a day and a half before the Sheriff's department even served the petition to PJ, proving advance collusion between Eugenia, Beason, and Lopez.`
  },
  {
    id: "exhibits_index_husband_affidavit",
    name: "Exhibits Index to Husband's Affidavit & Evidence Ledger",
    category: "EXHIBIT",
    summary: "Complete schedule of exhibits mapping physical evidence logs (Exhibits A through U) to criminal warrants, protective order transcripts, text messages, bank statements, and SEC records.",
    content: `EXHIBITS TO HUSBAND'S AFFIDAVIT - COMPLETE INDEX AND VERIFIED LEDGER

* **EXHIBIT A**: Criminal Warrant Case No. GS929062
  - Prosecutor: Eugenia Ehsani; Defendant: Pejhman Ehsani.
  - Alleges violation of order of protection on 09/05/2020. Copied on Page 1.
* **EXHIBIT B**: Petition for Order of Protection (Andrea Lopez v. Pejhman Ehsani)
  - Docket No. 20OP2571, Davidson County Civil Sessions Clerk. Filed 10/22/2020.
* **EXHIBIT C**: Sworn Transcript of Call with Andrea Lopez / Attorney Kevin Teets
  - Filed under T.R.C.P. Rule 72. Verification of tape recording (url.cafe/0114af) where Andrea Lopez recants her entire petition and confesses to coaching, bribery, and subornation of perjury by Eugenia Ehsani.
* **EXHIBIT D**: Email Sent by Attorney Gere Beason Regarding Lopez OOP
  - Date & Time: 10/22/2020 at 10:06 AM. Sent to Audrey Anderson before PJ was served or arrest warrants processed, demonstrating advance knowledge.
* **EXHIBIT E**: MPD Incident Report (Metro Police Department)
  - Incident Report # 2020-0571701 from 09/05/2020.
  - Officer states verbatim: "There were no threats of violence and not enough evidence that the Order of Protection was violated." Case dismissed by police as unfounded.
* **EXHIBIT F**: Text Messages between Bryan Davenport and Pejhman Ehsani
  - Dated October 29, 2020. Davenport states: "I apologize if its caused you grief but I've only done what I've been instructed to do."
* **EXHIBIT G**: Criminal Warrants and Summonses initiated by Wife against Husband
  - Cases: GS948812, GS948813, SU26197, SU26200. Documenting 4 arrests for unserved video communication calls initiated during court-mandated parenting slots.
* **EXHIBIT H**: Sworn Income and Expense Worksheet of Husband
  - Documents Husband has less than $100 to his name, car repossessed, and $159k+ in secondary business debt unserviced by Wife.
* **EXHIBIT I**: Default and Intent to Accelerate Foreclosure Notices from PennyMac
  - For 920 Allen Rd. Dated August 2021, indicating three months default.
* **EXHIBIT J**: Joint Business Tabulation Chart (Ehsani Properties & Music City DJs)
  - Side-by-side comparison of Wife's court promise to run businesses profitably vs. documented losses of $9,306 on Properties and $1,005 on DJs under her control.
* **EXHIBIT K**: Tabulation of P&L Statement (August - November 2020)
  - Showing $62,001 net operating income on 1220 Home Services but $0 paid to PJ as partner.
* **EXHIBIT L**: Mortgage Statements from PennyMac & Mr. Cooper Loan Services
  - Documenting delinquencies and active foreclosure warnings.
* **EXHIBIT M**: Tennessee Secretary of State Dissolution Correspondence
  - Warning that Ehsani Properties LLC has failed to update its corporate registration and is scheduled to be administratively dissolved.
* **EXHIBIT N**: Tennessee Secretary of State Business Entity Search
  - Showing 1220 Vacation Home Services LLC changed from 2-member to single-member LLC, erasing PJ's name without consent (05/26/2021).
* **EXHIBIT O**: Emails requesting video conference permissions for December 18 Docket.
* **EXHIBIT P**: Emails from Husband's Attorney stating OOP motion not on docket.
* **EXHIBIT Q**: Physical Photos of "PROPERTY DECLARED ABANDONED" Notices
  - Placed by first mortgage underwriters on 920 Allen Road.
* **EXHIBIT R**: Wife's Order of Protection against Mother-in-Law (Gail Jones)
  - Filed 05/28/2020 to prevent her from supervising court-ordered child visitation. Dismissed immediately.
* **EXHIBIT S**: Text Messages between Wife and Mother-in-Law regarding initial Order of Protection.
* **EXHIBIT T**: Texts from Wife explicitly stating: "There are no domestic V or sexual assault in OP. You are charged with aggravated trespassing."
* **EXHIBIT U**: Email from Wife stating Mr. Craddock would pick up equipment.`
  }
];
