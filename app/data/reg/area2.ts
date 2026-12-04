import type { McqQuestion } from "~/exam/types";
import { choices, p } from "../build";

/**
 * REG Area II: Business Law (15-25% of the section). Written for this
 * project.
 */
const ch = "/reg/business-law";
const contracts = `${ch}/contracts`;
const ucc = `${ch}/sales-article-of-the-ucc`;
const dc = `${ch}/debtor-creditor-relationships`;
const gov = `${ch}/government-regulation-of-business`;
const structures = `${ch}/business-structures`;

export const regArea2: McqQuestion[] = [
  {
    id: "reg-apparent-authority-after-termination",
    blueprint: "II-A-1",
    skill: "Application",
    reference: `${ch}/agency`,
    stem: [
      p("For three years, Ivan worked as purchasing agent for Harbor Grill and regularly ordered food on credit from Coastal Foods in Harbor Grill's name. Harbor Grill fired Ivan on March 1 but did not tell Coastal Foods. On March 10, Ivan ordered $3,000 of seafood from Coastal Foods in Harbor Grill's name and resold it for himself."),
      p("Is Harbor Grill liable to Coastal Foods for the March 10 order?"),
    ],
    choices: choices(
      "Yes, because Ivan still had apparent authority as to a supplier that had dealt with him and received no notice of his termination.",
      "No, because Ivan's actual authority ended when Harbor Grill fired him on March 1.",
      "No, because Ivan acted for his own benefit rather than for Harbor Grill's benefit when he placed the order.",
      "Yes, because an agent's authority continues until the principal publishes notice of termination in a newspaper.",
    ),
    answer: "A",
    explanation:
      "Termination ends an agent's actual authority, but apparent authority continues as to third parties who dealt with the agent until they receive notice. Third parties who previously extended credit through the agent are entitled to actual notice; constructive notice, such as publication, suffices only for others. Because Coastal Foods had a course of dealing with Ivan and received no notice, Harbor Grill is bound. Ivan's personal motive does not matter to a third party that relied on apparent authority.",
  },
  {
    id: "reg-ratification-requirements",
    blueprint: "II-A-1",
    skill: "Remembering and Understanding",
    reference: `${ch}/agency`,
    stem: [
      p("An agent, acting without authority, signs a contract on behalf of a named principal. Which of the following statements about the principal's ratification of that contract is correct?"),
    ],
    choices: choices(
      "Ratification is effective only if it is express and in writing.",
      "The principal may ratify the parts of the contract that benefit it and reject the rest.",
      "Ratification takes effect only after the third party agrees to it.",
      "The principal must know the material facts of the transaction when it ratifies.",
    ),
    answer: "D",
    explanation:
      "Ratification requires that the principal, with knowledge of all material facts, affirm the entire transaction while having capacity, and that the third party has not withdrawn. It may be express or implied from conduct, such as accepting the benefits, and needs a writing only when the contract itself must be in writing. The principal cannot ratify part of a contract, and the third party's consent is not needed.",
  },
  {
    id: "reg-undisclosed-principal-liability",
    blueprint: "II-A-2",
    skill: "Remembering and Understanding",
    reference: `${ch}/agency`,
    stem: [
      p("Acting within her actual authority, an agent signs a contract to buy land in her own name. The seller does not know that the agent is buying for a principal. Which of the following statements about liability on the contract is correct?"),
    ],
    choices: choices(
      "The agent and the principal are both liable, and the seller may hold either liable after learning of the principal.",
      "Only the agent is liable, because the seller relied solely on the agent's credit and did not know the principal existed.",
      "Only the principal is liable, because the agent acted within her actual authority when she signed the contract.",
      "Neither is liable unless the principal ratifies the contract after the seller learns of it.",
    ),
    answer: "A",
    explanation:
      "An agent who contracts for an undisclosed principal is a party to the contract and is personally liable on it. Because the agent acted with actual authority, the undisclosed principal is also liable once the third party learns of it, and the third party may seek recovery from either. Ratification is not needed because the agent was authorized.",
  },
  {
    id: "reg-mailbox-rule-revocation",
    blueprint: "II-B-1",
    skill: "Application",
    reference: contracts,
    stem: [
      p("On May 1, Bell mailed Ruiz an offer to sell a parcel of land for $250,000. The offer did not specify how it could be accepted. Ruiz received the offer on May 4. On May 5, Bell mailed Ruiz a letter revoking the offer. On May 6, Ruiz mailed a properly addressed acceptance. Ruiz received the revocation on May 7, and Bell received the acceptance on May 9."),
      p("Which of the following statements is correct?"),
    ],
    choices: choices(
      "No contract was formed, because Bell sent the revocation before Ruiz sent the acceptance.",
      "A contract was formed on May 6, when Ruiz mailed the acceptance.",
      "No contract was formed, because Ruiz received the revocation before Bell received the acceptance.",
      "A contract was formed on May 9, when Bell received the acceptance.",
    ),
    answer: "B",
    explanation:
      "A revocation is effective when the offeree receives it, so Bell's revocation took effect on May 7. Under the mailbox rule, an acceptance sent by a reasonable means is effective when dispatched, so Ruiz's acceptance took effect on May 6, before the revocation. A contract was formed on May 6, and the later receipt dates do not change the result.",
  },
  {
    id: "reg-statute-of-frauds-one-year",
    blueprint: "II-B-1",
    skill: "Remembering and Understanding",
    reference: contracts,
    stem: [
      p("Which of the following oral agreements is unenforceable under the Statute of Frauds if the defendant denies making it?"),
    ],
    choices: choices(
      "An agreement to employ a store manager for 18 months, starting next week.",
      "An agreement to sell a used laptop for $450.",
      "An agreement to employ an assistant at will, with no fixed term.",
      "An agreement to paint the exterior of a house within six months for $8,000.",
    ),
    answer: "A",
    explanation:
      "The Statute of Frauds requires a writing for a contract that by its terms cannot be performed within one year of its making; an 18-month employment contract falls in that category. At-will employment and a six-month service contract can be performed within a year, and a sale of goods needs a writing under UCC §2-201 only if the price is $500 or more.",
  },
  {
    id: "reg-risk-of-loss-shipment-contract",
    blueprint: "II-B-2",
    skill: "Application",
    reference: ucc,
    stem: [
      p("Granite Supply, a merchant in Ohio, contracted to sell 200 tiles to Lopez Builders in Texas, \"F.O.B. Granite Supply's warehouse.\" Granite Supply delivered conforming tiles to a common carrier, made a reasonable contract for their transport and promptly notified Lopez Builders. The tiles were destroyed in a highway accident before reaching Texas."),
      p("As between Granite Supply and Lopez Builders, who bears the risk of loss?"),
    ],
    choices: choices(
      "Granite Supply, because Lopez Builders never received the tiles.",
      "Granite Supply, because a merchant seller keeps the risk of loss until the buyer actually receives the goods.",
      "Lopez Builders, because risk of loss passes to the buyer when the contract is signed.",
      "Lopez Builders, because risk passed when Granite Supply delivered conforming goods to the carrier.",
    ),
    answer: "D",
    explanation:
      "\"F.O.B. seller's place of shipment\" creates a shipment contract. Under UCC §2-509(1)(a), risk of loss passes to the buyer when the seller duly delivers conforming goods to the carrier. The rule that a merchant seller keeps the risk until the buyer receives the goods applies only when no carrier is involved, and risk does not pass when the contract is signed.",
  },
  {
    id: "reg-novation-discharge",
    blueprint: "II-B-2",
    skill: "Remembering and Understanding",
    reference: contracts,
    stem: [
      p("Which of the following discharges the original obligor from liability under a contract?"),
    ],
    choices: choices(
      "The obligor delegates its duties under the contract to a competent third party.",
      "The obligee assigns its rights under the contract to a third party.",
      "All parties agree to substitute a new obligor and release the original obligor.",
      "The obligor sells the business that was to perform the contract to a buyer that assumes the duties.",
    ),
    answer: "C",
    explanation:
      "A novation substitutes a new party for an original party with the agreement of all parties and releases the original obligor. A delegation, even when the delegatee assumes the duties, leaves the delegating obligor liable if the delegatee fails to perform. An assignment of the obligee's rights does not affect the obligor's duty to perform.",
  },
  {
    id: "reg-buyer-cover-damages",
    blueprint: "II-B-3",
    skill: "Application",
    reference: ucc,
    stem: [
      p("Pine Co. contracted to buy 1,000 office chairs from a manufacturer for $40,000. The manufacturer repudiated before delivery. Acting in good faith and without unreasonable delay, Pine bought substitute chairs from another supplier for $46,000 and incurred $1,200 of reasonable incidental costs. The market price of the chairs when Pine learned of the repudiation was $44,000. Pine saved no expenses because of the breach."),
      p("Under the UCC, what amount of damages may Pine recover from the manufacturer?"),
    ],
    choices: choices("$4,000", "$5,200", "$6,000", "$7,200"),
    answer: "D",
    explanation:
      "A buyer that covers may recover the cover price minus the contract price, plus incidental and consequential damages, minus expenses saved (UCC §2-712): ($46,000 - $40,000) + $1,200 = $7,200. The market price measure of §2-713 ($44,000 - $40,000 + $1,200 = $5,200) applies when the buyer does not cover.",
  },
  {
    id: "reg-co-surety-contribution",
    blueprint: "II-C",
    skill: "Application",
    reference: dc,
    stem: [
      p("Marsh, Nolan and Ortega each guaranteed a $60,000 bank loan to Delta Corp., with maximum liabilities of $60,000, $30,000 and $90,000, respectively. Delta defaulted with the full $60,000 unpaid, and the bank collected the entire amount from Marsh. None of the co-sureties was released."),
      p("What amount may Marsh recover from Ortega?"),
    ],
    choices: choices("$10,000", "$20,000", "$30,000", "$40,000"),
    answer: "C",
    explanation:
      "Co-sureties share a loss in proportion to their maximum liabilities. Total maximum liability is $180,000, so Ortega's share is $90,000 / $180,000 × $60,000 = $30,000. Nolan's share is $10,000 and Marsh's own share is $20,000; $40,000 is the total Marsh can recover from both co-sureties.",
  },
  {
    id: "reg-surety-defense",
    blueprint: "II-C",
    skill: "Remembering and Understanding",
    reference: dc,
    stem: [
      p("A creditor sues a surety after the principal debtor fails to pay. Which of the following would allow the surety to avoid liability to the creditor?"),
    ],
    choices: choices(
      "The principal debtor has died.",
      "The principal debtor has been discharged in bankruptcy.",
      "The principal debtor was insolvent when the debt came due.",
      "The creditor obtained the surety's promise through fraud.",
    ),
    answer: "D",
    explanation:
      "Fraud or duress by the creditor in obtaining the surety's promise is a defense of the surety. The principal debtor's personal defenses, such as death, insolvency, incapacity or a bankruptcy discharge, are not available to the surety; protecting the creditor against those risks is the purpose of a suretyship.",
  },
  {
    id: "reg-pmsi-equipment-priority",
    blueprint: "II-C",
    skill: "Application",
    reference: dc,
    stem: [
      p("In January 2026, First Bank perfected a security interest in all equipment of Vale Printing, now owned or later acquired, by filing a financing statement. On June 1, 2026, Press Corp. sold Vale a printing press on credit, took a security interest in the press to secure the price and delivered the press to Vale the same day. Press Corp. filed a financing statement on June 15, 2026, but did not notify First Bank. Vale later defaulted on both debts."),
      p("Which creditor has priority in the press?"),
    ],
    choices: choices(
      "First Bank, because it filed its financing statement first.",
      "First Bank, because its after-acquired property clause attached to the press before Press Corp. filed.",
      "Press Corp., because it perfected its purchase-money security interest within 20 days after Vale received the press.",
      "Press Corp., but only if it had notified First Bank before Vale received the press.",
    ),
    answer: "C",
    explanation:
      "Under UCC §9-324(a), a purchase-money security interest in goods other than inventory or livestock has priority over a conflicting security interest in the same goods if it is perfected when the debtor receives possession or within 20 days afterward. Press Corp. filed 14 days after delivery. Advance notice to earlier secured parties is required only for a PMSI in inventory.",
  },
  {
    id: "reg-pmsi-consumer-goods",
    blueprint: "II-C",
    skill: "Remembering and Understanding",
    reference: dc,
    stem: [
      p("An appliance store sells a refrigerator on credit to a customer for use in her home. The store takes a written security interest in the refrigerator to secure the price but does not file a financing statement."),
      p("Which of the following statements about the store's security interest is correct?"),
    ],
    choices: choices(
      "It is perfected automatically when it attaches.",
      "It remains unperfected until a financing statement is filed.",
      "It can be perfected only if the store keeps possession of the refrigerator.",
      "It is unenforceable against the customer because no financing statement was filed.",
    ),
    answer: "A",
    explanation:
      "A purchase-money security interest in consumer goods (other than motor vehicles and other goods covered by certificate-of-title laws) is perfected automatically when it attaches (UCC §9-309(1)). Filing is not needed to enforce it against the debtor; it is needed only to protect against a later consumer buyer who buys without knowledge of the interest.",
  },
  {
    id: "reg-bankruptcy-nondischargeable-debt",
    blueprint: "II-D",
    skill: "Remembering and Understanding",
    reference: dc,
    stem: [
      p("An individual receives a discharge in a Chapter 7 bankruptcy case. Which of the following debts is NOT discharged?"),
    ],
    choices: choices(
      "An unsecured credit card balance for ordinary household purchases.",
      "Past-due child support owed under a court order.",
      "Unpaid hospital bills from an emergency room visit.",
      "The deficiency remaining after a lender repossessed and sold the debtor's car.",
    ),
    answer: "B",
    explanation:
      "Domestic support obligations, such as child support and alimony, are excepted from discharge under Bankruptcy Code §523(a)(5) and have first priority among unsecured claims. Ordinary consumer debts, medical bills and deficiency balances on secured loans are dischargeable absent fraud or another specific exception.",
  },
  {
    id: "reg-employer-payroll-tax-cost",
    blueprint: "II-D",
    skill: "Application",
    reference: gov,
    stem: [
      p("In 2026, Ash Co. paid its only employee wages of $60,000, which is below the Social Security wage base. Ash Co. paid its state unemployment tax on time and is entitled to the full credit against the 6.0% FUTA tax. The FUTA wage base is $7,000."),
      p("What is Ash Co.'s total employer share of FICA and FUTA tax for 2026?"),
    ],
    choices: choices("$4,590", "$4,632", "$5,010", "$9,222"),
    answer: "B",
    explanation:
      "The employer pays FICA of 7.65% (6.2% Social Security plus 1.45% Medicare): 7.65% × $60,000 = $4,590. FUTA is 6.0% of the first $7,000 of wages, less the 5.4% credit for state unemployment tax, a net 0.6% × $7,000 = $42. Total: $4,590 + $42 = $4,632. Using the gross 6.0% FUTA rate gives $5,010, and adding the employee's withheld FICA gives $9,222.",
  },
  {
    id: "reg-worker-classification-control",
    blueprint: "II-D",
    skill: "Remembering and Understanding",
    reference: gov,
    stem: [
      p("Under the IRS common-law approach to classifying workers, which of the following facts most strongly indicates that a worker is an employee rather than an independent contractor?"),
    ],
    choices: choices(
      "The worker can make a profit or suffer a loss on each job.",
      "The worker offers the same services to the general public.",
      "The worker has made a significant investment in her own equipment.",
      "The company trains the worker in its methods and sets her hours.",
    ),
    answer: "D",
    explanation:
      "The common-law test asks whether the business has the right to control what will be done and how it will be done, grouped into behavioral control, financial control and the relationship of the parties. Training in the company's methods and setting hours show behavioral control, indicating employee status. A profit-or-loss opportunity, significant investment and services offered to the public are financial-control facts that point to independent contractor status.",
  },
  {
    id: "reg-aca-applicable-large-employer",
    blueprint: "II-D",
    skill: "Remembering and Understanding",
    reference: gov,
    stem: [
      p("Which of the following statements about the employer shared responsibility provisions of the Affordable Care Act is correct?"),
    ],
    choices: choices(
      "An employer is an applicable large employer if it averaged at least 50 full-time employees, including full-time equivalents, in the prior year.",
      "A full-time employee is one who averages at least 40 hours of service per week.",
      "The provisions apply only to employers with at least 100 full-time employees in the current year.",
      "An employer owes a payment whenever any of its employees enrolls in Medicaid instead of employer coverage.",
    ),
    answer: "A",
    explanation:
      "An applicable large employer is one that averaged at least 50 full-time employees, including full-time equivalents, during the preceding calendar year (IRC §4980H(c)(2)). A full-time employee averages at least 30 hours of service per week (130 hours per month). A §4980H payment is triggered only when a full-time employee buys exchange coverage and receives a premium tax credit, not by Medicaid enrollment.",
  },
  {
    id: "reg-fcpa-facilitating-payment",
    blueprint: "II-D",
    skill: "Remembering and Understanding",
    reference: gov,
    stem: [
      p("A U.S. company does business abroad. Under the anti-bribery provisions of the Foreign Corrupt Practices Act, which of the following payments is permitted?"),
    ],
    choices: choices(
      "A payment to a foreign official to win a government contract for the company.",
      "A small payment to a foreign customs clerk to speed up routine processing of properly completed paperwork.",
      "A contribution to a foreign political party to influence a decision to grant the company an operating license.",
      "A commission paid to a local agent that the company knows will be passed to an official to obtain business.",
    ),
    answer: "B",
    explanation:
      "The FCPA prohibits corruptly giving anything of value to a foreign official, political party or candidate, directly or through an intermediary the company knows will pass it on, to obtain or retain business. It excepts facilitating payments made to expedite routine governmental action that does not involve discretion, such as processing papers or clearing customs. Payments to win a contract or influence a licensing decision are prohibited.",
  },
  {
    id: "reg-limited-partnership-formation",
    blueprint: "II-E-1",
    skill: "Remembering and Understanding",
    reference: structures,
    stem: [
      p("Which of the following statements about forming a limited partnership under the Revised Uniform Limited Partnership Act is correct?"),
    ],
    choices: choices(
      "It may be formed by oral agreement without any state filing, like a general partnership.",
      "It must have at least two general partners and two limited partners.",
      "A certificate of limited partnership must be filed with the state.",
      "Its limited partners are personally liable for its debts up to twice their contributions.",
    ),
    answer: "C",
    explanation:
      "A limited partnership exists only when a certificate of limited partnership is filed with the state; without it, the parties are treated as general partners. It needs at least one general partner and at least one limited partner. A limited partner's liability is generally limited to its capital contribution.",
  },
  {
    id: "reg-partner-apparent-authority",
    blueprint: "II-E-2",
    skill: "Application",
    reference: structures,
    stem: [
      p("Ames, Bray and Cole are partners in a hardware store organized as a general partnership. Their partnership agreement requires unanimous consent for any inventory purchase over $10,000. Without consulting the others, Ames ordered $15,000 of lumber for the store from a supplier that did not know of the restriction."),
      p("Which of the following statements is correct?"),
    ],
    choices: choices(
      "The partnership is not bound, because Ames exceeded her actual authority.",
      "The partnership is bound, and Ames may be liable to the partnership for any resulting loss.",
      "Only Ames is bound, because the supplier dealt only with her.",
      "The partnership is bound only if Bray and Cole later ratify the order.",
    ),
    answer: "B",
    explanation:
      "Under RUPA §301, each partner is an agent of the partnership, and an act apparently carrying on the partnership business in the usual way binds the partnership unless the third party knew the partner lacked authority. Buying inventory is in the ordinary course of a hardware business, and the supplier did not know of the restriction. Ames breached the agreement and is liable to the partnership for resulting losses.",
  },
  {
    id: "reg-business-judgment-rule",
    blueprint: "II-E-2",
    skill: "Remembering and Understanding",
    reference: structures,
    stem: [
      p("Shareholders sue the directors of a corporation over an acquisition that later caused large losses. Under the business judgment rule, which of the following statements is correct?"),
    ],
    choices: choices(
      "Directors are protected only when the decision turns out to be profitable for the corporation.",
      "Directors are protected even if they had an undisclosed personal financial interest in the acquisition that they voted to approve.",
      "Directors who acted in good faith, on an informed basis and in the corporation's interest are not liable for honest errors.",
      "Directors are personally liable for any decision that a court later finds to have been unwise.",
    ),
    answer: "C",
    explanation:
      "The business judgment rule shields directors from liability for decisions made in good faith, with reasonable care to become informed and with a rational belief that the decision serves the corporation's best interest, even if the decision proves unwise. It does not protect self-dealing or decisions tainted by an undisclosed conflict of interest, which are judged under the duty of loyalty.",
  },
];
