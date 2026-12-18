import type { TbsQuestion } from "~/exam/simulation/types";
import {
  ANY_TIMES,
  SCROLL,
  cell,
  exhibit,
  fields,
  grid,
  head,
  num,
  ol,
  p,
  pick,
  picker,
  review,
  rfields,
  rp,
  segment,
  table,
  ul,
} from "../build";

/* ---- TBS-REG-00011: agency authority ------------------------------------ */

const AUTHORITY = [
  "Bound by express actual authority",
  "Bound by implied actual authority",
  "Bound by apparent authority",
  "Bound by ratification",
  "Not bound",
];
const authority = picker(AUTHORITY);

/* ---- TBS-REG-00012: agency duties and liabilities ------------------------ */

const LIABLE = [
  "Quillan is liable; the individual is not",
  "The individual is liable; Quillan is not",
  "Both Quillan and the individual are liable",
  "Neither Quillan nor the individual is liable",
];
const liable = picker(LIABLE);

/* ---- TBS-REG-00013: contract formation ----------------------------------- */

const EFFECT = [
  "Invitation to negotiate",
  "Offer",
  "Counteroffer",
  "Acceptance",
  "Effective revocation",
  "Ineffective revocation",
];
const effect = picker(EFFECT);

const ENFORCE = [
  "Enforceable",
  "Not enforceable: past consideration",
  "Not enforceable: preexisting duty",
  "Enforceable under promissory estoppel",
  "Voidable at the minor's option",
];
const enforce = picker(ENFORCE);

/* ---- TBS-REG-00014: Statute of Frauds and UCC formation ------------------- */

const FRAUDS = [
  "Enforceable: not within the Statute of Frauds",
  "Enforceable: writing signed by that party",
  "Enforceable: merchant's written confirmation",
  "Enforceable: specially manufactured goods",
  "Enforceable to the extent of goods received and accepted",
  "Enforceable to the extent admitted in court",
  "Not enforceable",
];
const frauds = picker(FRAUDS);

const FORMED = [
  "Contract formed, including the added term",
  "Contract formed, without the added term",
  "No contract: the reply was a counteroffer",
  "No contract: the offer was revoked before acceptance",
  "Contract formed: the offer could not be revoked",
];
const formed = picker(FORMED);

/* ---- TBS-REG-00016: remedies --------------------------------------------- */

const SPECIFIC = [
  "Available: the subject matter is unique",
  "Available: the other party refused in bad faith",
  "Not available: money damages are adequate",
  "Not available: the contract is for personal services",
];
const specific = picker(SPECIFIC);

/* ---- TBS-REG-00017: suretyship ------------------------------------------- */

const SURETY = [
  "Released from the obligation",
  "Obligation reduced, but not ended",
  "Remains liable for the full debt",
];
const surety = picker(SURETY);

/* ---- TBS-REG-00018: secured transactions --------------------------------- */

const CLASSES = ["Consumer goods", "Equipment", "Farm products", "Inventory"];
const classify = picker(CLASSES);

const PRIORITY = [
  "First Harbor Bank",
  "Delmar Capital LLC",
  "Ridgeway Furniture Mfg.",
  "Ventro Business Machines",
  "Pemberton Office Supply Inc.",
  "The buyer, free of every security interest",
];
const priority = picker(PRIORITY);

/* ---- TBS-REG-00019: bankruptcy ------------------------------------------- */

const TRANSFERS = [
  "Recoverable as a preference",
  "Recoverable as a fraudulent transfer",
  "Not recoverable",
];
const transfer = picker(TRANSFERS);

export const simulations: TbsQuestion[] = [
  /* ======================================================================== */
  {
    kind: "tbs",
    id: "TBS-REG-00011",
    title: "Agency: actual, apparent and implied authority, and ratification",
    blueprint: "II-A-1",
    skill: "Application",
    reference: "/reg/business-law/agency",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "resolution",
        "Board Resolution",
        p("**Harwick Molded Products Inc.**\n**Excerpt from the minutes of the board of directors, January 12, 2026**"),
        p(
          "RESOLVED, that the Company's revolving line of credit with Fairmount Bank be renewed for one year on the terms presented to the board.",
        ),
        p(
          "FURTHER RESOLVED, that Elena Ruiz, Purchasing Manager, is authorized to sign purchase orders in the Company's name for raw materials (plastic resins and colorants) and packaging, up to $50,000 per order.",
        ),
        p(
          "FURTHER RESOLVED, that Darnell Price, Assistant Buyer, is authorized to sign purchase orders in the Company's name for packaging, up to $10,000 per order.",
        ),
        p(
          "FURTHER RESOLVED, that no officer or employee other than the Chief Executive Officer may sign a contract to buy equipment, vehicles, or real property for the Company.",
        ),
      ),
      exhibit(
        "cfo-memo",
        "Memo from CFO",
        fields(
          ["To:", "Elena Ruiz, Purchasing Manager"],
          ["Cc:", "Chief Executive Officer; Controller"],
          ["From:", "Chief Financial Officer"],
          ["Date:", "March 2, 2026"],
          ["Subject:", "Purchasing limit"],
        ),
        p(
          "Until our cash position improves, and effective today, your authority to sign purchase orders is limited to $25,000 per order. Orders above that amount will need my signature as well.",
        ),
        p(
          "This change is internal. Please do not mention it to suppliers, and continue to place orders with them as usual.",
        ),
      ),
      exhibit(
        "hr-email",
        "Email from Human Resources",
        fields(
          ["From:", "Director of Human Resources"],
          ["To:", "Controller"],
          ["Sent:", "June 15, 2026"],
          ["Subject:", "Darnell Price"],
        ),
        p(
          "As you know, Darnell Price's employment with Harwick ended on April 30. On May 4 we mailed a letter announcing his departure to each of the three suppliers he placed orders with this year: Brightwell Films, Corrigan Box Co. and Delmont Label. We also ran a notice of his departure in the May 8 issue of *Plastics Processing Weekly*, the trade journal most of our suppliers read.",
        ),
        p("Let me know if you need his personnel file for the supplier disputes."),
      ),
    ],
    body: [
      p(
        "Harwick Molded Products Inc. makes molded plastic parts for appliance manufacturers. Several suppliers claim that Harwick owes them under orders and contracts that people acting in Harwick's name made between April and June 2026. Harwick's controller must decide which of them to record as liabilities at June 30, 2026, and has asked you to determine whether each one binds Harwick.",
      ),
      p(
        "Using the information in the exhibits above, select in column B whether Harwick is bound by each order or contract in column A and, if it is, the basis on which it is bound. Assume that Harwick has done nothing about any transaction beyond what is stated. " +
          ANY_TIMES,
      ),
      grid("authority", [520, 300], [
        [head("Transaction"), head("Is Harwick bound?")],
        [
          cell(
            "April 6: Ruiz signs an $18,500 purchase order in Harwick's name for polypropylene resin from Tessaro Polymers.",
          ),
          authority(
            "Bound by express actual authority",
            "The board authorized Ruiz in words to buy resin, and the CFO's memo cut her limit to $25,000 per order. An $18,500 resin order falls within the authority she still has, so Harwick is bound by her express actual authority.",
          ),
        ],
        [
          cell(
            "April 6: Ruiz engages Lakeside Freight, in Harwick's name, to haul the Tessaro resin to Harwick's plant for $1,600.",
          ),
          authority(
            "Bound by implied actual authority",
            "The resolution says nothing about freight, so the authority is not express. Arranging delivery of resin she was authorized to buy is reasonably necessary to carry out her express authority, so it is implied actual authority.",
          ),
        ],
        [
          cell(
            "April 20: Ruiz signs a $42,000 purchase order in Harwick's name for colorant concentrate from Calder Color Co. Calder has filled Ruiz's orders for Harwick since 2020, many of them for $40,000 to $50,000, and Harwick has paid all of them. Calder has not been told of any change in Ruiz's authority.",
          ),
          authority(
            "Bound by apparent authority",
            "After March 2, Ruiz had no actual authority for an order over $25,000. But Harwick's years of paying her large orders led Calder reasonably to believe she could place them, and Harwick kept the new limit from suppliers. Apparent authority, created by the principal's conduct, binds Harwick.",
          ),
        ],
        [
          cell(
            "May 11: Ruiz signs a contract in Harwick's name to buy a used granulator for $64,000 from Ostby Machinery, which had never dealt with Harwick. On May 20, Harwick's CEO reads the contract, says nothing to Ostby, and has the granulator installed on the production floor, where it has run ever since.",
          ),
          authority(
            "Bound by ratification",
            "Only the CEO may buy equipment, so Ruiz had no authority, and nothing Harwick did led Ostby to think she had. The CEO, knowing all the terms, accepted the benefit of the contract by putting the granulator to use. That ratifies the whole contract, which binds Harwick as if it had been authorized from the start.",
          ),
        ],
        [
          cell(
            "May 14: Ruiz signs a contract in Harwick's name to buy a used box truck for $27,000 from Fenner Truck Sales, which had never dealt with Harwick. On May 26, Fenner emails Harwick that it is withdrawing from the sale. On May 28, after reviewing the contract, Harwick's CEO writes to Fenner that Harwick ratifies it.",
          ),
          authority(
            "Not bound",
            "Ruiz had no authority to buy a vehicle. Until a principal ratifies, the third party is not bound either and may withdraw. Fenner withdrew on May 26, so the CEO's ratification on May 28 came too late, and there is no contract.",
          ),
        ],
        [
          cell(
            "June 3: Owen Pike, a Harwick warehouse clerk with no purchasing duties, tells Brightline Packaging, which has never dealt with Harwick, that he is Harwick's new buyer. He hands Brightline a business card with that title that he printed himself and orders $7,500 of cartons in Harwick's name. No one else at Harwick has communicated with Brightline.",
          ),
          authority(
            "Not bound",
            "Pike had no actual authority. Apparent authority must come from the principal's words or conduct toward the third party, and an agent's own claims, or a card he printed, never create it. Harwick has not ratified, so it is not bound; Pike is liable to Brightline himself.",
          ),
        ],
        [
          cell(
            "June 8: Price orders $9,200 of stretch film in Harwick's name from Kellerman Supply, which filled four orders that Price placed for Harwick in 2025. Harwick paid all of them. Kellerman has not heard that Price left Harwick.",
          ),
          authority(
            "Bound by apparent authority",
            "When Price's employment ended, so did his actual authority, but his apparent authority continued toward third parties who had dealt with him until they received actual notice. Harwick's letters went only to the suppliers Price used in 2026, so Kellerman, which had dealt with him in 2025, never got one, and the published notice is not enough for it.",
          ),
        ],
        [
          cell(
            "June 10: Price orders $6,800 of corrugated dividers in Harwick's name from Norvale Paper, which has never sold to Harwick but knew from trade shows that Price was Harwick's buyer. Norvale does not read *Plastics Processing Weekly* and has not heard that Price left.",
          ),
          authority(
            "Not bound",
            "A third party that knew of the agency but never dealt with the agent is entitled only to constructive notice, such as a notice in a trade journal. Harwick published one on May 8, which ended Price's apparent authority toward Norvale whether or not Norvale read it.",
          ),
        ],
      ]),
    ],
  },

  /* ======================================================================== */
  {
    kind: "tbs",
    id: "TBS-REG-00012",
    title: "Agency: duties of principal and agent, undisclosed principals and torts",
    blueprint: "II-A-2",
    skill: "Application",
    reference: "/reg/business-law/agency",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "agreement",
        "Consulting Agreement",
        p("**Site Acquisition Agreement**\nBetween Quillan Hospitality Group Inc. (\"Quillan\") and Marta Velez (\"Consultant\"), dated February 2, 2026"),
        ol(
          "Consultant will locate a site for a resort on Lake Arrow and buy it in her own name, without disclosing that she acts for Quillan, at a price of no more than $900,000. Quillan will then take title from Consultant.",
          "Consultant may engage surveyors and environmental consultants for the site in her own name, at a cost of no more than $30,000 in all.",
          "Quillan will reimburse Consultant's reasonable travel expenses for this engagement at coach fares. Upgrades to business or first class are not reimbursable.",
          "Quillan will pay Consultant a fee of $20,000 at the closing of the purchase.",
          "Consultant is an independent contractor. She will not accept any payment from a seller or any other party in connection with this engagement.",
        ),
      ),
      exhibit(
        "expense-claim",
        "Consultant's Claim for Payment",
        p("**Marta Velez**\n**Claim for payment from Quillan Hospitality Group Inc., submitted July 6, 2026**"),
        table(
          ["Item", "Amount ($)"],
          [
            ["Coach airfare, hotel and car rental for four site visits", "2,350"],
            ["Upgrades to first class on two flights", "900"],
            [
              "Repair of a fence at the Lake Arrow site, damaged when I backed my rental car into it without looking",
              "1,200",
            ],
            [
              "Arrowpoint Surveying invoice for the survey and environmental study, which Arrowpoint collected from me on June 30 after Quillan did not pay it",
              "28,000",
            ],
            ["**Total claimed**", "**32,450**"],
          ],
          { widths: [null, 130], align: ["left", "right"] },
        ),
      ),
      exhibit(
        "closing-statement",
        "Seller's Closing Statement",
        p("**Lakeside Holdings LLC, seller**\n**Closing statement, sale of 40 acres on Lake Arrow, May 28, 2026**\nBuyer of record: Marta Velez"),
        table(
          ["", "Amount ($)"],
          [
            ["Contract sales price", "850,000"],
            ["Less: county transfer tax", "(4,250)"],
            ["Less: finder's fee paid to Marta Velez", "(15,000)"],
            ["Less: payoff of seller's mortgage", "(312,000)"],
            ["**Net proceeds to seller**", "**518,750**"],
          ],
          { widths: [null, 130], align: ["left", "right"] },
        ),
        p(
          "Quillan learned of the finder's fee on July 10, 2026, when its general counsel obtained this statement. Quillan paid Velez her $20,000 fee at the closing and took title to the land from her the same day.",
        ),
      ),
    ],
    body: [
      p(
        "Quillan Hospitality Group Inc. owns and operates hotels. Its general counsel is preparing a summary of claims against the company for the controller, who will use it to estimate the liabilities to accrue at June 30, 2026, and has asked you to help.",
      ),
      p(
        "**Part 1.** For each claim in column A, select in column B who is liable to the third party who makes it: Quillan, the individual named in column A, both, or neither. " +
          ANY_TIMES,
      ),
      grid("liability", [540, 280], [
        [head("Claim"), head("Liability to the third party")],
        [
          cell(
            "Arrowpoint Surveying's right to be paid $28,000 under the survey contract that Marta Velez signed in her own name, as section 2 of her agreement allowed, before anyone paid it. Arrowpoint did not know that Velez was acting for anyone when it signed. (Individual: Velez)",
          ),
          liable(
            "Both Quillan and the individual are liable",
            "Quillan was an undisclosed principal, and Velez acted within her actual authority. An undisclosed principal is bound by its agent's authorized contract, and the agent is liable too, because the third party dealt with her alone. Once Arrowpoint learned of Quillan, it could choose which one to hold liable.",
          ),
        ],
        [
          cell(
            "Northbay Linen's claim for $60,000 under a linen supply contract that Paul Okafor, Quillan's purchasing director, signed as \"Paul Okafor, Purchasing Director, Quillan Hospitality Group Inc.,\" within the limits of his written authority. (Individual: Okafor)",
          ),
          liable(
            "Quillan is liable; the individual is not",
            "Okafor disclosed his principal and acted with actual authority. A disclosed principal is liable on the contract, and the agent who signs for it is generally not.",
          ),
        ],
        [
          cell(
            "A cyclist's claim for injuries caused when a Quillan airport shuttle, driven by Quillan employee Rosa Lind on her regular route to the hotel, pulled out of a coffee shop drive-through on the route and struck him. Quillan's rules forbid drivers to stop while carrying guests. (Individual: Lind)",
          ),
          liable(
            "Both Quillan and the individual are liable",
            "Driving the shuttle route is the work Lind was hired to do, and a short stop along the route is a detour, not a frolic, so the accident was within the scope of employment. Quillan's rule against stops does not change that. Under respondeat superior Quillan is liable, and Lind remains liable for her own negligence.",
          ),
        ],
        [
          cell(
            "A car owner's claim for damage done by a Quillan maintenance van that Ted Burris, a Quillan maintenance worker, took without permission on a Sunday to help his brother move to a town 90 miles away. (Individual: Burris)",
          ),
          liable(
            "The individual is liable; Quillan is not",
            "A trip on a day off, for purely personal reasons and far from any Quillan work, is a frolic outside the scope of employment. Quillan is not vicariously liable; only Burris is liable for his negligence.",
          ),
        ],
        [
          cell(
            "A pedestrian's claim for injuries caused by a van of Fairfield Florists, an independent florist that delivers arrangements to Quillan's hotels, is paid by the arrangement, and chooses its own vans, drivers and routes. The driver, Cole Mercer, a Fairfield employee, was making a delivery to a Quillan hotel. (Individual: Mercer)",
          ),
          liable(
            "The individual is liable; Quillan is not",
            "Fairfield controls how the deliveries are made, so it is Quillan's independent contractor, and delivering flowers is not inherently dangerous work. Quillan is not liable for its contractor's torts. Mercer is liable for his own negligence (and Fairfield, his employer, is liable too).",
          ),
        ],
        [
          cell(
            "Spire Audio's claim under a $14,000 contract for sound equipment that Dana Wilkes, a Quillan front-desk clerk with no purchasing authority, signed in Quillan's name. Quillan has never dealt with Spire and has refused to approve the purchase. (Individual: Wilkes)",
          ),
          liable(
            "The individual is liable; Quillan is not",
            "Wilkes had no actual authority, Quillan did nothing to create apparent authority, and Quillan has not ratified, so Quillan is not bound. An agent who signs without authority is personally liable to the third party for breaching the implied promise that she had authority.",
          ),
        ],
        [
          cell(
            "Brookline Events' claim for fraud: Jonah Faye, an independent sales agent who books banquet space for Quillan on commission, told Brookline that a ballroom seats 600, knowing that the fire code limits it to 400, and Brookline booked it. Quillan did not know of the statement. (Individual: Faye)",
          ),
          liable(
            "Both Quillan and the individual are liable",
            "A principal is liable for an agent's misrepresentations on a subject the agent is authorized to speak about, here the space Faye was hired to book, even if the agent is an independent contractor and the principal did not know. Faye, who made the statement, is liable for the fraud too.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Using the exhibits, enter the amounts below. Treat each item separately, without offsetting one amount against another. Enter whole numbers. If no amount is owed, enter a zero.",
      ),
      grid("amounts", [560, 260], [
        [head("Item"), head("Amount ($)")],
        [
          cell("The amount Quillan must pay Velez on her claim for payment"),
          num(
            30350,
            "Quillan must indemnify Velez for the $28,000 she paid on the authorized survey contract and reimburse the $2,350 of authorized coach travel: $28,000 + $2,350 = $30,350. The $900 of upgrades were expressly not authorized, and the $1,200 fence repair was a loss caused by her own carelessness, so Quillan owes neither.",
          ),
        ],
        [
          cell("The amount Velez must pay over to Quillan because of the seller's finder's fee"),
          num(
            15000,
            "Velez took a $15,000 finder's fee from the seller without Quillan's knowledge. The duties of loyalty and accounting require an agent to turn over any secret profit she receives in the agency, so all $15,000 belongs to Quillan, whether or not Quillan can show it was harmed.",
          ),
        ],
        [
          cell(
            "Quillan paid the cyclist in Part 1 an $18,000 settlement. The amount Quillan may recover from Lind",
          ),
          num(
            18000,
            "When a principal has to pay a third party because of its agent's own wrong, such as an employee's negligent driving under respondeat superior, the agent must indemnify the principal. Quillan may recover the full $18,000 from Lind.",
          ),
        ],
      ]),
    ],
  },

  /* ======================================================================== */
  {
    kind: "tbs",
    id: "TBS-REG-00013",
    title: "Contract formation: offer, acceptance, consideration and capacity",
    blueprint: "II-B-1",
    skill: "Application",
    reference: "/reg/business-law/contracts",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "log",
        "Correspondence Log",
        p("**Corvane Logistics Inc.**\n**Facilities department: correspondence on Elm Street warehouse projects, March 2026**"),
        table(
          ["Date", "From", "To", "Means", "Content"],
          [
            [
              "March 2",
              "Corvane",
              "The public",
              "Notice on Corvane's website",
              "\"Corvane invites bids to repaint the exterior of its Elm Street warehouse. Bids are due March 20. Corvane may accept or reject any bid.\"",
            ],
            [
              "March 5",
              "Halverson Painting",
              "Corvane",
              "Signed letter",
              "\"We will repaint the exterior of the Elm Street warehouse for $86,000, with the work completed by May 15.\"",
            ],
            [
              "March 6",
              "Grant & Sons Painting",
              "Corvane",
              "Signed letter",
              "\"We will repaint the exterior of the Elm Street warehouse for $83,500. This offer will remain open until March 31.\"",
            ],
            [
              "March 9",
              "Pell Coatings",
              "Corvane",
              "Signed agreement",
              "\"In return for $500, which Pell acknowledges receiving from Corvane, Pell agrees to hold open until April 15 its offer to repaint the exterior of the Elm Street warehouse for $90,000.\"",
            ],
            [
              "March 10",
              "Dunmore Roofing",
              "Corvane",
              "Signed letter",
              "\"We will replace the roof of the Elm Street warehouse for $140,000. Please reply by mail.\"",
            ],
            [
              "March 12",
              "Corvane",
              "Halverson",
              "Email",
              "\"We accept your bid, provided that the work is completed by May 1.\"",
            ],
            [
              "March 13",
              "Corvane",
              "Halverson",
              "Email",
              "\"Please disregard our email of yesterday. We accept your bid of March 5 as written.\"",
            ],
            [
              "March 15",
              "Grant",
              "Corvane",
              "Email, read by Corvane the same day",
              "\"We withdraw our bid of March 6.\"",
            ],
            [
              "March 16",
              "Halverson",
              "Corvane",
              "Email",
              "\"We can no longer do the work for $86,000. Our price is now $92,000.\"",
            ],
            ["March 17", "Corvane", "Grant", "Email", "\"We accept your bid of March 6.\""],
            [
              "March 18",
              "Corvane",
              "Dunmore",
              "Letter, properly addressed and stamped, mailed March 18 and received March 23",
              "\"We accept your offer to replace the roof for $140,000.\"",
            ],
            [
              "March 20",
              "Dunmore",
              "Corvane",
              "Telephone call",
              "Dunmore's owner tells Corvane's facilities manager that Dunmore withdraws its offer to replace the roof.",
            ],
            ["March 20", "Pell", "Corvane", "Email", "\"We withdraw our bid.\""],
          ],
          { widths: [80, 110, 90, 150, null] },
        ),
      ),
      exhibit(
        "controller-email",
        "Email from Controller",
        fields(
          ["From:", "Controller, Corvane Logistics Inc."],
          ["To:", "Staff accountant"],
          ["Sent:", "March 27, 2026"],
          ["Subject:", "Four more items for the contracts review"],
        ),
        p("Please add these to your review:"),
        ol(
          "**Ebner bonus.** At his retirement dinner on February 27, our CEO told Walt Ebner, who retired that day after 31 years as a forklift supervisor, \"Corvane will pay you a $10,000 bonus for everything you have done for us.\" Nothing has been paid.",
          "**Rowan Foods.** Rowan owed us $12,000 of storage fees for January, an amount it agrees is correct. On the February 15 due date, our credit manager agreed in writing to accept $9,000 in full payment, and Rowan paid $9,000 that day.",
          "**Eastside Food Pantry.** Last November we promised the pantry, a nonprofit, in a signed letter that it could use our vacant Birch Avenue building rent-free for two years. As we expected it would, the pantry ended the lease on its old space, spent $18,000 fitting out our building, and moved in. Our new real estate director now wants to charge it rent.",
          "**Laptop sale.** In January we sold a used laptop for $600 to Jonah Pratt, a 17-year-old intern. He has just returned it and asked for his money back. He will turn 18 in October.",
        ),
      ),
    ],
    body: [
      p(
        "Corvane Logistics Inc. operates warehouses and is renovating its Elm Street warehouse. The painting and roofing contracts are for services, governed by the common law of contracts. Corvane's controller has asked you to review the March 2026 correspondence on the renovation and four other matters, to decide which commitments Corvane has made and which it can enforce.",
      ),
      p(
        "**Part 1.** Using the *Correspondence Log* exhibit, select in column B the legal effect of each communication in column A. " +
          ANY_TIMES,
      ),
      grid("communications", [460, 360], [
        [head("Communication"), head("Legal effect")],
        [
          cell("Corvane's website notice of March 2"),
          effect(
            "Invitation to negotiate",
            "A notice asking for bids, which reserves the right to reject any of them, shows no intent to be bound. Like an advertisement, it invites offers; the bids are the offers.",
          ),
        ],
        [
          cell("Corvane's email to Halverson of March 12"),
          effect(
            "Counteroffer",
            "Under the mirror image rule, a reply that changes a term (completion by May 1 instead of May 15) is not an acceptance. It is a counteroffer, which rejects Halverson's offer and ends Corvane's power to accept it.",
          ),
        ],
        [
          cell("Corvane's email to Halverson of March 13"),
          effect(
            "Offer",
            "Halverson's March 5 offer ended when Corvane rejected it with its counteroffer, and \"disregard our email\" cannot revive it. A purported acceptance of an offer that has ended is a new offer, which Halverson rejected on March 16 with a counteroffer of its own.",
          ),
        ],
        [
          cell("Grant's email of March 15"),
          effect(
            "Effective revocation",
            "Painting is a service, so the UCC's firm offer rule does not apply, and Corvane gave nothing for Grant's promise to keep its offer open until March 31. An offeror may revoke such an offer at any time before acceptance, and the revocation took effect when Corvane received it on March 15, before Corvane's March 17 acceptance.",
          ),
        ],
        [
          cell("Dunmore's telephone call of March 20"),
          effect(
            "Ineffective revocation",
            "Under the mailbox rule, an acceptance sent by the means the offer invited is effective when dispatched. Corvane mailed its acceptance on March 18, forming a contract that day. A revocation is effective only when received, so the March 20 call came too late.",
          ),
        ],
        [
          cell("Pell's email of March 20"),
          effect(
            "Ineffective revocation",
            "Corvane paid $500 for Pell's promise to hold its offer open until April 15, which created an option contract. Pell cannot revoke the offer before April 15, so its email does not end Corvane's power to accept.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Using the *Email from Controller* exhibit, select in column B whether each promise or contract in column A is enforceable against the party that made it. " +
          ANY_TIMES,
      ),
      grid("enforceability", [460, 360], [
        [head("Promise or contract"), head("Enforceability")],
        [
          cell("Corvane's promise to pay Walt Ebner a $10,000 bonus"),
          enforce(
            "Not enforceable: past consideration",
            "The promise was made for 31 years of work already done. Something given before the promise was made was not bargained for in exchange for it, so it is past consideration, and the promise is not enforceable.",
          ),
        ],
        [
          cell("Corvane's agreement to accept $9,000 from Rowan Foods in full payment"),
          enforce(
            "Not enforceable: preexisting duty",
            "The $12,000 debt was due, certain and undisputed. Paying $9,000 on the due date is only part of what Rowan already owed, so Rowan gave nothing new for Corvane's promise to forgive the rest, and Corvane may still collect $3,000.",
          ),
        ],
        [
          cell("Corvane's promise to let Eastside Food Pantry use the Birch Avenue building rent-free for two years"),
          enforce(
            "Enforceable under promissory estoppel",
            "The pantry gave nothing in exchange, so the promise lacks consideration. But Corvane expected the pantry to rely on it, the pantry did rely on it to its detriment (ending its lease and spending $18,000), and only enforcing the promise avoids injustice.",
          ),
        ],
        [
          cell("Jonah Pratt's contract to buy the used laptop"),
          enforce(
            "Voidable at the minor's option",
            "A contract with a minor is voidable at the minor's option, and he may disaffirm it while still a minor or shortly after he comes of age. A used laptop is not a necessary, so Pratt may return it and recover the $600.",
          ),
        ],
      ]),
    ],
  },

  /* ======================================================================== */
  {
    kind: "tbs",
    id: "TBS-REG-00014",
    title: "Sales of goods: Statute of Frauds and UCC Article 2 formation rules",
    blueprint: "II-B-1",
    skill: "Application",
    reference: "/reg/business-law/sales-article-of-the-ucc",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "schedule",
        "Schedule of Disputed Agreements",
        p("**Tillery Cabinet Works Inc.**\n**Disputed agreements for the sale of goods, as of May 15, 2026**\nPrepared by the controller"),
        table(
          ["Ref.", "Other party", "Facts"],
          [
            [
              "A",
              "Alder Hardwoods Co., lumber wholesaler",
              "In a telephone call on February 2, Tillery agreed to buy 300 sheets of maple plywood at $62 a sheet ($18,600). Alder mailed Tillery the signed confirmation dated February 4 (see *Supplier Letters*), which Tillery received on February 6. On February 20, having found a cheaper source, Tillery wrote to Alder that it had never agreed to buy the plywood. Alder seeks to enforce the agreement against Tillery.",
            ],
            [
              "B",
              "Lakeview Bistro LLC, a restaurant",
              "On March 3, Lakeview orally agreed to buy a run of walnut bar cabinets, built to Lakeview's drawings with its logo carved into each door, for $26,000. By April 10, Tillery had bought the walnut and finished about 60% of the work. On April 13, Lakeview told Tillery that it had changed its design and would not take or pay for the cabinets. Tillery seeks to enforce the agreement against Lakeview.",
            ],
            [
              "C",
              "Brisco Homes Inc., a home builder",
              "On March 9, Brisco orally agreed to buy 40 standard bathroom vanities from Tillery at $400 each ($16,000), delivered in two lots. Brisco received and accepted the first lot of 15 vanities on March 30 and has not paid for them. On April 6, Brisco told Tillery it would not take the rest. Tillery seeks to enforce the agreement against Brisco.",
            ],
            [
              "D",
              "Ridgeline Hardware Inc., hardware distributor",
              "Tillery says that in a telephone call on March 2, Ridgeline agreed to sell it 500 soft-close drawer slides at $14 each ($7,000). The same day, Tillery mailed Ridgeline a signed purchase order for the slides marked \"Confirming our telephone order of today.\" Ridgeline received it on March 4. On March 9, Ridgeline mailed Tillery a signed letter: \"We never agreed to sell at that price and will not fill this order.\" Tillery seeks to enforce the agreement against Ridgeline.",
            ],
            [
              "E",
              "Cormac Finishes Inc., coatings maker",
              "On March 16, Cormac orally agreed to sell Tillery 250 gallons of lacquer at $48 a gallon ($12,000). When lacquer prices rose in April, Cormac refused to deliver. Tillery sued, and in its answer filed with the court on May 4, Cormac states that it agreed to sell Tillery 150 gallons but denies agreeing to sell more. Tillery seeks to enforce the agreement against Cormac.",
            ],
          ],
          { widths: [50, 170, null] },
        ),
        p("No party to agreements A through E signed any writing about it other than those described above."),
      ),
      exhibit(
        "alder-letters",
        "Supplier Letters",
        p("**Alder Hardwoods Co.**\n**Letter of January 5, 2026, signed by Alder's sales manager**"),
        p(
          "\"We will sell Tillery up to 2,000 board feet of select cherry lumber at $9.10 per board foot. We will hold this offer open for six months, until July 5, 2026.\"",
        ),
        p("**Alder Hardwoods Co.**\n**Letter of February 4, 2026, signed by Alder's sales manager**"),
        p(
          "\"This confirms Tillery's order by telephone of February 2: 300 sheets of 3/4-inch maple plywood at $62.00 per sheet, total $18,600, for delivery by February 27. Thank you for your business.\"",
        ),
        p("**Alder Hardwoods Co.**\n**Email of May 8, 2026, from Alder's sales manager**"),
        p("\"We revoke our offer of January 5 to sell you cherry lumber.\""),
        p("**Tillery Cabinet Works Inc.**\n**Email of May 12, 2026, to Alder's sales manager**"),
        p("\"We accept your offer of January 5 and order 2,000 board feet of select cherry at $9.10.\""),
      ),
      exhibit(
        "norrell",
        "Norrell Acknowledgments",
        p("**Norrell Lumber Co.**\n**Order acknowledgments sent to Tillery Cabinet Works Inc.**"),
        table(
          ["Date", "Tillery purchase order", "Norrell's signed acknowledgment"],
          [
            [
              "April 3, 2026",
              "No. 7714, dated April 1: 6,000 board feet of white oak at $6.40",
              "\"Accepted. Invoices not paid within 30 days of the invoice date bear interest at 1% per month.\"",
            ],
            [
              "April 22, 2026",
              "No. 7731, dated April 20: 3,000 board feet of black walnut at $11.80",
              "\"Accepted. Seller disclaims all implied warranties, including the implied warranty of merchantability.\"",
            ],
          ],
          { widths: [110, 220, null] },
        ),
        p(
          "Tillery's purchase orders do not limit acceptance to their own terms. Interest of 1% per month on overdue invoices is common in the lumber trade, and neither order said anything about credit terms. Tillery did not reply to either acknowledgment, and Norrell shipped both orders.",
        ),
      ),
    ],
    body: [
      p(
        "Tillery Cabinet Works Inc. makes kitchen and bath cabinets and sells them to builders and businesses. Tillery and every other party in this task except Lakeview Bistro LLC are merchants. The controller is deciding which disputed agreements to treat as binding at May 15, 2026, and has asked you to analyze them under Article 2 of the Uniform Commercial Code.",
      ),
      p(
        "**Part 1.** Using the exhibits above, select in column B whether each agreement in column A is enforceable against the party named and, if it is, the basis on which it is enforceable. " +
          ANY_TIMES,
      ),
      grid("frauds", [460, 360], [
        [head("Agreement"), head("Enforceability")],
        [
          cell("A: Alder's claim against Tillery for the plywood"),
          frauds(
            "Enforceable: merchant's written confirmation",
            "The $18,600 sale is within the Statute of Frauds, and Tillery signed nothing. Between merchants, a signed confirmation sufficient against the sender binds a recipient who does not object in writing within 10 days of receiving it. Tillery received Alder's letter on February 6 and objected on February 20, 14 days later.",
          ),
        ],
        [
          cell("B: Tillery's claim against Lakeview for the bar cabinets"),
          frauds(
            "Enforceable: specially manufactured goods",
            "The $26,000 sale needs a writing, and Lakeview signed none. But the cabinets are built to Lakeview's drawings and carry its logo, so they are not suitable for sale to others, and Tillery had substantially begun making them before Lakeview repudiated. The specially manufactured goods exception applies, whether or not the buyer is a merchant.",
          ),
        ],
        [
          cell("C: Tillery's claim against Brisco for the vanities"),
          frauds(
            "Enforceable to the extent of goods received and accepted",
            "The $16,000 oral sale is within the Statute of Frauds, and nothing was signed. Goods that the buyer has received and accepted take the contract out of the statute, but only for those goods. Brisco is bound to pay for the vanities it accepted, not to take the rest.",
          ),
        ],
        [
          cell("D: Tillery's claim against Ridgeline for the drawer slides"),
          frauds(
            "Not enforceable",
            "The $7,000 sale needs a writing signed by Ridgeline, and Ridgeline signed only a letter denying the deal. Tillery's signed confirmation would have bound Ridgeline if Ridgeline had not objected, but Ridgeline objected in writing on March 9, within 10 days of receiving it on March 4. Tillery's own signature binds only Tillery.",
          ),
        ],
        [
          cell("E: Tillery's claim against Cormac for the lacquer"),
          frauds(
            "Enforceable to the extent admitted in court",
            "The $12,000 oral sale is within the Statute of Frauds, and Cormac signed nothing. A party that admits in its pleadings or testimony that a contract was made is bound, but only for the quantity it admits.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For agreements C and E, enter in column B the number of units for which the agreement is enforceable against the party named. Enter whole numbers.",
      ),
      grid("quantities", [560, 260], [
        [head("Agreement"), head("Units enforceable")],
        [
          cell("C: vanities, enforceable against Brisco"),
          num(
            15,
            "Brisco received and accepted the first lot of 15 vanities. The performance exception reaches only those goods, so Tillery can enforce the agreement for 15 vanities ($6,000 at $400 each) and not for the other 25.",
          ),
        ],
        [
          cell("E: gallons of lacquer, enforceable against Cormac"),
          num(
            150,
            "Cormac's answer admits an agreement for 150 gallons and denies the rest. An admission makes the contract enforceable only up to the quantity admitted, so 150 gallons, not the 250 that Tillery says were agreed.",
          ),
        ],
      ]),
      p(
        "**Part 3.** Using the *Supplier Letters* and *Norrell Acknowledgments* exhibits, select in column B the result of each exchange in column A. " +
          ANY_TIMES,
      ),
      grid("formation", [460, 360], [
        [head("Exchange"), head("Result")],
        [
          cell("Alder's offer of January 5 to sell cherry lumber, and Tillery's email of May 12"),
          formed(
            "No contract: the offer was revoked before acceptance",
            "A merchant's signed written promise to hold an offer open is binding without consideration, but never for more than three months. Alder's offer was irrevocable only until April 5. After that it could be revoked like any other offer, and Alder revoked it on May 8, before Tillery accepted on May 12.",
          ),
        ],
        [
          cell("Purchase order no. 7714 and Norrell's acknowledgment of April 3"),
          formed(
            "Contract formed, including the added term",
            "Under UCC §2-207, a definite acceptance forms a contract even though it adds terms. Between merchants, an added term becomes part of the contract unless the offer limits acceptance to its terms, the term materially alters the deal, or the offeror objects. Interest on overdue invoices at a rate common in the trade is not a material alteration, and Tillery did not object.",
          ),
        ],
        [
          cell("Purchase order no. 7731 and Norrell's acknowledgment of April 22"),
          formed(
            "Contract formed, without the added term",
            "Norrell's acknowledgment is still an acceptance, so a contract was formed. But a clause disclaiming the implied warranty of merchantability is a material alteration, which does not become part of the contract unless Tillery agrees to it, even though Tillery did not object.",
          ),
        ],
      ]),
    ],
  },

  /* ======================================================================== */
  {
    kind: "tbs",
    id: "TBS-REG-00015",
    title: "Contract performance and discharge: reviewing a memo on disputed contracts",
    blueprint: "II-B-2",
    skill: "Application",
    reference: "/reg/business-law/contracts",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "status-notes",
        "Contract Status Notes",
        p("**Ardent Conference Centers Inc.**\n**Status of contracts in dispute, July 10, 2026**\nPrepared by the legal assistant"),
        table(
          ["Matter", "Facts"],
          [
            [
              "Linden Street building",
              "On March 2, Ardent agreed to buy the Linden Street building from Corliss Properties for $2,400,000. The contract says that Ardent's obligation to buy \"is conditioned on Ardent's obtaining, by June 30, 2026, a bank loan of at least $1,800,000.\" Ardent applied in good faith to three banks, and all three had declined by June 25. Corliss demands that Ardent close.",
            ],
            [
              "Hall B renovation",
              "Brookfield Builders renovated Hall B for $600,000 and finished on schedule in May. The contract specified Lumicor lighting fixtures. Brookfield installed Veltra fixtures, which are of the same quality, brightness and value; replacing them would cost $45,000. Ardent has paid nothing and says it owes nothing.",
            ],
            [
              "Banquet chairs",
              "Midland Seating contracted to sell Ardent 400 banquet chairs in charcoal gray for $36,000, for delivery by August 15. On July 6, Midland delivered 400 chairs in slate blue. Ardent has not yet decided what to do.",
            ],
            [
              "Keynote speaker",
              "Dr. Lena Ostrova agreed to give the keynote address at Ardent's September 10 conference for a fee of $25,000, payable after the address. She died on June 20. Ardent has spent $8,000 on advertising to announce a new speaker.",
            ],
            [
              "Tablecloths",
              "In January, Coastline Textiles agreed to sell Ardent 2,000 tablecloths at a fixed price, for delivery on August 1. Cotton prices have since risen, and Coastline's cost to make the tablecloths is now 20% higher. Coastline says it is excused from delivering.",
            ],
            [
              "Harlow Catering",
              "Harlow owed Ardent $40,000 of past-due rent for kitchen space, an amount it does not dispute. On May 1, Ardent agreed to accept, in full satisfaction of the debt, a convection oven and a dishwasher worth $35,000, to be delivered by June 15. Harlow has delivered nothing.",
            ],
            [
              "Security services",
              "Pinecrest Security has a two-year contract to guard Ardent's centers. In April, without asking Ardent, Pinecrest transferred its duties under the contract to Sentinel Guard Services. Ardent has never agreed to release Pinecrest. Sentinel's guards have repeatedly left their posts, and a $12,000 projector was stolen.",
            ],
            [
              "Audiovisual equipment",
              "In March, Brightside AV contracted to supply projectors and sound equipment for Ardent's October conference. On June 12, Brightside emailed Ardent that it \"will not supply any equipment for the October conference.\"",
            ],
          ],
          { widths: [170, null] },
        ),
        p("The chairs and the tablecloths are goods. The other contracts are for services or real estate."),
      ),
    ],
    body: [
      p(
        "Ardent Conference Centers Inc. operates conference centers. A staff accountant has drafted the memo below for the controller, who will use it to decide which contract disputes need to be disclosed or accrued in Ardent's financial statements. You have been asked to review the memo against the *Contract Status Notes* exhibit.",
      ),
      p(
        "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].",
      ),
      review(
        "memo",
        rfields(
          ["To:", "Controller, Ardent Conference Centers Inc."],
          ["From:", "Staff accountant"],
          ["Date:", "July 15, 2026"],
          ["Subject:", "Where Ardent stands on contracts in dispute (DRAFT)"],
        ),
        rp("I reviewed the legal assistant's status notes. My conclusions on each matter follow."),
        rp(
          "**Linden Street building.** ",
          segment(
            "linden",
            "Because no bank made the loan by June 30, the financing condition did not occur, so Ardent's duty to buy the building never arose, and Ardent need not close.",
            [
              "The financing clause is a condition subsequent, which can end Ardent's duty only after closing, so Ardent must close.",
              "Ardent bore the risk that no bank would lend, so it must close or pay Corliss damages.",
              "Because no bank made the loan, the contract is discharged by impossibility, and Ardent must pay Corliss its costs of preparing for the sale.",
            ],
            "original",
            "The loan was a condition precedent: Ardent's duty to buy arose only if it obtained the loan by June 30. Ardent applied in good faith, and every bank declined, so the condition failed and Ardent's duty never arose. The passage is right as written.",
          ),
        ),
        rp(
          "**Hall B renovation.** ",
          segment(
            "hall-b",
            "Because Brookfield did not install the fixtures the contract specified, it has not performed, and Ardent may refuse to pay anything for the renovation.",
            [
              "Brookfield substantially performed in good faith, so Ardent owes the $600,000 contract price, less any damages the substitution of fixtures caused.",
              "Brookfield breached the contract, so Ardent may cancel it, keep the renovation and pay only the $45,000 cost of replacing the fixtures.",
              "Under the perfect tender rule, Ardent may reject the renovation, and Brookfield may cure only by installing Lumicor fixtures.",
            ],
            "Brookfield substantially performed in good faith, so Ardent owes the $600,000 contract price, less any damages the substitution of fixtures caused.",
            "A renovation is a services contract under the common law, where substantial performance in good faith satisfies the contract. Fixtures of the same quality and value are a minor deviation, so Ardent must pay the price less damages for the defect. The perfect tender rule applies only to sales of goods.",
          ),
        ),
        rp(
          "**Banquet chairs.** ",
          segment(
            "chairs",
            "Because the chairs are otherwise as ordered, Midland has substantially performed, and Ardent must keep them and pay the price, less any damages for the wrong color.",
            [
              "Because the chairs do not conform to the contract, Ardent may reject all of them, but Midland may still cure by delivering charcoal gray chairs by August 15.",
              "Because the chairs do not conform to the contract, Ardent may reject all of them, and Midland has no right to deliver replacements.",
              "Ardent may reject the chairs only if the wrong color substantially impairs their value to Ardent.",
            ],
            "Because the chairs do not conform to the contract, Ardent may reject all of them, but Midland may still cure by delivering charcoal gray chairs by August 15.",
            "Chairs are goods, so the UCC's perfect tender rule applies: if goods fail to conform in any respect, the buyer may reject them. Because the time for delivery runs to August 15, Midland has the right to cure by notifying Ardent and delivering conforming chairs by then. The substantial impairment test applies to installment contracts and to revoking acceptance, not to a single delivery.",
          ),
        ),
        rp(
          "**Keynote speaker.** ",
          segment(
            "speaker",
            "Dr. Ostrova's estate must either provide a substitute speaker of similar reputation or pay Ardent's damages.",
            [
              "Dr. Ostrova's death made her performance impossible, so the contract is discharged, and neither party owes the other anything under it.",
              "Dr. Ostrova's death frustrated the purpose of the contract, so Ardent may cancel it but must pay half of her fee.",
              "Dr. Ostrova's estate owes Ardent the $8,000 it spent advertising a new speaker, but not the fee.",
            ],
            "Dr. Ostrova's death made her performance impossible, so the contract is discharged, and neither party owes the other anything under it.",
            "The death of a party to a personal services contract makes performance objectively impossible and discharges the contract. Her estate does not owe a substitute or damages, and Ardent owes no fee, since none was payable until after the address.",
          ),
          " ",
          segment(
            "punitive",
            "In addition, Ardent may recover punitive damages from the estate, because the cancellation embarrassed Ardent before its sponsors.",
            [
              "In addition, Ardent may recover punitive damages from the estate, but only up to the $25,000 fee.",
              "In addition, Ardent may recover from the estate the $8,000 it spent advertising a new speaker.",
            ],
            "delete",
            "A discharged contract gives Ardent no claim against the estate at all, so there is nothing to recover, punitive or otherwise. Punitive damages are not available for breach of contract in any case. Neither alternative is right, so the sentence should be deleted.",
          ),
        ),
        rp(
          "**Tablecloths.** ",
          segment(
            "tablecloths",
            "The 20% increase in Coastline's costs makes performance commercially impracticable, so Coastline is excused from delivering the tablecloths.",
            [
              "An increase in cost alone, even a large one, does not make performance commercially impracticable, so Coastline must deliver the tablecloths at the contract price.",
              "Coastline is excused from delivering if it gives Ardent written notice of the cost increase before August 1.",
              "The contract is discharged by frustration of purpose, because Coastline will no longer earn a profit on it.",
            ],
            "An increase in cost alone, even a large one, does not make performance commercially impracticable, so Coastline must deliver the tablecloths at the contract price.",
            "A seller is excused under UCC §2-615 only by an event whose nonoccurrence was a basic assumption of the contract. Rising material costs are the ordinary market risk a fixed-price seller takes on, so a 20% increase does not excuse Coastline. Frustration of purpose concerns the loss of a party's purpose, not of its profit.",
          ),
        ),
        rp(
          "**Harlow Catering.** ",
          segment(
            "harlow",
            "The May 1 agreement replaced the $40,000 debt, so Ardent's only claim is for delivery of the oven and dishwasher.",
            [
              "Because Harlow did not perform the May 1 accord, Ardent may sue either on the original $40,000 debt or on the accord.",
              "Because Harlow did not perform the May 1 accord, the $40,000 debt is discharged, and Ardent has no claim.",
              "Because the equipment was worth less than the debt, the May 1 agreement is void, and Ardent may claim only the $5,000 difference.",
            ],
            "Because Harlow did not perform the May 1 accord, Ardent may sue either on the original $40,000 debt or on the accord.",
            "Ardent agreed to accept the equipment in satisfaction of the debt once it was delivered, which is an accord. An accord only suspends the original obligation; the satisfaction, delivery of the equipment, would have discharged it. Harlow never delivered, so Ardent may enforce either the $40,000 debt or the accord.",
          ),
        ),
        rp(
          "**Security services.** ",
          segment(
            "security",
            "Because Pinecrest delegated its duties to Sentinel, Pinecrest is no longer responsible for how the guarding is performed.",
            [
              "Pinecrest remains liable for Sentinel's poor performance, because Ardent never agreed to a novation releasing Pinecrest.",
              "The delegation is void, because duties under a services contract can never be delegated.",
              "Only Sentinel is liable for the guarding, because Ardent did not object to the delegation.",
            ],
            "Pinecrest remains liable for Sentinel's poor performance, because Ardent never agreed to a novation releasing Pinecrest.",
            "A party that delegates its duties stays liable if the delegate fails to perform, unless the other party agrees to a novation substituting the delegate and releasing it. Ardent never released Pinecrest, so Pinecrest answers for Sentinel's failures.",
          ),
        ),
        rp(
          "**Audiovisual equipment.** ",
          segment(
            "audiovisual",
            "Brightside's email is an anticipatory repudiation, so Ardent may treat the contract as breached now, without waiting until October, and arrange other equipment.",
            [
              "Brightside's email has no legal effect until October, so Ardent must wait until the conference to sue.",
              "Brightside's email is an anticipatory repudiation, but Ardent may sue only after demanding adequate assurance in writing and waiting 30 days.",
            ],
            "original",
            "A clear statement, before performance is due, that a party will not perform is an anticipatory repudiation. The other party may treat it as a breach at once and sue, and arranging substitute equipment is a sensible way to limit its losses. A demand for assurance is for reasonable insecurity, not a clear refusal. The passage is right as written.",
          ),
        ),
      ),
    ],
  },

  /* ======================================================================== */
  {
    kind: "tbs",
    id: "TBS-REG-00016",
    title: "Breach of contract: computing damages, mitigation and specific performance",
    blueprint: "II-B-3",
    skill: "Application",
    reference: "/reg/business-law/contracts",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "contracts",
        "Breached Contracts",
        p("**Marlow Fixtures Inc.**\n**Contracts breached in the first half of 2026**\nPrepared by the controller"),
        table(
          ["Contract", "Terms", "What happened"],
          [
            [
              "1. Danforth Metals (Marlow buys aluminum tubing)",
              "2,000 lengths of tubing at $12.00 each ($24,000), to be delivered to Marlow's plant on March 2, with Danforth paying the freight.",
              "On March 2, Danforth told Marlow it would not deliver. The market price of the tubing that day was $13.00 a length. On March 4, Marlow bought 2,000 lengths of the same tubing from another supplier for $13.50 each ($27,000) and paid $600 to have them shipped to its plant.",
            ],
            [
              "2. Hadley Builders (Marlow sells fixtures)",
              "500 ceiling fixtures at $80 each ($40,000), to be delivered to Hadley's site, with Marlow paying the freight.",
              "On April 9, before Marlow shipped the fixtures, Hadley wrongfully told Marlow that it would not accept them, though they conformed to the contract. On that date their market price was $72 each. After notifying Hadley, Marlow resold them in a commercially reasonable private sale on April 30 for $34,500, paying the broker a $900 commission. Because of the resale, Marlow did not incur the $400 of freight it would have paid to deliver to Hadley.",
            ],
            [
              "3. Ostrander Machine Services (repair services for Marlow)",
              "Rebuild Marlow's stamping press for $30,000 by March 1, under a contract signed January 20. The contract states that Marlow needs the press to fill its pending order for Sterling Medical Center.",
              "Ostrander finished on March 21, 20 days late, and Marlow has paid the $30,000. To fill the Sterling order, Marlow rented a substitute press for the 20 days at $250 a day. The rented press could not also handle a rush order under a contract that Marlow signed with Quarry Homes on February 10, which Ostrander never knew about, so Marlow lost a $7,500 early-completion bonus from Quarry.",
            ],
            [
              "4. Bayview Hotel Partners (Marlow sells lobby fixtures)",
              "Fixtures for $96,000, delivered by June 1. If delivery is late, Marlow will pay \"$750 for each day of delay.\"",
              "Marlow delivered on June 13, 12 days late. When the contract was signed, the parties could not measure what a delay would cost Bayview's new hotel, and $750 a day was their reasonable estimate of the loss. Bayview's actual loss from the delay proved to be $5,200.",
            ],
            [
              "5. Kessler Roofing (roofing services for Marlow)",
              "Replace the roof of Marlow's plant for $48,000.",
              "Kessler repudiated the contract on April 2, before starting work. Marlow received two bids to do the work to the same specifications and schedule: $53,500 from Apex Roofing and $61,000 from Summit Roofing. Marlow hired Summit, whose owner is a friend of Marlow's president, and paid it $61,000.",
            ],
          ],
          { widths: [170, 230, null] },
        ),
        p("Contracts 1, 2 and 4 are for the sale of goods. Contracts 3 and 5 are for services."),
      ),
      exhibit(
        "counsel-memo",
        "Memo from General Counsel",
        fields(
          ["To:", "Controller"],
          ["From:", "General Counsel"],
          ["Date:", "July 8, 2026"],
          ["Subject:", "Lawsuits we may bring"],
        ),
        p("Four other parties have refused to perform their contracts with Marlow. Marlow would like each of them ordered to perform:"),
        ol(
          "**Delgado Family Trust** agreed to sell Marlow the two-acre lot next to our plant for $310,000 and now refuses to close.",
          "**Corinne Vale**, a collector, agreed to sell Marlow an original 1925 brass chandelier, the only one of its design ever made, for our showroom at $42,000. She now refuses to deliver it.",
          "**Inez Calloway**, a lighting designer, agreed to design our new product line for a fee of $60,000 and now refuses to do the work.",
          "**Voss Electronics** agreed to sell Marlow 10,000 standard LED drivers for $85,000 and repudiated the contract. Identical drivers are readily available from several other suppliers.",
        ),
      ),
    ],
    body: [
      p(
        "Marlow Fixtures Inc. manufactures commercial lighting fixtures. Several contracts between Marlow and other parties were breached in the first half of 2026, and the controller must estimate the gains and losses to record for them. You have been asked to determine the damages under each contract and the remedies Marlow can seek in court.",
      ),
      p(
        "**Part 1.** Using the *Breached Contracts* exhibit, enter in column B the amount of damages for each contract in column A. Enter whole numbers. If no damages are recoverable, enter a zero.",
      ),
      grid("damages", [560, 260], [
        [head("Contract"), head("Damages ($)")],
        [
          cell("1. The amount Marlow may recover from Danforth Metals"),
          num(
            3600,
            "A buyer that covers in good faith and without unreasonable delay recovers the cover price minus the contract price, plus incidental damages: $27,000 - $24,000 = $3,000, plus the $600 of freight that Danforth would have paid, $3,600. The market price of $13.00 does not matter once the buyer has covered.",
          ),
        ],
        [
          cell("2. The amount Marlow may recover from Hadley Builders"),
          num(
            6000,
            "A seller that resells in a commercially reasonable way recovers the contract price minus the resale price, plus incidental damages, minus expenses saved: $40,000 - $34,500 + $900 - $400 = $6,000. Using the $72 market price instead of the actual resale gives the wrong measure.",
          ),
        ],
        [
          cell("3. The amount Marlow may recover from Ostrander Machine Services"),
          num(
            5000,
            "Consequential damages are recoverable only if they were reasonably foreseeable when the contract was made. Ostrander knew Marlow needed the press for the Sterling order, so the substitute press is recoverable: 20 days × $250 = $5,000. Ostrander knew nothing of the Quarry contract, which was signed after the repair contract, so the lost $7,500 bonus is not.",
          ),
        ],
        [
          cell("4. The amount Marlow owes Bayview Hotel Partners for the late delivery"),
          num(
            9000,
            "A liquidated damages clause is enforceable when the harm was hard to estimate and the amount is reasonable, as $750 a day was here. The clause then fixes the damages, whatever the actual loss: 12 days × $750 = $9,000, not the $5,200 Bayview actually lost.",
          ),
        ],
        [
          cell("5. The amount Marlow may recover from Kessler Roofing"),
          num(
            5500,
            "The injured party must mitigate and cannot recover a loss it could reasonably have avoided. Apex would have done the same work for $53,500, so Marlow recovers $53,500 - $48,000 = $5,500. The extra $7,500 it chose to pay Summit, for a reason unrelated to the work, is not recoverable.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Using the *Memo from General Counsel* exhibit, select in column B whether a court may order specific performance of each contract in column A. " +
          ANY_TIMES,
      ),
      grid("specific", [460, 360], [
        [head("Contract"), head("Specific performance")],
        [
          cell("Delgado Family Trust: the lot next to the plant"),
          specific(
            "Available: the subject matter is unique",
            "Every parcel of land is treated as unique, so money damages are inadequate and a buyer of land may obtain specific performance.",
          ),
        ],
        [
          cell("Corinne Vale: the 1925 brass chandelier"),
          specific(
            "Available: the subject matter is unique",
            "The chandelier is one of a kind, so Marlow cannot buy a substitute with money damages. A court may order specific performance of a contract for unique goods.",
          ),
        ],
        [
          cell("Inez Calloway: design of the new product line"),
          specific(
            "Not available: the contract is for personal services",
            "Courts will not order a person to perform personal services, even when the services are unusual. Marlow's remedy against Calloway is damages, for example the extra cost of hiring another designer.",
          ),
        ],
        [
          cell("Voss Electronics: 10,000 LED drivers"),
          specific(
            "Not available: money damages are adequate",
            "Standard drivers are readily available elsewhere, so Marlow can cover and recover the difference in price. Specific performance is available only when money damages are inadequate, and the other party's bad faith does not change that.",
          ),
        ],
      ]),
    ],
  },

  /* ======================================================================== */
  {
    kind: "tbs",
    id: "TBS-REG-00017",
    title: "Suretyship: co-sureties, contribution and the surety's defenses",
    blueprint: "II-C",
    skill: "Application",
    reference: "/reg/business-law/debtor-creditor-relationships",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "agreement",
        "Suretyship Agreement",
        p("**Suretyship agreement, Westbrook National Bank**\nLoan of $360,000 to Halberd Manufacturing Inc., dated March 1, 2025"),
        p(
          "Each of the undersigned, as surety, guarantees to Westbrook National Bank the payment of the loan, up to the amount stated beside the surety's name. As soon as Halberd defaults, the bank may demand payment from any one or more of the sureties, each up to that amount.",
        ),
        table(
          ["Surety", "Maximum amount guaranteed ($)", "Signature"],
          [
            ["Lena Ames", "360,000", "/s/ Lena Ames"],
            ["Victor Baird", "240,000", "/s/ Victor Baird"],
            ["Ruth Corwin", "120,000", "/s/ Ruth Corwin"],
          ],
          { widths: [null, 220, 180], align: ["left", "right", "left"] },
        ),
      ),
      exhibit(
        "loan-memo",
        "Loan Officer's Memo",
        fields(
          ["To:", "Credit committee, Westbrook National Bank"],
          ["From:", "Commercial loan officer"],
          ["Date:", "July 20, 2026"],
          ["Subject:", "Collection of defaulted loans"],
        ),
        p(
          "**Halberd Manufacturing Inc.** On February 10, 2026, at Ruth Corwin's request, we released her from the suretyship agreement. She paid nothing for the release, and we did not ask Lena Ames or Victor Baird. Halberd defaulted on June 1, 2026, owing $300,000 of principal; ignore interest. Halberd has stopped operating and has no assets. We intend to collect as much as we can from the remaining sureties.",
        ),
        p(
          "**Jett Signs Inc.** Jett's $60,000 loan is guaranteed by Paul Sloane as surety and was also secured by a perfected security interest in Jett's bucket truck, worth $20,000. In April, at Jett's request and without Sloane's consent, we released our security interest so Jett could sell the truck, which it did. Jett then defaulted, owing the full $60,000; ignore interest.",
        ),
        p(
          "**Other surety files.** The status of five other defaulted loans is in the task. In each, the surety signed a written suretyship agreement for the full loan, and no surety was paid for signing.",
        ),
      ),
    ],
    body: [
      p(
        "Westbrook National Bank, a commercial lender, is collecting several defaulted loans from the sureties who guaranteed them. You are on the team auditing the bank's allowance for loan losses at June 30, 2026, and have been asked to determine what the bank can collect from each surety.",
      ),
      p(
        "**Part 1.** Using the exhibits above, enter the amounts below. Enter whole numbers. If an amount is zero, enter a zero.",
      ),
      grid("cosureties", [560, 260], [
        [head("Item"), head("Amount ($)")],
        [
          cell("The most the bank can collect from Ames and Baird, together, on the Halberd loan"),
          num(
            250000,
            "Co-sureties share a loss in proportion to the amounts they guaranteed: $360,000, $240,000 and $120,000 of a $720,000 total, or 1/2, 1/3 and 1/6. Corwin's share of the $300,000 debt was $300,000 × 1/6 = $50,000. Releasing her without the others' consent releases them to that extent: $300,000 - $50,000 = $250,000.",
          ),
        ],
        [
          cell("Ames pays the bank $250,000 on the Halberd loan. The amount Ames may recover from Baird"),
          num(
            100000,
            "A co-surety that pays more than its share recovers the excess from the others by contribution. Baird's share is $300,000 × $240,000 / $720,000 = $100,000, so Ames recovers $100,000 and bears $150,000 herself, her own one-half share.",
          ),
        ],
        [
          cell("The most the bank can collect from Sloane on the Jett loan"),
          num(
            40000,
            "A creditor that releases or impairs collateral without the surety's consent releases the surety to the extent of the collateral's value, because the surety loses its right to be subrogated to it: $60,000 - $20,000 = $40,000.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Each fact in column A concerns a different defaulted loan. Select in column B the effect of the fact on the surety's obligation to the bank. " +
          ANY_TIMES,
      ),
      grid("defenses", [520, 300], [
        [head("Fact"), head("Effect on the surety")],
        [
          cell("Kemp is surety for Lyle Paving's $50,000 loan. Lyle Paving has filed a Chapter 7 bankruptcy petition and will not pay."),
          surety(
            "Remains liable for the full debt",
            "The debtor's bankruptcy or insolvency is exactly the risk a surety takes on. It is a defense personal to the debtor, not one the surety can use.",
          ),
        ],
        [
          cell("Ortega is surety for Fenn Bakery's $30,000 loan. When Fenn defaulted, the bank demanded payment from Ortega without first notifying her of the default or suing Fenn."),
          surety(
            "Remains liable for the full debt",
            "A surety is primarily liable, so the creditor may demand payment as soon as the debtor defaults, without notice to the surety and without first pursuing the debtor.",
          ),
        ],
        [
          cell("Pryor is surety for Gill Auto's $80,000 loan. Without Pryor's consent, the bank and Gill agreed to raise the interest rate from 7% to 11% and to extend the loan by two years."),
          surety(
            "Released from the obligation",
            "A material modification of the debtor's obligation without the surety's consent releases an uncompensated surety entirely. Pryor was not paid to sign, and a higher rate and a longer term are material changes that increase the risk.",
          ),
        ],
        [
          cell("Quinn is surety for Hale Farms' $45,000 loan. To get Quinn to sign, the bank's loan officer told him that Hale had no other debts, knowing that Hale was in default on two other loans."),
          surety(
            "Released from the obligation",
            "Fraud by the creditor that induces the surety to sign is a defense the surety can raise, so Quinn may avoid his obligation.",
          ),
        ],
        [
          cell("Reyes is surety for Ibsen Tools' $25,000 loan. To get Reyes to sign, Ibsen's owner lied to him about Ibsen's profits. The bank knew nothing of the lie."),
          surety(
            "Remains liable for the full debt",
            "Fraud by the debtor on the surety is not a defense against the creditor unless the creditor knew of it. The bank did not, so Reyes remains liable and must look to Ibsen.",
          ),
        ],
        [
          cell("Sloane is surety for Jett Signs' $60,000 loan (see the *Loan Officer's Memo*)."),
          surety(
            "Obligation reduced, but not ended",
            "Releasing collateral without the surety's consent releases the surety only to the extent of the collateral's value, $20,000. Sloane remains liable for the other $40,000.",
          ),
        ],
      ]),
    ],
  },

  /* ======================================================================== */
  {
    kind: "tbs",
    id: "TBS-REG-00018",
    title: "Secured transactions: classifying collateral, priority and disposition after default",
    blueprint: "II-C",
    skill: "Application",
    reference: "/reg/business-law/debtor-creditor-relationships",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "search",
        "Secured Parties Summary",
        p("**Pemberton Office Supply Inc.**\n**Secured parties, from the loan files and a search of the state's UCC filings, October 15, 2026**"),
        table(
          ["Secured party", "Transaction", "Collateral described in the signed security agreement", "Financing statement filed"],
          [
            [
              "Delmar Capital LLC",
              "Loan of $50,000, January 15, 2026",
              "All equipment that Pemberton now owns",
              "None",
            ],
            [
              "First Harbor Bank",
              "Loan of $200,000, February 1, 2026",
              "All inventory and equipment, now owned or later acquired, and their proceeds",
              "February 10, 2026",
            ],
            [
              "Ridgeway Furniture Mfg.",
              "Sale on credit of 40 executive desks for $24,000; delivered May 3, 2026",
              "The 40 desks sold to Pemberton",
              "April 25, 2026",
            ],
            [
              "Ventro Business Machines",
              "Sale on credit of a copier for $18,000; delivered June 5, 2026",
              "The copier sold to Pemberton",
              "June 20, 2026",
            ],
          ],
          { widths: [150, 200, null, 130] },
        ),
        p(
          "On April 28, 2026, First Harbor Bank received a signed notice from Ridgeway stating that Ridgeway expected to acquire a purchase money security interest in the 40 desks, which it described. Each security agreement was signed on the date of the loan or sale.",
        ),
      ),
      exhibit(
        "notes",
        "Controller's Notes",
        p("**Pemberton Office Supply Inc.**\n**Notes for First Harbor Bank's collateral review, October 15, 2026**"),
        ul(
          "Pemberton sells office furniture from its showroom and warehouse to businesses and households.",
          "The 40 Ridgeway desks were held in the warehouse for sale. Pemberton sold eight of them to customers for cash during the summer.",
          "The Ventro copier has been used in Pemberton's billing office since June 5.",
          "Pemberton has used the same forklift in its warehouse since 2024.",
          "On July 2, Pemberton sold a desk to Nadia Okafor, a retired teacher, for use in her home, for $1,800 on credit. Okafor signed a security agreement giving Pemberton a security interest in the desk. Pemberton did not file a financing statement. On August 20, Okafor sold the desk for $1,200 to her neighbor, Leo Brandt, for his daughter's bedroom. Brandt did not know that Okafor still owed Pemberton for it.",
          "On September 1, Pemberton defaulted on all of its secured debts. The balances owed were: First Harbor Bank, $185,000; Ridgeway, $19,500; Ventro, $14,000; Delmar, $50,000.",
          "On September 12, Ridgeway peacefully repossessed the 32 desks still in the warehouse. After notice to Pemberton, it sold them on October 3 in a commercially reasonable private sale for $15,000 and spent $1,000 on repossessing and selling them.",
          "On September 15, Ventro peacefully repossessed the copier. After notice to Pemberton and First Harbor, it sold the copier on October 10 at a commercially reasonable public auction for $16,500 and spent $1,200 on repossessing and selling it. Before Ventro distributed the proceeds, First Harbor sent Ventro a signed demand for any proceeds remaining after Ventro's debt was paid.",
        ),
      ),
    ],
    body: [
      p(
        "Pemberton Office Supply Inc. is in default on its secured debts. First Harbor Bank, which lent Pemberton $200,000, has engaged your firm to help it understand its position under Article 9 of the Uniform Commercial Code before it decides how to collect what it is owed.",
      ),
      p(
        "**Part 1.** Select in column B how Article 9 classifies each item of collateral in column A, in the hands of the person named. " + ANY_TIMES,
      ),
      grid("classes", [520, 300], [
        [head("Collateral"), head("Classification")],
        [
          cell("The Ridgeway desks, while Pemberton held them in its warehouse"),
          classify(
            "Inventory",
            "Goods a debtor holds for sale or lease are inventory, whatever kind of goods they are. Pemberton held the desks for sale to its customers.",
          ),
        ],
        [
          cell("The Ventro copier, in Pemberton's hands"),
          classify(
            "Equipment",
            "Pemberton uses the copier in its own billing office and does not hold it for sale, so it is equipment, the class for goods used in a business that are not inventory or farm products.",
          ),
        ],
        [
          cell("The desk that Pemberton sold to Okafor, in Okafor's hands"),
          classify(
            "Consumer goods",
            "Collateral is classified by how the debtor uses it. Okafor bought the desk for her home, mainly for personal or household use, so in her hands it is consumer goods, though the same desk was inventory to Pemberton.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Select in column B the party whose claim to each item of collateral in column A has first priority. If a buyer owns the item free of every security interest, select that option. " +
          ANY_TIMES,
      ),
      grid("priority", [520, 300], [
        [head("Collateral"), head("First priority")],
        [
          cell("The 32 Ridgeway desks in Pemberton's warehouse on September 1"),
          priority(
            "Ridgeway Furniture Mfg.",
            "First Harbor filed first, and its after-acquired property clause reached the desks. But a purchase money security interest in inventory beats an earlier perfected interest if it is perfected when the debtor receives the goods and the earlier filer is notified. Ridgeway filed on April 25, and First Harbor received its notice on April 28, both before delivery on May 3.",
          ),
        ],
        [
          cell("The copier on September 1"),
          priority(
            "Ventro Business Machines",
            "First Harbor's after-acquired property clause also reached the copier. A purchase money security interest in equipment beats an earlier perfected interest if it is perfected within 20 days after the debtor receives the goods. Ventro filed on June 20, 15 days after delivery on June 5.",
          ),
        ],
        [
          cell("The forklift on September 1"),
          priority(
            "First Harbor Bank",
            "Delmar's interest attached first, on January 15, but Delmar never filed, so it is unperfected. First Harbor perfected by filing on February 10. A perfected interest beats an unperfected one, whichever attached first.",
          ),
        ],
        [
          cell("The desk that Okafor sold to Brandt"),
          priority(
            "The buyer, free of every security interest",
            "Okafor bought from Pemberton in the ordinary course of business, so she took free of First Harbor's interest. Pemberton's purchase money interest in consumer goods was perfected automatically, but a consumer who buys consumer goods from a consumer for personal use, for value and without knowing of the interest, takes free of it unless the secured party filed. Pemberton did not file.",
          ),
        ],
      ]),
      p(
        "**Part 3.** Using the *Controller's Notes* exhibit, enter the amounts below. Enter whole numbers. If an amount is zero, enter a zero.",
      ),
      grid("proceeds", [560, 260], [
        [head("Item"), head("Amount ($)")],
        [
          cell("The amount of the copier sale proceeds that Ventro must pay to First Harbor Bank"),
          num(
            1300,
            "Proceeds of a disposition pay, in order, the expenses of repossession and sale, the debt of the secured party that sold, and then a subordinate secured party that sent a signed demand before distribution: $16,500 - $1,200 - $14,000 = $1,300, all of it to First Harbor, which is owed far more. Nothing is left for Pemberton.",
          ),
        ],
        [
          cell("The deficiency that Pemberton owes Ridgeway after the sale of the desks"),
          num(
            5500,
            "The sale proceeds first cover Ridgeway's $1,000 of expenses, leaving $14,000 for the debt. The debtor owes any deficiency: $19,500 - ($15,000 - $1,000) = $5,500.",
          ),
        ],
      ]),
    ],
  },

  /* ======================================================================== */
  {
    kind: "tbs",
    id: "TBS-REG-00019",
    title: "Bankruptcy: avoidable transfers and distribution in a Chapter 7 liquidation",
    blueprint: "II-D",
    skill: "Application",
    reference: "/reg/business-law/debtor-creditor-relationships",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "priorities",
        "Excerpt: Bankruptcy Priorities",
        p("**Bankruptcy Code, 11 U.S.C. §507(a), in summary, for cases filed on or after April 1, 2025**"),
        p(
          "After secured creditors are paid from their collateral, unsecured claims are paid in the order below. Each class is paid in full before the next class receives anything, and the claims within a class share pro rata if there is not enough to pay them all. Any part of a claim above a dollar limit is a general unsecured claim.",
        ),
        table(
          ["Priority", "Claim"],
          [
            ["(a)(1)", "Domestic support obligations"],
            ["(a)(2)", "Administrative expenses of the case, including the trustee's fees and the fees of professionals the trustee employs"],
            ["(a)(3)", "In an involuntary case, claims arising in the ordinary course of business after the filing and before the order for relief"],
            [
              "(a)(4)",
              "Wages, salaries and commissions earned within 180 days before the earlier of the filing of the petition or the date the debtor's business stopped, up to $17,150 for each individual",
            ],
            ["(a)(5)", "Contributions to employee benefit plans for services rendered within the same 180 days, subject to a limit"],
            [
              "(a)(7)",
              "Deposits of money by individuals for the purchase, lease or rental of property, or the purchase of services, for their personal, family or household use, that were not delivered or provided, up to $3,800 for each individual",
            ],
            [
              "(a)(8)",
              "Certain taxes owed to governments, including income taxes for a tax year ending on or before the filing date for which a return was last due within 3 years before the filing",
            ],
            ["None", "General unsecured claims, paid pro rata"],
          ],
          { widths: [90, null] },
        ),
      ),
      exhibit(
        "trustee-report",
        "Trustee's Report",
        p("**In re Lowell Kitchen Supply Inc., Chapter 7**\n**Trustee's report on assets and claims, November 30, 2026**"),
        p(
          "Lowell, a corporation that sold kitchen equipment and installed custom kitchens, filed a voluntary Chapter 7 petition on September 14, 2026, and stopped doing business that day. There are no domestic support claims, no gap claims and no claims for employee benefit plan contributions.",
        ),
        p(
          "**Assets.** Granger Bank holds a perfected security interest in Lowell's warehouse equipment, which I sold for $110,000 after selling costs; the full $110,000 was paid to Granger Bank. After selling all of Lowell's other assets and recovering every transfer that can be avoided, the estate holds **$126,850** of cash to distribute to unsecured claims.",
        ),
        table(
          ["Claimant", "Allowed claim", "Amount ($)"],
          [
            ["Granger Bank", "Loan secured by the warehouse equipment", "150,000"],
            ["Trustee and trustee's accountants", "Commission and fees for administering the estate", "26,000"],
            ["Maria Chen, installer", "Wages earned July 1 to September 14, 2026", "9,400"],
            ["Rob Ellis, sales manager", "Commissions earned June 1 to September 14, 2026", "21,150"],
            ["Tom Fisk, former estimator", "Wages earned in January 2026, before he left Lowell", "6,000"],
            ["Hannah Ross", "Deposit for a custom kitchen for her home, never installed", "5,000"],
            ["Ken Ibarra", "Deposit for appliances for his home, never delivered", "2,500"],
            ["Coral Bay Restaurant LLC", "Deposit for kitchen equipment for its restaurant, never delivered", "8,000"],
            ["Internal Revenue Service", "Federal income tax for 2025 (return due April 15, 2026)", "18,000"],
            ["All other claimants", "General unsecured claims of suppliers and others, including the claims of those whose transfers the trustee recovered", "140,800"],
          ],
          { widths: [210, null, 110], align: ["left", "left", "right"] },
        ),
      ),
      exhibit(
        "transfers",
        "Trustee's Notes on Transfers",
        p("**In re Lowell Kitchen Supply Inc.**\n**Transfers made before the petition, under review**"),
        p("Lowell was insolvent throughout the two years before it filed its petition on September 14, 2026."),
        table(
          ["Date", "Transfer"],
          [
            [
              "March 20, 2025",
              "Lowell sold a delivery truck worth $40,000 to the brother-in-law of Lowell's president for $5,000.",
            ],
            [
              "May 20, 2026",
              "Lowell repaid a $60,000 unsecured loan that its president had made to it in 2024.",
            ],
            [
              "June 30, 2026",
              "Lowell paid $10,000 on its van loan from Pacific Auto Finance, which held a perfected security interest in a van worth $40,000. The loan balance was $28,000 before the payment.",
            ],
            [
              "July 30, 2026",
              "After Brennan Appliance threatened to sue, Lowell paid it $45,000 in one payment on unsecured invoices that were more than seven months overdue. Lowell had always paid Brennan within 30 days before 2026.",
            ],
            [
              "August 25, 2026",
              "Lowell paid Hollis Steel $12,000 in cash for steel shelving that Hollis delivered that day.",
            ],
          ],
          { widths: [140, null] },
        ),
      ),
    ],
    body: [
      p(
        "Lowell Kitchen Supply Inc. is being liquidated under Chapter 7 of the Bankruptcy Code. Your firm has been engaged by the trustee to help prepare the final distribution to creditors.",
      ),
      p(
        "**Part 1.** Using the *Trustee's Notes on Transfers* exhibit, select in column B whether the trustee can recover each transfer in column A. " + ANY_TIMES,
      ),
      grid("avoidance", [520, 300], [
        [head("Transfer"), head("Can the trustee recover it?")],
        [
          cell("The sale of the truck to the president's brother-in-law, March 20, 2025"),
          transfer(
            "Recoverable as a fraudulent transfer",
            "A transfer made within 2 years before filing, for less than reasonably equivalent value while the debtor was insolvent, is a fraudulent transfer. $5,000 for a $40,000 truck, about 18 months before filing, qualifies. It is too early to be a preference even for an insider.",
          ),
        ],
        [
          cell("The repayment of the president's loan, May 20, 2026"),
          transfer(
            "Recoverable as a preference",
            "The president is an insider, so the look-back period for preferences is one year, not 90 days. The payment was on an existing unsecured debt, made while Lowell was insolvent, about four months before filing, and gave the president more than he would receive in the liquidation.",
          ),
        ],
        [
          cell("The payment to Pacific Auto Finance, June 30, 2026"),
          transfer(
            "Not recoverable",
            "Pacific was fully secured: its $28,000 loan was backed by a $40,000 van. A payment to a fully secured creditor gives it no more than it would receive from its collateral in a Chapter 7 case, so it is not a preference.",
          ),
        ],
        [
          cell("The payment to Brennan Appliance, July 30, 2026"),
          transfer(
            "Recoverable as a preference",
            "The payment was on an existing unsecured debt, made within 90 days before filing (46 days) while Lowell was insolvent, and it paid Brennan in full when general creditors will receive far less. A lump-sum catch-up on long-overdue invoices under threat of suit is not an ordinary-course payment.",
          ),
        ],
        [
          cell("The payment to Hollis Steel, August 25, 2026"),
          transfer(
            "Not recoverable",
            "Paying cash for goods when they are delivered is a contemporaneous exchange for new value, not a payment on an existing debt, so it is not a preference even though it fell within 90 days of filing.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Using the *Trustee's Report* and *Excerpt: Bankruptcy Priorities* exhibits, enter in column B the total amount each claimant in column A will receive from the estate, including any amount paid from collateral. Enter whole numbers. If a claimant will receive nothing, enter a zero.",
      ),
      grid("distribution", [560, 260], [
        [head("Claimant"), head("Total distribution ($)")],
        [
          cell("Granger Bank"),
          num(
            120000,
            "Granger is paid $110,000 from its collateral, and the $40,000 shortfall is a general unsecured claim. The priority claims total $26,000 + $9,400 + $17,150 + $3,800 + $2,500 + $18,000 = $76,850, leaving $126,850 - $76,850 = $50,000 for general claims of $40,000 + $4,000 + $6,000 + $1,200 + $8,000 + $140,800 = $200,000, a 25% dividend. Granger receives $110,000 + 25% × $40,000 = $120,000.",
          ),
        ],
        [
          cell("Rob Ellis"),
          num(
            18150,
            "His commissions were earned within 180 days before filing, so $17,150, the limit per individual, has fourth priority and is paid in full. The other $21,150 - $17,150 = $4,000 is a general claim that receives 25%, or $1,000: $17,150 + $1,000 = $18,150.",
          ),
        ],
        [
          cell("Tom Fisk"),
          num(
            1500,
            "The 180-day period began on March 18, 2026, so wages earned in January have no priority. His $6,000 is a general unsecured claim and receives 25%: $1,500.",
          ),
        ],
        [
          cell("Hannah Ross"),
          num(
            4100,
            "A deposit by an individual for household goods or services never provided has priority up to $3,800. The other $1,200 is a general claim that receives 25%, or $300: $3,800 + $300 = $4,100.",
          ),
        ],
        [
          cell("Coral Bay Restaurant LLC"),
          num(
            2000,
            "The deposit priority covers only individuals buying for personal, family or household use. A restaurant's deposit for business equipment is a general unsecured claim and receives 25% of $8,000: $2,000.",
          ),
        ],
      ]),
    ],
  },

  /* ======================================================================== */
  {
    kind: "tbs",
    id: "TBS-REG-00020",
    title: "Business structures: choice of entity, owners' liability and authority, and winding up",
    blueprint: "II-E-2",
    skill: "Application",
    reference: "/reg/business-law/business-structures",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "client-memo",
        "Memo from Engagement Partner",
        fields(
          ["To:", "Staff"],
          ["From:", "Engagement partner"],
          ["Date:", "January 19, 2027"],
          ["Subject:", "Questions from the Varga and Lund families"],
        ),
        p(
          "Ilse Varga and Tomas Lund own several businesses together, all organized in a state that has adopted the Revised Uniform Partnership Act (RUPA), the Revised Uniform Limited Partnership Act (RULPA) and the Revised Model Business Corporation Act (RMBCA). They have sent us these questions.",
        ),
        ol(
          "**Varga & Lund**, a general partnership of Varga, Lund and Ana Reyes, sells restaurant equipment. In August 2026, Lund ordered $32,000 of inventory from Kesley Supply, which knew nothing of the partnership agreement. Varga signed the partnership's name to a guarantee of her brother's personal car loan from Rexford Credit Union, without telling the other partners. The partnership also owes Arbor Leasing $90,000 of rent under a warehouse lease that Lund signed for it; the partnership's assets are used up, and Reyes, who never approved the lease, wants to know whether Arbor can come after her.",
          "**Cedar Ridge Storage LP** has filed its certificate of limited partnership. Lund is the general partner, and Mara Holt and Dev Patel are limited partners. Holt, who is not employed by Cedar Ridge, has taken over running the business from Lund: she sets prices, hires and fires staff, and signs Cedar Ridge's contracts herself. Granite Supply, believing from her conduct that she was a general partner, sold Cedar Ridge $16,000 of supplies on credit, which Cedar Ridge cannot pay.",
          "**Lund Kitchens Inc.** Before it was incorporated in March 2026, Varga, as promoter, signed a three-year showroom lease in the name of \"Lund Kitchens Inc., a corporation to be formed.\" After incorporation, the board adopted the lease. The landlord has never agreed to release Varga, and Lund Kitchens has now fallen behind on the rent. Separately, Lund Kitchens leases its warehouse from Paolo Ferrante, one of its five directors. Before the board voted, Ferrante disclosed his ownership and all the material terms and did not vote; the other four directors, none of whom has any interest in the warehouse, approved the lease. A shareholder wants to have the lease set aside.",
          "**A new restaurant.** The families plan to open a restaurant with Coastal Ventures Inc., a C corporation, as an investor. They want every owner to have limited liability, the business's income to pass through to its owners without an entity-level tax unless they elect otherwise, and Coastal to be able to own an interest directly.",
        ),
      ),
      exhibit(
        "partnership-agreement",
        "Partnership Agreement Excerpt",
        p("**Partnership Agreement of Varga & Lund**\n**Excerpt**"),
        p("**4.1 Profits and losses.** The partners share profits and losses equally."),
        p(
          "**6.2 Limit on purchases.** No partner may sign a purchase order or contract for more than $20,000 without the written consent of the other partners.",
        ),
        p("**6.3 Books.** The partnership's books are kept at its principal office, and every partner may inspect them."),
      ),
      exhibit(
        "cedar-ridge",
        "Cedar Ridge Capital Records",
        p("**Cedar Ridge Storage LP**\n**Partners' contributions, December 31, 2026**"),
        table(
          ["Partner", "Role", "Contribution promised ($)", "Contribution received ($)"],
          [
            ["Tomas Lund", "General partner", "30,000", "30,000"],
            ["Mara Holt", "Limited partner", "120,000", "90,000"],
            ["Dev Patel", "Limited partner", "60,000", "60,000"],
          ],
          { widths: [null, 150, 190, 190], align: ["left", "left", "right", "right"] },
        ),
        p(
          "No contribution has been returned. The partnership agreement says nothing about how profits and losses are shared. Cedar Ridge's net profit for 2026 is $54,000.",
        ),
      ),
      exhibit(
        "birch-lane",
        "Birch Lane Liquidation",
        p("**Birch Lane Partners**, a general partnership\n**Balance sheet at dissolution, September 30, 2026**"),
        table(
          ["", "Amount ($)"],
          [
            ["Cash", "25,000"],
            ["Other assets", "180,000"],
            ["**Total assets**", "**205,000**"],
            ["Liabilities to outside creditors", "60,000"],
            ["Loan payable to Luis Perez", "15,000"],
            ["Capital, Nina Owen", "80,000"],
            ["Capital, Luis Perez", "40,000"],
            ["Capital, Grace Quist", "10,000"],
            ["**Total liabilities and capital**", "**205,000**"],
          ],
          { widths: [null, 140], align: ["left", "right"] },
        ),
        p(
          "Owen, Perez and Quist share profits and losses 50%, 30% and 20% under their partnership agreement, and they agreed to dissolve on September 30, 2026. In October, the other assets were sold for $110,000. All three partners are personally solvent. No other gains, losses or expenses arose in winding up.",
        ),
      ),
    ],
    body: [
      p(
        "Your firm prepares the tax returns of several businesses owned by the Varga and Lund families and has been asked to help answer the families' questions about their businesses, described in the exhibits above.",
      ),
      p("**Part 1.** For each question in column A, select the best answer in column B."),
      grid("questions", [400, 420], [
        [head("Question"), head("Answer")],
        [
          cell("Is Varga & Lund bound by Lund's $32,000 order from Kesley Supply?"),
          pick(
            [
              "Yes, because the order was apparently in the ordinary course of the business and Kesley had no notice of the limit",
              "Yes, but only for $20,000, the most a partner may spend alone",
              "No, because Lund exceeded the limit in the partnership agreement",
              "No, because the other partners did not consent to the order in writing",
            ],
            "Yes, because the order was apparently in the ordinary course of the business and Kesley had no notice of the limit",
            "Under RUPA, a partner's act apparently for carrying on the partnership's business in the ordinary course binds the partnership unless the third party knew or had notice that the partner lacked authority. Buying inventory is ordinary for an equipment dealer, and Kesley knew nothing of section 6.2, so the partnership is bound for the full order; Lund is liable to the partnership for breaking the limit.",
          ),
        ],
        [
          cell("Is Varga & Lund bound by the guarantee that Varga signed for her brother's car loan?"),
          pick(
            [
              "Yes, because every partner is an agent of the partnership",
              "Yes, because Rexford Credit Union did not know of any limit on Varga's authority",
              "No, because guaranteeing another person's debt is outside the ordinary course of the business and was not authorized by the other partners",
              "No, because the guarantee was for less than $20,000",
            ],
            "No, because guaranteeing another person's debt is outside the ordinary course of the business and was not authorized by the other partners",
            "An act that is not apparently in the ordinary course of the partnership's business binds it only if the other partners actually authorized it. Guaranteeing a relative's personal loan has nothing to do with selling restaurant equipment, and the others were not even told, so the credit union's lack of notice does not help it.",
          ),
        ],
        [
          cell("Can Arbor Leasing hold Ana Reyes personally liable for the $90,000 of unpaid rent?"),
          pick(
            [
              "Yes, for the full $90,000, jointly and severally with the other partners",
              "Yes, but only for her one-third share, $30,000",
              "No, because she never approved the lease",
              "No, because a creditor of a partnership may look only to the partnership's assets",
            ],
            "Yes, for the full $90,000, jointly and severally with the other partners",
            "Signing a warehouse lease is in the ordinary course, so the partnership is bound, and every general partner is jointly and severally liable for its obligations without limit. RUPA makes a creditor go after the partnership's assets first, but those are used up. Reyes may then seek contribution from her partners under their equal sharing of losses.",
          ),
        ],
        [
          cell("Is Mara Holt personally liable to Granite Supply for the $16,000?"),
          pick(
            [
              "No, because a limited partner's liability is limited to her capital contribution",
              "No, because Cedar Ridge filed its certificate of limited partnership",
              "Yes, because she participated in control and Granite reasonably believed she was a general partner",
              "Yes, and she is also personally liable to every other creditor of Cedar Ridge",
            ],
            "Yes, because she participated in control and Granite reasonably believed she was a general partner",
            "Under RULPA, a limited partner who participates in control of the business can lose limited liability to a third party who transacts business with the partnership reasonably believing, from her conduct, that she is a general partner. Setting prices, hiring staff and signing the partnership's contracts is participating in control. It is not one of RULPA's safe harbors, such as working for the partnership as an employee, and Holt is not employed by Cedar Ridge. Granite relied on her conduct. The exposure runs only to creditors who held that belief, not to all creditors.",
          ),
        ],
        [
          cell("Who is liable to the landlord for the showroom rent owed by Lund Kitchens Inc.?"),
          pick(
            [
              "Lund Kitchens only, because its board adopted the lease",
              "Varga only, because Lund Kitchens did not exist when she signed",
              "Both Lund Kitchens and Varga",
              "Neither, because the lease was signed for a corporation that did not exist",
            ],
            "Both Lund Kitchens and Varga",
            "A promoter is personally liable on a contract she signs before the corporation exists. The corporation becomes liable when it adopts the contract, but adoption does not release the promoter; only a novation, which the landlord never agreed to, would.",
          ),
        ],
        [
          cell("Can the shareholder have the warehouse lease set aside because of Paolo Ferrante's interest in it?"),
          pick(
            [
              "Yes, because a director had a conflict of interest in the transaction",
              "Yes, unless the shareholders also approve the lease",
              "No, because a majority of the qualified directors approved it after Ferrante disclosed his interest and the material facts",
              "No, because the business judgment rule protects every decision of the board",
            ],
            "No, because a majority of the qualified directors approved it after Ferrante disclosed his interest and the material facts",
            "Under the RMBCA, a director's conflicting interest transaction cannot be set aside because of the director's interest if, among other ways, a majority of the qualified directors who voted approved it after full disclosure. Shareholder approval or fairness would also do, but one is enough. The business judgment rule itself does not protect a conflicted decision.",
          ),
        ],
        [
          cell("Which business structure meets all three of the families' goals for the new restaurant?"),
          pick(
            [
              "General partnership",
              "Limited partnership",
              "Limited liability company",
              "S corporation",
            ],
            "Limited liability company",
            "An LLC gives every member limited liability, is taxed as a partnership by default when it has more than one member, and may have a corporation as a member. A general partnership gives no owner limited liability, a limited partnership's general partner has unlimited liability, and an S corporation may not have a corporation as a shareholder.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Using the *Cedar Ridge Capital Records* and *Birch Lane Liquidation* exhibits, enter the amounts below. Enter whole numbers. If an amount is zero, enter a zero.",
      ),
      grid("amounts", [560, 260], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Mara Holt's share of Cedar Ridge's 2026 net profit"),
          num(
            27000,
            "When an LP agreement is silent, RULPA allocates profits in proportion to the contributions the partnership has received and not returned, not by promises or equally. Holt's $90,000 of the $180,000 received is one-half: $54,000 × $90,000 / $180,000 = $27,000.",
          ),
        ],
        [
          cell("The total amount Luis Perez receives in winding up Birch Lane, including repayment of his loan"),
          num(
            34000,
            "The $70,000 loss on the other assets ($180,000 - $110,000) is shared 50/30/20, so Perez's capital falls by $21,000 to $19,000. Creditors, including a partner who lent money, are paid before the partners' capital: Perez receives his $15,000 loan plus his $19,000 capital, $34,000.",
          ),
        ],
        [
          cell("The amount Grace Quist must contribute to Birch Lane"),
          num(
            4000,
            "Quist's 20% share of the $70,000 loss is $14,000, which turns her $10,000 capital account into a $4,000 deficit. A partner whose account ends in a deficit must contribute that amount, which goes to the partners with credit balances.",
          ),
        ],
      ]),
    ],
  },
];
