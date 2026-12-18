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

/** The instructions for every document review in this file. */
const REVISE =
  "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].";

/* ---- TBS-REG-00041 ------------------------------------------------------- */

const HOLDING = [
  "Runs from April 1, 2026, the date of the contribution",
  "Includes the period the contributor held the property",
  "Runs from July 15, 2026, when brewing operations began",
  "Is long-term regardless of how long it has run",
];
const holding = picker(HOLDING);

/* ---- TBS-REG-00042 ------------------------------------------------------- */

const ITEM_CLASS = [
  "Ordinary business income (loss)",
  "Separately stated on Schedule K",
  "Nondeductible expense",
  "Not an income or deduction item",
];
const classify = picker(ITEM_CLASS);

/* ---- TBS-REG-00043 ------------------------------------------------------- */

const GAIN_CHARACTER = [
  "Ordinary income",
  "Short-term capital gain",
  "Long-term capital gain",
  "Section 1231 gain",
];

/* ---- TBS-REG-00047 ------------------------------------------------------- */

const ELECTION_DATES = [
  "The first day of its 2026 tax year",
  "The date Form 2553 was filed",
  "January 1, 2027",
  "No date: the corporation is not eligible",
];

const TERMINATION_DATES = [
  "The election does not end",
  "January 1, 2026",
  "The date of the event",
  "The day after the event",
  "January 1, 2027",
];

/* ---- TBS-REG-00049 ------------------------------------------------------- */

const RESOLUTIONS = [
  "No change: the draft is correct",
  "Reclassify to another line of page 1; ordinary business income does not change",
  "Move the amount to a separately stated income or deduction line of Schedule K",
  "Move the amount to nondeductible expenses on Schedule K, line 16c",
  "Move the rent to Form 8825 and leave the related expenses on page 1",
  "Move the rent and the related expenses to Form 8825",
  "Override the computed amount so that the message clears",
];

export const simulations: TbsQuestion[] = [
  {
    kind: "tbs",
    id: "TBS-REG-00041",
    title: "Partnership formation: partner basis, holding period, and liabilities assumed",
    blueprint: "V-D-2",
    skill: "Application",
    reference: "/reg/taxation-of-entities/general-partnership",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "agreement",
        "Partnership Agreement Excerpt",
        p("**Harbor Ridge Brewing Partners**\n**Partnership Agreement (excerpt)**\nEffective April 1, 2026"),
        ol(
          "**Partners and interests.** The partners are Tessa Wynn, Marcus Hale and Lena Ortiz. Each is a general partner and holds a one-third interest in the capital, profits and losses of the Partnership.",
          "**Initial contributions.** On April 1, 2026, Tessa Wynn contributes cash; Marcus Hale contributes the land at 14 Quarry Road, subject to the mortgage listed in Schedule A, which the Partnership assumes; and Lena Ortiz contributes the brewing equipment listed in Schedule A, subject to the equipment loan listed there, which the Partnership assumes.",
          "**Liabilities.** Each partner bears one-third of the economic risk of loss for every liability of the Partnership, and each partner's share of the Partnership's liabilities for federal income tax purposes is one-third.",
          "**Tax year and elections.** The Partnership's tax year is the calendar year. The Partnership will not make an election under §754.",
          "**Duties.** Lena Ortiz will serve as head brewer. Tessa Wynn will manage sales and the taproom.",
        ),
      ),
      exhibit(
        "schedule-a",
        "Schedule A: Contributed Property",
        p("**Harbor Ridge Brewing Partners**\n**Schedule A: Property contributed on April 1, 2026**"),
        table(
          [
            "Partner",
            "Property",
            "Acquired by partner",
            "Partner's adjusted basis",
            "Appraised fair market value",
            "Debt the Partnership assumes",
          ],
          [
            ["Tessa Wynn", "Cash", "Not applicable", "$60,000", "$60,000", "None"],
            ["Marcus Hale", "Land, 14 Quarry Road", "June 12, 2018", "$30,000", "$150,000", "$90,000 mortgage"],
            ["Lena Ortiz", "Brewing equipment", "March 2022", "$20,000", "$72,000", "$12,000 equipment loan"],
          ],
          { align: ["left", "left", "left", "right", "right", "right"] },
        ),
        p(
          "Marcus bought the land as an investment and has held it for that purpose since 2018. Lena used the equipment in her sole proprietorship, Ortiz Craft Ales, from March 2022 until the contribution; it cost her $50,000, and she claimed $30,000 of depreciation on it. Appraisals by Kettle Valley Appraisers, dated March 20, 2026.",
        ),
      ),
      exhibit(
        "email",
        "Email from Marcus Hale",
        fields(
          ["From:", "Marcus Hale"],
          ["To:", "Tax senior"],
          ["Sent:", "April 9, 2026"],
          ["Subject:", "Harbor Ridge formation"],
        ),
        p("Thanks for meeting with the three of us last week. A few things for your file:"),
        ul(
          "The mortgage on the Quarry Road land is the loan I took out in 2021 to pay for grading and an access road. The Partnership took it over on April 1, and the bank released me from it that day.",
          "Lena's equipment loan is from her equipment dealer. The Partnership took that over on April 1 too, and the dealer released her.",
          "Tessa wired her $60,000 to the Partnership's new bank account on April 1.",
          "We expect to start brewing on July 15, 2026, once the building permit comes through. We are also talking to the bank about a $200,000 construction loan, but nothing will be signed before 2027.",
        ),
        p("Can you tell us whether any of us owes tax because of the formation, and what each of our bases is?"),
        p("Marcus"),
      ),
    ],
    body: [
      p(
        "Tessa Wynn, Marcus Hale and Lena Ortiz formed Harbor Ridge Brewing Partners, a general partnership, on April 1, 2026. Each received a one-third interest in exchange for the cash or property shown in the exhibits, and the partnership assumed the debts secured by the contributed property. You are a tax senior at the CPA firm that will prepare the partnership's 2026 Form 1065 and the partners' individual returns.",
      ),
      p("Using the information in the exhibits, complete the three tables below. Enter whole numbers."),
      p("**Part 1.** For each partner in column A:"),
      ul(
        "In column B, enter the gain, if any, that the partner recognizes on the formation. If the partner recognizes no gain, enter a zero.",
        "In column C, enter the partner's basis in his or her partnership interest immediately after the formation.",
      ),
      grid("partners", [300, 250, 270], [
        [head("Partner"), head("Gain recognized ($)"), head("Basis in partnership interest ($)")],
        [
          cell("Tessa Wynn"),
          num(
            0,
            "A contribution of cash for a partnership interest is tax free under §721. Tessa is relieved of no debt, so nothing is treated as distributed to her and she recognizes no gain.",
          ),
          num(
            94000,
            "Cash contributed of $60,000 plus her one-third share of the partnership's liabilities, which is treated as a contribution of cash: ($90,000 + $12,000) × 1/3 = $34,000. $60,000 + $34,000 = $94,000.",
          ),
        ],
        [
          cell("Marcus Hale"),
          num(
            26000,
            "The partnership's assumption of the $90,000 mortgage is a deemed cash distribution to Marcus, offset by his $34,000 share of the partnership's liabilities: a net $56,000. A cash distribution in excess of basis is gain, so $56,000 - $30,000 basis in the land = $26,000. The land's $150,000 value plays no part.",
          ),
          num(
            0,
            "His basis starts at the land's $30,000 adjusted basis. The net deemed distribution of $56,000 reduces it, but not below zero, and the $26,000 excess is the gain in column B. A computation that ends in a negative number, $30,000 - $90,000 + $34,000 = ($26,000), signals gain, not negative basis.",
          ),
        ],
        [
          cell("Lena Ortiz"),
          num(
            0,
            "Lena is relieved of the $12,000 equipment loan but takes on a $34,000 share of the partnership's liabilities, so her share of liabilities rises by $22,000. There is no net deemed distribution, and the contribution is tax free under §721.",
          ),
          num(
            42000,
            "The equipment's $20,000 adjusted basis, less the $12,000 loan the partnership assumed, plus her $34,000 share of partnership liabilities: $20,000 - $12,000 + $34,000 = $42,000. The equipment's $72,000 value and $50,000 original cost are not used.",
          ),
        ],
      ]),
      p("**Part 2.** In column B, enter Harbor Ridge's basis in each contributed asset immediately after the formation."),
      grid("inside-basis", [480, 340], [
        [head("Asset"), head("Harbor Ridge's basis ($)")],
        [
          cell("Land contributed by Marcus Hale"),
          num(
            30000,
            "Under §723 the partnership takes the contributing partner's adjusted basis, $30,000. Unlike a corporation formed under §351, the partnership does not add the $26,000 of gain Marcus recognized: his gain arose from a deemed distribution under §731, §723 adds only gain recognized under §721(b) on a transfer to an investment partnership, and with no §754 election there is no §734(b) adjustment.",
          ),
        ],
        [
          cell("Brewing equipment contributed by Lena Ortiz"),
          num(
            20000,
            "The partnership takes Lena's carryover basis of $20,000 (§723). The assumption of the $12,000 loan changes Lena's outside basis, not the partnership's basis in the equipment, and the appraised value of $72,000 is not used.",
          ),
        ],
      ]),
      p(
        "**Part 3.** For each holding period in column A, select in column B the rule that applies. " + ANY_TIMES,
      ),
      grid("holding", [400, 420], [
        [head("Holding period"), head("Rule")],
        [
          cell("Tessa Wynn's holding period for her partnership interest"),
          holding(
            "Runs from April 1, 2026, the date of the contribution",
            "An interest acquired for cash has no earlier holding period to carry over, so Tessa's begins with the contribution on April 1, 2026. Her interest is not long-term until she has held it for more than a year.",
          ),
        ],
        [
          cell("Marcus Hale's holding period for his partnership interest"),
          holding(
            "Includes the period the contributor held the property",
            "Marcus received his interest for land he held as an investment, a capital asset, so under §1223(1) his holding period for the interest includes the period he held the land, from June 2018. The deemed distribution from the mortgage does not change that.",
          ),
        ],
        [
          cell("Harbor Ridge's holding period for the brewing equipment"),
          holding(
            "Includes the period the contributor held the property",
            "The partnership takes Lena's basis in the equipment, so under §1223(2) it also takes her holding period, which began in March 2022. The date brewing began affects when depreciation starts, not the holding period.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-REG-00042",
    title: "Partnership: ordinary business income versus separately stated items",
    blueprint: "V-D-1",
    skill: "Application",
    reference: "/reg/taxation-of-entities/general-partnership",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "income-summary",
        "Income Summary",
        p("**Cedar Hollow Landscape Partners**\n**Summary of income and expenses, tax basis**\nYear ended December 31, 2026"),
        table(
          ["Account", "Amount ($)"],
          [
            ["Landscaping service revenue", "980,000"],
            ["Plants, stone and materials used on jobs", "(310,000)"],
            ["Wages of employees", "(240,000)"],
            ["Guaranteed payment to Ivy Brandt", "(60,000)"],
            ["Depreciation: regular MACRS", "(27,000)"],
            ["Depreciation: 100% bonus on mowers placed in service May 2026", "(18,000)"],
            ["Section 179 expense elected on two trucks", "(25,000)"],
            ["Yard and office rent", "(48,000)"],
            ["Fuel", "(36,000)"],
            ["Insurance", "(22,000)"],
            ["Business meals with clients", "(6,000)"],
            ["Fine paid to the City of Ashby", "(1,000)"],
            ["Contribution to Ashby Food Pantry, a public charity", "(5,000)"],
            ["Interest on business savings account", "2,000"],
            ["Qualified dividends", "3,000"],
            ["Interest on City of Ashby general obligation bonds", "1,500"],
            ["Net long-term capital gain on sale of stock", "8,000"],
            ["Loss on sale of trailer", "(4,000)"],
            ["**Net income**", "**192,500**"],
          ],
          { widths: [null, 160], align: ["left", "right"] },
        ),
        p("Cash distributions to partners during 2026, not included above: $90,000 ($45,000 to Ivy Brandt, $27,000 to Noel Castro and $18,000 to Wren Abbott)."),
      ),
      exhibit(
        "agreement",
        "Partnership Agreement Excerpt",
        p("**Cedar Hollow Landscape Partners**\n**Partnership Agreement (excerpt)**"),
        ol(
          "**Sharing ratios.** Except for the guaranteed payment in paragraph 2, every item of income, gain, loss, deduction and credit is allocated 50% to Ivy Brandt, 30% to Noel Castro and 20% to Wren Abbott.",
          "**Guaranteed payment.** For managing the crews and scheduling, Ivy Brandt receives $5,000 a month, payable whether or not the Partnership has income.",
          "**Distributions.** Other cash is distributed in the sharing ratios when the partners agree that it is not needed in the business.",
        ),
      ),
      exhibit(
        "notes",
        "Notes from Year-End Meeting",
        p("**Cedar Hollow Landscape Partners**\n**Notes from the year-end meeting with the partners, January 14, 2027**"),
        ul(
          "The savings account holds cash set aside for equipment purchases. The stock that paid the dividends was bought as an investment in 2021; Cedar Hollow sold it in October 2026.",
          "The trailer was bought in 2022 and used to haul equipment until it was sold in August 2026 for less than its adjusted basis.",
          "The fine was imposed for starting a job before the city issued a permit.",
          "Bonus depreciation was claimed on the new mowers. Section 179 was elected for the two trucks.",
          "The partners plan to lease a second equipment yard in 2027. Wren Abbott expects to retire in 2028.",
        ),
      ),
    ],
    body: [
      p(
        "Cedar Hollow Landscape Partners is a general partnership with three partners: Ivy Brandt, Noel Castro and Wren Abbott. You are preparing its 2026 Form 1065 and the partners' Schedules K-1 from the information in the exhibits.",
      ),
      p(
        "**Part 1.** For each item in column A, select in column B how Cedar Hollow reports it on its 2026 Form 1065. " + ANY_TIMES,
      ),
      grid("classify", [430, 390], [
        [head("Item"), head("Treatment on Form 1065")],
        [
          cell("Bonus depreciation on the mowers, $18,000"),
          classify(
            "Ordinary business income (loss)",
            "Bonus depreciation has no partner-level limit, so, like regular MACRS depreciation, it is deducted on page 1 in computing ordinary business income. Only the §179 deduction is separately stated.",
          ),
        ],
        [
          cell("Section 179 expense on the trucks, $25,000"),
          classify(
            "Separately stated on Schedule K",
            "The §179 dollar and business income limits apply again at the partner level, so the deduction is separately stated (Schedule K, line 12) and each partner applies the limits on his or her own return.",
          ),
        ],
        [
          cell("Contribution to Ashby Food Pantry, $5,000"),
          classify(
            "Separately stated on Schedule K",
            "A partnership takes no charitable deduction of its own. Each partner deducts his or her share subject to his or her own limits, so the contribution is separately stated (Schedule K, line 13a), even though it was paid from business funds.",
          ),
        ],
        [
          cell("Interest on the business savings account, $2,000"),
          classify(
            "Separately stated on Schedule K",
            "Interest is portfolio income, which partners report separately (it counts as investment income, for example), so it goes on Schedule K, line 5, not in ordinary business income, even though the account serves the business.",
          ),
        ],
        [
          cell("Loss on sale of the trailer, $4,000"),
          classify(
            "Separately stated on Schedule K",
            "The trailer was depreciable property used in the business for more than a year, so the loss is a §1231 loss. Each partner nets it with his or her own §1231 gains and losses, so it is separately stated (Schedule K, line 10). A loss has no depreciation recapture to put in ordinary income.",
          ),
        ],
        [
          cell("Fine paid to the City of Ashby, $1,000"),
          classify(
            "Nondeductible expense",
            "A fine paid to a government for breaking a law is not deductible by anyone (§162(f)). It is reported on Schedule K, line 18c, and reduces the partners' bases, but it is not separately stated as a deduction.",
          ),
        ],
        [
          cell("Cash distributions to partners, $90,000"),
          classify(
            "Not an income or deduction item",
            "A distribution is a withdrawal of capital or of income already taxed to the partners. It is neither income nor a deduction; Schedule K, line 19a, reports it so that each partner can reduce basis.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Enter the amounts in column B. Enter whole numbers.",
      ),
      grid("amounts", [520, 300], [
        [head("Amount"), head("Amount ($)")],
        [
          cell("Cedar Hollow's ordinary business income for 2026 (page 1 and Schedule K, line 1)"),
          num(
            216000,
            "$980,000 revenue - $310,000 materials - $240,000 wages - $60,000 guaranteed payment - $27,000 MACRS - $18,000 bonus - $48,000 rent - $36,000 fuel - $22,000 insurance - $3,000 (50% of the $6,000 of meals) = $216,000. The §179 expense, interest, dividends, tax-exempt interest, capital gain, §1231 loss and charitable contribution are separately stated, and the fine is nondeductible.",
          ),
        ],
        [
          cell("Ordinary business income on Ivy Brandt's Schedule K-1, box 1"),
          num(
            108000,
            "Ivy's 50% share: $216,000 × 50% = $108,000. Her $60,000 guaranteed payment is reported separately in box 4 and is not added to box 1; it has already been deducted in arriving at the $216,000.",
          ),
        ],
        [
          cell("Nondeductible expenses on Schedule K, line 18c"),
          num(
            4000,
            "The disallowed half of the business meals, $6,000 × 50% = $3,000, plus the $1,000 fine = $4,000. The interest on the City of Ashby bonds is tax-exempt income (line 18a), not an expense.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-REG-00043",
    title: "Partner's outside basis rollforward and current distributions",
    blueprint: "V-D-2",
    skill: "Application",
    reference: "/reg/taxation-of-entities/general-partnership",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "k1-summary",
        "Schedule K-1 Summary",
        p("**Pinecrest Farmland LLC**\n**Summary of members' 2026 Schedules K-1**"),
        table(
          ["Item", "Rosa Delgado ($)", "Martin Okafor ($)", "Greta Lindqvist ($)"],
          [
            ["Net rental real estate income (Form 8825)", "40,000", "40,000", "40,000"],
            ["Interest income", "1,500", "1,500", "1,500"],
            ["Net section 1231 gain", "2,000", "2,000", "2,000"],
            ["Tax-exempt interest income", "500", "500", "500"],
            ["Share of LLC liabilities, January 1, 2026", "9,000", "9,000", "9,000"],
            ["Share of LLC liabilities, December 31, 2026", "3,000", "3,000", "3,000"],
          ],
          { widths: [null, 150, 150, 150], align: ["left", "right", "right", "right"] },
        ),
      ),
      exhibit(
        "minutes",
        "Minutes of Members' Meeting",
        p("**Pinecrest Farmland LLC**\n**Minutes of the members' meeting held December 31, 2026**"),
        p("Present: Rosa Delgado, Martin Okafor and Greta Lindqvist, being all of the members."),
        ol(
          "The members reviewed the 2026 results. Cash rents from the tenant farmers were collected in full, a 20-acre parcel was sold in June at a gain, and $18,000 of principal was repaid on the LLC's mortgage loan.",
          "The members approved the following distributions, made today, of equal value to each member: to Rosa Delgado, $20,000 in cash and Parcel 7; to Martin Okafor, $20,000 in cash and Parcel 9; and to Greta Lindqvist, $75,000 in cash. The distributions do not reduce any member's percentage interest.",
        ),
        table(
          ["Parcel", "Acquired by the LLC", "LLC's adjusted basis ($)", "Appraised value ($)"],
          [
            ["Parcel 7, 40 acres", "Purchased in 2019", "40,000", "55,000"],
            ["Parcel 9, 35 acres", "Purchased in 2019", "32,000", "55,000"],
          ],
          { align: ["left", "left", "right", "right"] },
        ),
      ),
      exhibit(
        "workpaper",
        "Basis Workpaper",
        p("**Pinecrest Farmland LLC**\n**Members' outside basis, January 1, 2026 (from the 2025 workpaper)**"),
        table(
          ["Member", "Interest", "Acquired", "Outside basis, January 1, 2026 ($)"],
          [
            ["Rosa Delgado", "One-third", "Founding member, 2016", "60,000"],
            ["Martin Okafor", "One-third", "Founding member, 2016", "10,000"],
            ["Greta Lindqvist", "One-third", "Bought from a founding member, March 2023", "12,000"],
          ],
          { align: ["left", "left", "left", "right"] },
        ),
        p(
          "The members' bases differ because of what each paid or contributed for the interest and the distributions each has taken. Pinecrest has not made a §754 election.",
        ),
      ),
    ],
    body: [
      p(
        "Pinecrest Farmland LLC is taxed as a partnership. It owns farmland that it leases to farmers for cash rent, and it has three members, each with a one-third interest in every item. Pinecrest has no inventory, receivables or depreciable property. You are preparing each member's outside basis schedule for 2026, the year in which Pinecrest made the nonliquidating distributions described in the exhibits.",
      ),
      p("**Part 1.** Using the information in the exhibits, complete the table below for each member in column A:"),
      ul(
        "In column B, enter the gain, if any, that the member recognizes on the 2026 distributions. If none, enter a zero.",
        "In column C, enter the member's basis in the parcel of land received.",
        "In column D, enter the member's outside basis in Pinecrest at December 31, 2026, after the distributions.",
        "Enter whole numbers.",
      ),
      grid("members", [190, 200, 210, 220], [
        [
          head("Member"),
          head("Gain recognized ($)"),
          head("Basis in land received ($)"),
          head("Outside basis, December 31, 2026 ($)"),
        ],
        [
          cell("Rosa Delgado"),
          num(
            0,
            "Rosa's basis before the distributions is $60,000 + $44,000 of income items ($40,000 + $1,500 + $2,000 + $500) = $104,000. The cash distributed, $20,000 actual plus the $6,000 decrease in her share of liabilities, is $26,000, well within that basis, so she recognizes no gain.",
          ),
          num(
            40000,
            "After the cash, her basis is $104,000 - $26,000 = $78,000. Distributed property takes the LLC's adjusted basis, $40,000, because that does not exceed her remaining basis (§732(a)). The $55,000 appraised value is not used.",
          ),
          num(
            38000,
            "$104,000 - $6,000 deemed distribution from the decrease in her share of liabilities - $20,000 cash - $40,000 basis of Parcel 7 = $38,000.",
          ),
        ],
        [
          cell("Martin Okafor"),
          num(
            0,
            "Martin's basis before the distributions is $10,000 + $44,000 = $54,000. The cash and deemed cash total $26,000, which does not exceed $54,000, so no gain. Under §731(a)(1) only money in excess of basis produces gain; distributed land does not, even when its basis exceeds the partner's remaining basis.",
          ),
          num(
            28000,
            "After the cash, Martin's basis is $54,000 - $26,000 = $28,000. Distributed property takes the LLC's basis, $32,000, but no more than the partner's remaining outside basis, so Parcel 9 takes $28,000 (§732(a)(2)).",
          ),
          num(
            0,
            "The land absorbs all of his remaining $28,000 of basis, leaving $0. The $4,000 of the LLC's basis that he could not take does not produce gain or negative basis.",
          ),
        ],
        [
          cell("Greta Lindqvist"),
          num(
            25000,
            "Income items are added first: $12,000 + $44,000 = $56,000. Money distributed is the $75,000 of cash plus the $6,000 deemed distribution from the decrease in her share of liabilities, $81,000. The excess over basis, $81,000 - $56,000 = $25,000, is gain (§731(a)(1)).",
          ),
          cell("Not applicable"),
          num(
            0,
            "Money distributed in excess of basis reduces Greta's outside basis to zero, and the excess is recognized as gain. Basis never goes below zero.",
          ),
        ],
      ]),
      p("**Part 2.** Select the character of the gain, if any, that Greta Lindqvist recognizes on the distribution."),
      grid("character", [430, 390], [
        [head("Item"), head("Character")],
        [
          cell("Greta Lindqvist's gain on the 2026 distribution"),
          pick(
            GAIN_CHARACTER,
            "Long-term capital gain",
            "Gain under §731(a) is treated as gain from the sale or exchange of the partnership interest, a capital asset. Pinecrest has no inventory or receivables, so no part is ordinary under §751, and Greta has held her interest since March 2023, more than a year.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-REG-00044",
    title: "Guaranteed payments and self-employment income of partners",
    blueprint: "V-D-1",
    skill: "Application",
    reference: "/reg/taxation-of-entities/general-partnership",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "schedule-k",
        "Draft Schedule K Summary",
        p("**Larchmont Millwork LP**\n**Draft 2026 Form 1065, Schedule K (selected lines)**"),
        table(
          ["Line", "Item", "Amount ($)"],
          [
            ["1", "Ordinary business income (see note)", "250,000"],
            ["2", "Net rental real estate income (Form 8825)", "18,000"],
            ["4a", "Guaranteed payments for services", "84,000"],
            ["4b", "Guaranteed payments for capital", "6,000"],
            ["4c", "Total guaranteed payments", "90,000"],
            ["5", "Interest income", "3,000"],
            ["19a", "Distributions of cash", "120,000"],
          ],
          { widths: [70, null, 150], align: ["left", "left", "right"] },
        ),
        p(
          "Note: Line 1 is after deducting all guaranteed payments and includes $20,000 of §1245 depreciation recapture from the sale of a CNC router in June 2026, carried from Form 4797, Part II.",
        ),
      ),
      exhibit(
        "agreement",
        "Partnership Agreement Excerpt",
        p("**Larchmont Millwork LP**\n**Limited Partnership Agreement (excerpt)**"),
        ol(
          "**Partners.** Elena Voss and Tomas Reyes are the general partners. Priya Nair is the limited partner.",
          "**Allocations.** After the guaranteed payments in paragraphs 4 and 5, every item of income, gain, loss and deduction is allocated 40% to Elena Voss, 40% to Tomas Reyes and 20% to Priya Nair.",
          "**Management.** Elena Voss manages the business full time. Tomas Reyes supervises the shop floor part time. Priya Nair takes no part in management and performs no services for the Partnership.",
          "**Payments to Elena Voss.** For her services, the Partnership pays Elena Voss $6,000 a month and the premiums on her health insurance policy, without regard to the Partnership's income.",
          "**Preferred return.** The Partnership pays Priya Nair 8% a year on her $75,000 capital contribution, without regard to the Partnership's income.",
        ),
      ),
      exhibit(
        "email",
        "Email from Elena Voss",
        fields(
          ["From:", "Elena Voss"],
          ["To:", "Tax staff"],
          ["Sent:", "February 16, 2027"],
          ["Subject:", "Questions on our K-1s"],
        ),
        p("Before you send out our K-1s, a few questions from the three of us:"),
        ul(
          "Larchmont paid $12,000 for my health insurance in 2026. My husband is self-employed, and neither of us can get coverage through any employer. Is the $12,000 taxable to me?",
          "Tomas wants to know whether he owes self-employment tax, since he did not get any guaranteed payments. He also teaches two evening classes at the community college, which pays him a salary.",
          "Priya wants to confirm that her preferred return is not subject to self-employment tax.",
          "We lease the north end of the building to Dunmore Cabinets. Larchmont provides no services to Dunmore beyond the space.",
        ),
        p("Thanks, Elena"),
      ),
    ],
    body: [
      p(
        "Larchmont Millwork LP, a calendar-year limited partnership, builds custom cabinetry. A staff accountant at your firm has drafted the memo below to explain to the partners the guaranteed payments and self-employment earnings on their 2026 Schedules K-1. Review the memo against the exhibits.",
      ),
      p(REVISE),
      review(
        "memo",
        rfields(
          ["To:", "Elena Voss, Tomas Reyes and Priya Nair"],
          ["From:", "Staff accountant"],
          ["Date:", "February 20, 2027"],
          ["Subject:", "Guaranteed payments and self-employment earnings for 2026 (DRAFT)"],
        ),
        rp(
          "Larchmont's 2026 ordinary business income, after deducting all guaranteed payments, is $250,000. It includes $20,000 of §1245 depreciation recapture from the sale of the CNC router. This memo explains how the guaranteed payments and self-employment earnings on your Schedules K-1 were determined.",
        ),
        rp(
          "**Elena.** Your 40% share of ordinary business income is $100,000. ",
          segment(
            "elena-gp",
            "Your guaranteed payments total $72,000, because the $12,000 of health insurance premiums Larchmont paid for you is a tax-free fringe benefit.",
            [
              "Your guaranteed payments total $84,000, because the $12,000 of health insurance premiums Larchmont paid for your services is also a guaranteed payment.",
              "Your guaranteed payments total $72,000, and the $12,000 of premiums is reported to you as a distribution.",
              "Your guaranteed payments total $84,000, but Larchmont may not deduct the $12,000 of premiums.",
            ],
            "Your guaranteed payments total $84,000, because the $12,000 of health insurance premiums Larchmont paid for your services is also a guaranteed payment.",
            "A partner is not an employee, so the exclusion for employer-paid health coverage does not apply. Premiums paid for a partner's services without regard to the partnership's income are a guaranteed payment (Rev. Rul. 91-26): $72,000 + $12,000 = $84,000, which agrees with Schedule K, line 4a. Larchmont deducts them like any other guaranteed payment.",
          ),
          " ",
          segment(
            "elena-w2",
            "Larchmont will report these payments to you on Form W-2 and withhold income tax and FICA tax from them.",
            [
              "Because you are a partner and not an employee, Larchmont reports them on your Schedule K-1 and withholds nothing, and you pay self-employment tax on them.",
              "Larchmont will report these payments to you on Form 1099-NEC and withhold backup withholding from them.",
              "Larchmont will report these payments to you on Form W-2 but withhold only income tax, because partners do not pay FICA tax.",
            ],
            "Because you are a partner and not an employee, Larchmont reports them on your Schedule K-1 and withholds nothing, and you pay self-employment tax on them.",
            "A partner cannot be an employee of her own partnership, so guaranteed payments are not wages. They are reported in box 4 of the K-1, no income or FICA tax is withheld, and Elena pays self-employment tax (and estimated income tax) on them herself.",
          ),
        ),
        rp(
          segment(
            "elena-se",
            "Your net earnings from self-employment on your K-1 are $184,000: your $100,000 share of ordinary business income plus your guaranteed payments.",
            [
              "Your net earnings from self-employment on your K-1 are $176,000: your $100,000 share of ordinary business income, less your $8,000 share of the §1245 recapture included in it, plus your guaranteed payments.",
              "Your net earnings from self-employment on your K-1 are $84,000: your guaranteed payments only, because a partner's distributive share is investment income.",
              "Your net earnings from self-employment on your K-1 are $100,000: your share of ordinary business income only, because guaranteed payments are reported separately.",
            ],
            "Your net earnings from self-employment on your K-1 are $176,000: your $100,000 share of ordinary business income, less your $8,000 share of the §1245 recapture included in it, plus your guaranteed payments.",
            "A general partner's self-employment earnings are her share of ordinary business income plus guaranteed payments for services, but gain on the sale of property other than inventory, including §1245 recapture, is excluded (§1402(a)(3)): 40% × ($250,000 - $20,000) + $84,000 = $92,000 + $84,000 = $176,000. The draft's $184,000 leaves the recapture in.",
          ),
          " ",
          segment(
            "elena-health",
            "You may deduct the $12,000 of premiums as self-employed health insurance in computing AGI, which also reduces your net earnings from self-employment by $12,000.",
            [
              "Because neither you nor your husband can join an employer's health plan, you may deduct the $12,000 as self-employed health insurance in computing AGI, but the deduction does not reduce your net earnings from self-employment.",
              "You may not deduct the premiums, because Larchmont has already deducted them.",
              "You may deduct the premiums only as an itemized medical expense, because partners cannot claim the self-employed health insurance deduction.",
            ],
            "Because neither you nor your husband can join an employer's health plan, you may deduct the $12,000 as self-employed health insurance in computing AGI, but the deduction does not reduce your net earnings from self-employment.",
            "The premiums are in Elena's income as a guaranteed payment, and she may deduct them under §162(l) because no subsidized employer plan is available to her or her husband and her earned income from Larchmont far exceeds $12,000. That deduction is taken in computing AGI and does not reduce self-employment earnings, so the premiums still bear self-employment tax.",
          ),
        ),
        rp(
          "**Tomas.** Your 40% share of ordinary business income is $100,000. ",
          segment(
            "tomas-se",
            "You received no guaranteed payments, so none of your income from Larchmont is subject to self-employment tax.",
            [
              "Because you are a general partner, your net earnings from self-employment on your K-1 are $92,000, your 40% share of ordinary business income without the §1245 recapture.",
              "Because you are a general partner, your net earnings from self-employment on your K-1 are $100,000, your 40% share of ordinary business income.",
              "Because you are a general partner, your net earnings from self-employment on your K-1 are $108,400, your 40% share of every income item on Schedule K.",
            ],
            "Because you are a general partner, your net earnings from self-employment on your K-1 are $92,000, your 40% share of ordinary business income without the §1245 recapture.",
            "A general partner's distributive share of ordinary business income is self-employment income whether or not he receives guaranteed payments: 40% × ($250,000 - $20,000 recapture) = $92,000. $100,000 leaves the recapture in, and $108,400 (40% × $271,000) adds the rental income and interest, which are excluded. His college salary does not change the amount.",
          ),
        ),
        rp(
          "**Priya.** Your 20% share of ordinary business income is $50,000. ",
          segment(
            "priya",
            "Your $6,000 guaranteed payment for the use of your capital, like your share of ordinary business income, is not self-employment income, because you are a limited partner who performs no services.",
            [
              "Your $6,000 guaranteed payment is self-employment income, because every guaranteed payment is, although your share of ordinary business income is not.",
              "All $56,000 of your income from Larchmont is self-employment income, because your guaranteed payment makes you an active partner.",
            ],
            "original",
            "Under §1402(a)(13), a limited partner's distributive share is not self-employment income, and the only guaranteed payments that are included are those for services actually performed. Priya's preferred return is a guaranteed payment for the use of capital, and she performs no services, so none of her income from Larchmont is self-employment income.",
          ),
        ),
        rp(
          "**Other items.** ",
          segment(
            "other-items",
            "The $18,000 of net rental real estate income from the lease to Dunmore Cabinets and the $3,000 of interest income are separately stated on Schedule K and are not self-employment income for any partner.",
            [
              "The $18,000 of net rental real estate income and the $3,000 of interest income are included in ordinary business income and are self-employment income for the general partners.",
              "The $18,000 of net rental real estate income and the $3,000 of interest income are separately stated, but they are self-employment income for the general partners, who manage the building.",
            ],
            "original",
            "Rents from real estate (Larchmont is not a dealer and provides no services to its tenant) and interest are excluded from self-employment income under §1402(a)(1) and (2). Both are separately stated on Schedule K, lines 2 and 5, so the statement is right as written.",
          ),
        ),
        rp(
          "**The partnership.** Larchmont deducts all $90,000 of guaranteed payments on page 1 of Form 1065. ",
          segment(
            "entity-tax",
            "Larchmont itself must also pay the employer's share of social security and Medicare tax on the guaranteed payments and deduct it on page 1.",
            [
              "Larchmont itself must also pay self-employment tax on the guaranteed payments before the partners report them.",
              "Larchmont itself must also pay the 3.8% net investment income tax on the guaranteed payment to Priya.",
            ],
            "delete",
            "A partnership pays no employment tax, self-employment tax or net investment income tax on payments to its partners: each partner pays self-employment tax on his or her own earnings. The sentence is wrong, and neither alternative is right, so it should be removed.",
          ),
        ),
        rp(
          "**Qualified business income.** ",
          segment(
            "qbi",
            "Elena's $84,000 of guaranteed payments is not qualified business income for her §199A deduction, although Larchmont's deduction for them reduces the qualified business income that all three of you share.",
            [
              "Elena's $84,000 of guaranteed payments is qualified business income for her §199A deduction, because it is ordinary income from Larchmont's business.",
              "Only the $12,000 of health insurance premiums in Elena's guaranteed payments is qualified business income for her §199A deduction.",
            ],
            "original",
            "A guaranteed payment is treated like compensation for §199A: it is not QBI to the partner who receives it, but the partnership's deduction for it is a deduction of the business and reduces the QBI that passes through to every partner. The sentence is right as written.",
          ),
        ),
      ),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-REG-00045",
    title: "S corporation: shareholder stock and debt basis and loss limits",
    blueprint: "V-C-3",
    skill: "Application",
    reference: "/reg/taxation-of-entities/s-corporation",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "schedule-k",
        "Schedule K Summary",
        p("**Halberd Signworks Inc.**\n**2026 Form 1120-S, Schedule K and shareholders' shares**"),
        table(
          ["Item", "Total ($)", "Nadia Ferris, 60% ($)", "Owen Takahashi, 40% ($)"],
          [
            ["Ordinary business loss", "(90,000)", "(54,000)", "(36,000)"],
            ["Net section 1231 loss", "(30,000)", "(18,000)", "(12,000)"],
            ["Tax-exempt interest income", "5,000", "3,000", "2,000"],
            ["Nondeductible expenses (penalties and 50% of meals)", "2,500", "1,500", "1,000"],
            ["Distributions of cash", "10,000", "6,000", "4,000"],
          ],
          { widths: [null, 130, 170, 170], align: ["left", "right", "right", "right"] },
        ),
      ),
      exhibit(
        "basis-records",
        "Shareholder Basis Records",
        p("**Halberd Signworks Inc.**\n**Shareholder basis records at January 1, 2026**"),
        table(
          ["Shareholder", "Shares held all of 2026", "Stock basis ($)", "Debt basis ($)", "Suspended losses ($)"],
          [
            ["Nadia Ferris", "600", "33,500", "25,000", "0"],
            ["Owen Takahashi", "400", "17,000", "0", "0"],
          ],
          { align: ["left", "right", "right", "right", "right"] },
        ),
        p(
          "Nadia's debt basis is her $25,000 loan to Halberd under a written note dated March 1, 2024, at 6% interest. No principal has been repaid, and no loss has ever reduced her basis in the note. Neither shareholder has elected to reduce basis by losses and deductions before nondeductible expenses.",
        ),
      ),
      exhibit(
        "loan-file",
        "Loan File Notes",
        p("**Halberd Signworks Inc.**\n**Notes to the loan file, prepared by the controller, January 12, 2027**"),
        ol(
          "**Granite Mutual Bank.** Halberd owes Granite Mutual $100,000 on a term loan made in 2025, which Owen Takahashi personally guaranteed. In November 2026, after Halberd missed two payments, the bank demanded payment from Owen, and he paid it $10,000 from his personal savings. Halberd has signed a note promising to repay Owen the $10,000. The other $90,000 is still owed to the bank.",
          "**Takahashi family loan.** On December 1, 2026, Owen's brother, Ken Takahashi, lent Halberd $15,000 in exchange for Halberd's note payable to him. Ken owns no Halberd stock.",
          "**Nadia Ferris note.** Halberd paid Nadia $1,500 of interest on her note in 2026, deducted in arriving at the ordinary business loss.",
        ),
      ),
    ],
    body: [
      p(
        "Halberd Signworks Inc. has been a calendar-year S corporation since it was formed in 2019, and it has no accumulated earnings and profits. Nadia Ferris and Owen Takahashi own 60% and 40% of its stock, and both work in the business full time. Halberd had a loss in 2026. You are preparing each shareholder's basis schedule and determining how much of the year's losses each may deduct.",
      ),
      p("Using the information in the exhibits, complete the table below for each shareholder. Determine the amounts before applying the at-risk, passive activity and excess business loss limits. Enter whole numbers, and enter a zero for any amount that is nil."),
      grid("basis", [440, 190, 190], [
        [head("2026"), head("Nadia Ferris ($)"), head("Owen Takahashi ($)")],
        [
          cell("Stock basis after the year's increases, distributions and nondeductible expenses, before losses and deductions"),
          num(
            29000,
            "Stock basis is adjusted in order: increases first, then distributions, then nondeductible expenses, then losses. $33,500 + $3,000 tax-exempt interest - $6,000 distribution - $1,500 nondeductible expenses = $29,000.",
          ),
          num(
            14000,
            "$17,000 + $2,000 tax-exempt interest - $4,000 distribution - $1,000 nondeductible expenses = $14,000. Distributions reduce stock basis only, never debt basis.",
          ),
        ],
        [
          cell("Debt basis at December 31, 2026, before losses and deductions"),
          num(
            25000,
            "Nadia lent Halberd $25,000 directly, under a written note, and no loss has reduced it, so her debt basis is the note's $25,000 face amount.",
          ),
          num(
            10000,
            "A guarantee creates no debt basis; only debt the corporation owes the shareholder does. Owen's $10,000 payment to the bank made Halberd his debtor for that amount, so his debt basis is $10,000. The $90,000 still owed to the bank and his brother's $15,000 loan add nothing.",
          ),
        ],
        [
          cell("Ordinary business loss the shareholder may deduct for 2026"),
          num(
            40500,
            "Nadia's losses total $54,000 + $18,000 = $72,000, against basis of $29,000 + $25,000 = $54,000. The limit is spread over the loss items in proportion: $54,000 ÷ $72,000 = 75%, so she deducts $54,000 × 75% = $40,500 of the ordinary loss (and $13,500 of the §1231 loss).",
          ),
          num(
            18000,
            "Owen's losses total $36,000 + $12,000 = $48,000, against basis of $14,000 + $10,000 = $24,000, or 50%. He deducts $36,000 × 50% = $18,000 of the ordinary loss (and $6,000 of the §1231 loss). Counting the guaranteed bank loan would wrongly allow all of it.",
          ),
        ],
        [
          cell("Losses suspended and carried forward to 2027"),
          num(
            18000,
            "$72,000 of losses - $54,000 allowed = $18,000 ($13,500 ordinary and $4,500 §1231, each keeping its character). Her stock and debt basis are both zero at year end, and later net income will restore the note's basis first.",
          ),
          num(
            24000,
            "$48,000 of losses - $24,000 allowed = $24,000 ($18,000 ordinary and $6,000 §1231). They carry forward indefinitely while Owen owns stock and are deductible when he has basis to absorb them.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-REG-00046",
    title: "S corporation: accumulated adjustments account and distributions",
    blueprint: "V-C-3",
    skill: "Application",
    reference: "/reg/taxation-of-entities/s-corporation",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "schedule-k",
        "Schedule K Summary",
        p("**Thistledown Bakery Inc.**\n**2026 Form 1120-S, Schedule K (selected lines)**"),
        table(
          ["Line", "Item", "Amount ($)"],
          [
            ["1", "Ordinary business income", "70,000"],
            ["4", "Interest income", "3,000"],
            ["11", "Section 179 deduction", "10,000"],
            ["16a", "Tax-exempt interest income", "6,000"],
            ["16c", "Nondeductible expenses (penalties)", "1,000"],
            ["16d", "Distributions", "120,000"],
          ],
          { widths: [70, null, 150], align: ["left", "left", "right"] },
        ),
        p(
          "Ordinary business income is after deducting $64,000 of salary paid to Gwen Ashby, which is reasonable compensation for her work as president. Gross receipts for 2026 were $1,420,000. The penalties are unrelated to the tax-exempt income.",
        ),
      ),
      exhibit(
        "equity",
        "Equity Accounts Workpaper",
        p("**Thistledown Bakery Inc.**\n**Equity accounts at January 1, 2026 (from the 2025 workpapers)**"),
        table(
          ["Account", "Balance ($)"],
          [
            ["Accumulated adjustments account (AAA)", "20,000"],
            ["Other adjustments account", "4,000"],
            ["Accumulated earnings and profits from C corporation years (2015-2022)", "30,000"],
          ],
          { widths: [null, 150], align: ["left", "right"] },
        ),
        table(
          ["Shareholder", "Shares", "Held since", "Stock basis, January 1, 2026 ($)"],
          [
            ["Gwen Ashby", "750", "2015", "40,000"],
            ["Rafael Moreau", "250", "2015", "1,000"],
          ],
          { align: ["left", "right", "left", "right"] },
        ),
        p(
          "Thistledown was a C corporation from 2015 through 2022, and its S election took effect on January 1, 2023. No distribution since then has come out of accumulated earnings and profits. Neither shareholder has lent money to Thistledown.",
        ),
      ),
      exhibit(
        "resolution",
        "Board Resolution",
        p("**Thistledown Bakery Inc.**\n**Resolution of the board of directors, December 15, 2026**"),
        p(
          "RESOLVED, that the Corporation distribute $120,000 in cash today to its shareholders in proportion to their shares: $90,000 to Gwen Ashby and $30,000 to Rafael Moreau.",
        ),
        p(
          "FURTHER RESOLVED, that the Corporation make no election to treat distributions as coming first from accumulated earnings and profits.",
        ),
      ),
    ],
    body: [
      p(
        "Thistledown Bakery Inc. is a calendar-year S corporation that was formerly a C corporation. You are preparing its 2026 Schedule M-2 and determining how its December 2026 distribution is taxed to its two shareholders, Gwen Ashby and Rafael Moreau.",
      ),
      p("Using the information in the exhibits, enter the amounts below. Enter whole numbers, and enter a zero for any amount that is nil."),
      p("**Part 1.** Thistledown's accounts for 2026:"),
      grid("accounts", [560, 260], [
        [head("Account"), head("Amount ($)")],
        [
          cell("AAA after the 2026 income and deductions, before the distribution"),
          num(
            82000,
            "AAA increases by income other than tax-exempt income and decreases by deductions and nondeductible expenses: $20,000 + $70,000 + $3,000 - $10,000 §179 - $1,000 penalties = $82,000. The $6,000 of tax-exempt interest goes to the other adjustments account.",
          ),
        ],
        [
          cell("AAA at December 31, 2026"),
          num(
            0,
            "The first $82,000 of the $120,000 distribution comes out of AAA. A distribution can reduce AAA to zero but not below it, so the year ends with AAA of $0.",
          ),
        ],
        [
          cell("Accumulated earnings and profits at December 31, 2026"),
          num(
            0,
            "After AAA, the next $30,000 of the distribution comes from accumulated E&P (§1368(c)(2)) and reduces it to $0. The remaining $8,000 is applied against the shareholders' stock basis.",
          ),
        ],
      ]),
      p("**Part 2.** For each shareholder in column A, enter the amounts from the December 15 distribution and the stock basis at year end."),
      grid("shareholders", [220, 190, 190, 220], [
        [
          head("Shareholder"),
          head("Dividend income ($)"),
          head("Capital gain ($)"),
          head("Stock basis, December 31, 2026 ($)"),
        ],
        [
          cell("Gwen Ashby"),
          num(
            22500,
            "Gwen receives 75% of each layer of the $120,000: $61,500 from AAA, $22,500 from accumulated E&P and $6,000 from what remains. The E&P layer, $30,000 × 75% = $22,500, is a dividend.",
          ),
          num(
            0,
            "Her basis before the distribution is $40,000 + 75% × ($70,000 + $3,000 + $6,000) = $99,250. The $61,500 from AAA and the last $6,000 are both within that basis, so none of the distribution is capital gain.",
          ),
          num(
            23500,
            "$99,250 - $61,500 (AAA layer) - $6,000 (last layer); the dividend does not reduce basis. Then $750 of nondeductible expenses and the $7,500 §179 deduction: $31,750 - $750 - $7,500 = $23,500.",
          ),
        ],
        [
          cell("Rafael Moreau"),
          num(
            7500,
            "Rafael's 25% share of the E&P layer, $30,000 × 25% = $7,500, is a dividend, taxable whatever his stock basis.",
          ),
          num(
            1750,
            "His basis before the distribution is $1,000 + 25% × $79,000 = $20,750. The AAA layer, $20,500, is tax free and leaves $250. The last layer, $2,000, is a return of the $250 of basis and $1,750 of capital gain (§1368(b)(2)).",
          ),
          num(
            0,
            "The distribution takes his basis to zero. The nondeductible expenses and his $2,500 share of the §179 deduction come after distributions and cannot reduce basis below zero; the §179 deduction is suspended until he has basis.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-REG-00047",
    title: "S corporation eligibility, election and termination",
    blueprint: "V-C-1",
    skill: "Application",
    reference: "/reg/taxation-of-entities/s-corporation",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "filing-log",
        "Form 2553 Filing Log",
        p("**Form 2553 filing log, 2026**\nPrepared by the firm's tax department"),
        table(
          ["Corporation", "Status before the election", "Form 2553 filed", "Shareholder consents"],
          [
            ["Bellwether Freight Inc.", "C corporation since 2017", "March 27, 2026", "Signed by every shareholder"],
            ["Copperleaf Dental Studio Inc.", "C corporation since 2020", "February 11, 2026", "Signed by every current shareholder (see note 1)"],
            ["Driftwood Analytics Inc.", "New corporation (see note 2)", "June 12, 2026", "Signed by every shareholder"],
            ["Elmstead Brewing Inc.", "C corporation since 2021", "March 2, 2026", "Signed by every shareholder (see note 3)"],
          ],
        ),
        ol(
          "Hal Brenner owned 10% of Copperleaf's stock until January 20, 2026, when he sold all of his shares to an existing shareholder. He refused to sign a consent.",
          "Driftwood was incorporated in Ohio on January 6, 2026. It issued its first shares and acquired its first assets on April 1, 2026, and began business on May 4, 2026.",
          "Elmstead has 30 shareholders: 29 individuals who are U.S. citizens, and Elmstead Partners LP, a limited partnership that owns 6% of the stock.",
        ),
      ),
      exhibit(
        "events",
        "S Corporation Client Events",
        p("**S corporation clients: events reported for 2026**"),
        table(
          ["Corporation", "Background", "Event"],
          [
            [
              "Fernhill Orchards Inc.",
              "S corporation since 2012. 1,000 shares: 700 voting and 300 nonvoting.",
              "On February 25, 2026, the holders of 520 shares (400 voting and 120 nonvoting) filed a revocation of the S election. It names no effective date.",
            ],
            [
              "Greystone Tile Inc.",
              "S corporation since 2016.",
              "On May 4, 2026, the holders of 65% of the shares filed a revocation of the S election. It names no effective date.",
            ],
            [
              "Ironwood Signs Inc.",
              "S corporation since 2018. 2,000 shares.",
              "On August 18, 2026, a shareholder sold 100 shares to Ridgeway Supply Corp., a C corporation.",
            ],
            [
              "Juno Bakehouse Inc.",
              "S corporation since 2014.",
              "A shareholder who owned 30% of the stock died on March 9, 2026. Her shares are held by her estate while it is administered.",
            ],
            [
              "Kittredge Holdings Inc.",
              "C corporation from 2001 through 2019, S corporation since 2020. Accumulated earnings and profits from its C corporation years: $410,000 at the end of each year from 2019 through 2025.",
              "Passive investment income exceeded 25% of gross receipts in each of 2023, 2024 and 2025.",
            ],
            [
              "Larch Valley Farms Inc.",
              "S corporation since it was formed in 2010. No accumulated earnings and profits.",
              "Passive investment income was about 70% of gross receipts in each of 2023, 2024 and 2025.",
            ],
          ],
          { widths: [170, 260, null] },
        ),
      ),
      exhibit(
        "email",
        "Email from Tax Manager",
        fields(
          ["From:", "Tax manager"],
          ["To:", "Tax staff"],
          ["Sent:", "September 8, 2026"],
          ["Subject:", "S election status for the client list"],
        ),
        p(
          "Please update the S election status of each client in the two logs. Every one of these corporations is a domestic corporation with a calendar tax year, and, except as the logs say, each has only eligible shareholders, no more than 100 shareholders, and one class of stock. None has asked the IRS for relief for a late election or an inadvertent termination, and none will.",
        ),
        p(
          "Greystone's controller has already asked whether it could elect S status again in 2028. We will take that up separately.",
        ),
      ),
    ],
    body: [
      p(
        "You are a tax staff member updating the S election status of the firm's corporate clients. The exhibits describe the Forms 2553 filed in 2026 and the events reported by clients that were already S corporations.",
      ),
      p(
        "**Part 1.** For each corporation in column A, select in column B the date on which its S election first takes effect. " + ANY_TIMES,
      ),
      grid("elections", [330, 490], [
        [head("Corporation"), head("S election first takes effect")],
        [
          cell("Bellwether Freight Inc."),
          pick(
            ELECTION_DATES,
            "January 1, 2027",
            "To take effect for 2026, the election had to be filed by the 15th day of the 3rd month of the year, March 15, 2026. Bellwether filed on March 27 and asked for no late-election relief, so the election is treated as made for the following year (§1362(b)(3)).",
          ),
        ],
        [
          cell("Copperleaf Dental Studio Inc."),
          pick(
            ELECTION_DATES,
            "January 1, 2027",
            "The election was filed on time, but an election filed during the year it is to take effect also needs the consent of everyone who held stock earlier in that year. Hal Brenner held stock until January 20 and refused, so the election is treated as made for 2027 (§1362(b)(2)).",
          ),
        ],
        [
          cell("Driftwood Analytics Inc."),
          pick(
            ELECTION_DATES,
            "The first day of its 2026 tax year",
            "A new corporation's first tax year begins on the earliest of the dates it has shareholders, acquires assets or begins business: April 1, 2026, not the January 6 incorporation date. The 2 months and 15 days run from April 1 to June 15, so the June 12 filing is timely and the election takes effect on April 1, 2026.",
          ),
        ],
        [
          cell("Elmstead Brewing Inc."),
          pick(
            ELECTION_DATES,
            "No date: the corporation is not eligible",
            "A partnership is not an eligible shareholder (§1361(b)(1)(B)), so Elmstead is not a small business corporation while Elmstead Partners LP owns stock, however small its share. A timely filing and full consents do not cure that.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each corporation in column A, select in column B the date on which its S election ends as a result of the event reported. " + ANY_TIMES,
      ),
      grid("terminations", [330, 490], [
        [head("Corporation"), head("S election ends")],
        [
          cell("Fernhill Orchards Inc."),
          pick(
            TERMINATION_DATES,
            "January 1, 2026",
            "A revocation needs the consent of shareholders holding more than half of all shares, voting and nonvoting: 520 ÷ 1,000 = 52%. Filed by March 15 with no date named, it takes effect at the start of the current year, January 1, 2026 (§1362(d)(1)(C)).",
          ),
        ],
        [
          cell("Greystone Tile Inc."),
          pick(
            TERMINATION_DATES,
            "January 1, 2027",
            "Holders of 65% may revoke, but a revocation filed after the 15th day of the 3rd month that names no date takes effect at the start of the following year. Greystone is an S corporation for all of 2026.",
          ),
        ],
        [
          cell("Ironwood Signs Inc."),
          pick(
            TERMINATION_DATES,
            "The date of the event",
            "A corporation is not an eligible shareholder. When Ironwood ceased to qualify, the election ended on and after that date (§1362(d)(2)(B)): its S short year ends August 17 and its C short year begins August 18, 2026. The size of the sale does not matter.",
          ),
        ],
        [
          cell("Juno Bakehouse Inc."),
          pick(
            TERMINATION_DATES,
            "The election does not end",
            "An estate is an eligible shareholder (§1361(b)(1)(B)), so the shareholder's death and the estate's holding of her shares do not affect the election.",
          ),
        ],
        [
          cell("Kittredge Holdings Inc."),
          pick(
            TERMINATION_DATES,
            "January 1, 2026",
            "An S corporation with accumulated E&P from C corporation years whose passive investment income exceeds 25% of gross receipts for three consecutive years loses its election at the start of the next year (§1362(d)(3)). The third year was 2025, so the election ends January 1, 2026.",
          ),
        ],
        [
          cell("Larch Valley Farms Inc."),
          pick(
            TERMINATION_DATES,
            "The election does not end",
            "The passive investment income test applies only to a corporation that has accumulated E&P from C corporation years. Larch Valley has always been an S corporation and has none, so its passive income cannot end the election.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-REG-00048",
    title: "Tax preparation: Form 1120 from a trial balance",
    blueprint: "V-B-1",
    skill: "Application",
    reference: "/reg/taxation-of-entities/c-corporation",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "trial-balance",
        "Trial Balance",
        p("**Quillfeather Paper Co.**\n**Adjusted trial balance, December 31, 2026 (before closing)**"),
        table(
          ["Account", "Debit ($)", "Credit ($)"],
          [
            ["Cash", "184,000", ""],
            ["Accounts receivable", "410,000", ""],
            ["Allowance for doubtful accounts", "", "31,000"],
            ["Inventory", "520,000", ""],
            ["Investment in municipal bonds", "100,000", ""],
            ["Investment in corporate bonds", "80,000", ""],
            ["Prepaid expenses", "12,000", ""],
            ["Cash surrender value of officer life insurance", "18,000", ""],
            ["Property and equipment", "1,150,000", ""],
            ["Accumulated depreciation", "", "430,000"],
            ["Accounts payable", "", "265,000"],
            ["Accrued compensation", "", "50,000"],
            ["Accrued expenses", "", "24,000"],
            ["Income taxes payable", "", "9,000"],
            ["Note payable, bank", "", "200,000"],
            ["Common stock", "", "100,000"],
            ["Retained earnings, January 1, 2026", "", "1,237,000"],
            ["Dividends declared", "40,000", ""],
            ["Sales", "", "3,050,000"],
            ["Sales returns and allowances", "50,000", ""],
            ["Cost of goods sold", "1,660,000", ""],
            ["Interest income, corporate bonds", "", "6,000"],
            ["Interest income, municipal bonds", "", "4,000"],
            ["Gain on sale of investments", "", "9,000"],
            ["Loss on sale of investments", "2,000", ""],
            ["Officers' compensation", "240,000", ""],
            ["Salaries and wages", "410,000", ""],
            ["Repairs and maintenance", "18,000", ""],
            ["Bad debt expense", "22,000", ""],
            ["Rent expense", "96,000", ""],
            ["Payroll taxes", "52,000", ""],
            ["State income tax expense", "18,000", ""],
            ["Property taxes", "9,000", ""],
            ["Interest expense", "14,000", ""],
            ["Depreciation expense", "85,000", ""],
            ["Advertising", "27,000", ""],
            ["401(k) matching contributions", "21,000", ""],
            ["Employee health insurance", "38,000", ""],
            ["Meals with customers", "12,000", ""],
            ["Entertainment of customers", "8,000", ""],
            ["Fines", "2,500", ""],
            ["Officer life insurance premiums", "5,000", ""],
            ["Office supplies and utilities", "31,000", ""],
            ["Property and liability insurance", "16,000", ""],
            ["Legal and accounting", "11,000", ""],
            ["Political contribution", "1,500", ""],
            ["Federal income tax expense", "52,000", ""],
            ["**Totals**", "**5,415,000**", "**5,415,000**"],
          ],
          { widths: [null, 150, 150], align: ["left", "right", "right"] },
        ),
      ),
      exhibit(
        "notes",
        "Notes from the Controller",
        p("**Quillfeather Paper Co.**\n**Notes for the 2026 return, from the controller**"),
        ol(
          "Officers' compensation includes two bonuses accrued on December 31, 2026: $30,000 for Ruth Quill, president, who owns 70% of the stock, paid January 20, 2027; and $20,000 for Sam Ortega, vice president, who owns 5% and is not related to Ruth, paid March 2, 2027. Both officers report income on the cash method.",
          "The books use the allowance method. Accounts written off as uncollectible during 2026 totaled $15,000, and nothing was recovered.",
          "Tax depreciation on Form 4562 is $112,000 ($64,000 of MACRS and $48,000 of bonus depreciation). No depreciation is included in cost of goods sold.",
          "The investments sold were common stock: a gain of $9,000 on shares held for three years and a loss of $2,000 on shares held for eight months.",
          "Interest expense is on a working capital loan; none of the loan was used to buy the bonds. Quillfeather's average annual gross receipts for 2023-2025 were $2.7 million, far below the small business gross receipts threshold, so the business interest limit does not apply.",
          "Meals are business meals with customers. Entertainment is tickets to hockey games for customers. The fines are for overweight trucks, paid to the state. Quillfeather is the beneficiary of the officer life insurance policy. The political contribution went to a candidate for governor.",
          "Federal income tax expense is the book provision, current and deferred.",
        ),
      ),
    ],
    body: [
      p(
        "Quillfeather Paper Co. is a calendar-year C corporation that distributes paper goods and uses the accrual method of accounting. It made no charitable contributions and received no dividends in 2026, and it has no net operating loss or capital loss carryovers. You are preparing its 2026 Form 1120 from the trial balance and the controller's notes in the exhibits.",
      ),
      p(
        "Complete the excerpt of Form 1120, page 1, below by entering the amount for each line that has an entry box. Enter whole numbers, and enter a zero for any amount that is nil. The lines shown without an entry box are already correct.",
      ),
      grid("form-1120", [80, 520, 220], [
        [head("Line"), head("Form 1120, page 1"), head("Amount ($)")],
        [cell("1c"), cell("Gross receipts or sales, less returns and allowances"), cell("3,000,000", "right")],
        [cell("2"), cell("Cost of goods sold"), cell("1,660,000", "right")],
        [cell("3"), cell("Gross profit"), cell("1,340,000", "right")],
        [
          cell("5"),
          cell("Interest"),
          num(
            6000,
            "Only the $6,000 of interest on the corporate bonds is taxable. Interest on state and local (municipal) bonds is excluded from gross income under §103, for a corporation as for an individual.",
          ),
        ],
        [
          cell("8"),
          cell("Capital gain net income"),
          num(
            7000,
            "The $9,000 long-term gain and the $2,000 short-term loss on the stock are netted: $9,000 - $2,000 = $7,000 of capital gain net income from Schedule D.",
          ),
        ],
        [
          cell("11"),
          cell("Total income"),
          num(
            1353000,
            "Gross profit of $1,340,000 + $6,000 interest + $7,000 capital gain net income = $1,353,000. The municipal bond interest is left out.",
          ),
        ],
        [
          cell("12"),
          cell("Compensation of officers"),
          num(
            210000,
            "$240,000 - $30,000. Ruth owns more than 50% of the stock, so she and Quillfeather are related (§267(b)), and an accrual-method corporation cannot deduct an amount owed to a related cash-method person until the year that person includes it in income (§267(a)(2)): 2027. Sam's bonus, paid within 2½ months of year end to an unrelated officer, is deductible in 2026.",
          ),
        ],
        [cell("13"), cell("Salaries and wages"), cell("410,000", "right")],
        [cell("14"), cell("Repairs and maintenance"), cell("18,000", "right")],
        [
          cell("15"),
          cell("Bad debts"),
          num(
            15000,
            "For tax, a business deducts bad debts under the specific charge-off method when accounts become worthless: the $15,000 written off. The $22,000 book provision under the allowance method is not deductible.",
          ),
        ],
        [cell("16"), cell("Rents"), cell("96,000", "right")],
        [
          cell("17"),
          cell("Taxes and licenses"),
          num(
            79000,
            "$52,000 payroll taxes + $18,000 state income tax + $9,000 property taxes = $79,000. Federal income tax is not deductible (§275), so the $52,000 provision is left out.",
          ),
        ],
        [cell("18"), cell("Interest"), cell("14,000", "right")],
        [
          cell("20"),
          cell("Depreciation (Form 4562)"),
          num(
            112000,
            "The return uses tax depreciation from Form 4562, $112,000 of MACRS and bonus depreciation, not the $85,000 of book depreciation.",
          ),
        ],
        [cell("22"), cell("Advertising"), cell("27,000", "right")],
        [cell("23"), cell("Pension, profit-sharing, etc., plans"), cell("21,000", "right")],
        [cell("24"), cell("Employee benefit programs"), cell("38,000", "right")],
        [
          cell("26"),
          cell("Other deductions"),
          num(
            64000,
            "$6,000 (50% of the $12,000 of customer meals) + $31,000 office supplies and utilities + $16,000 insurance + $11,000 legal and accounting = $64,000. Entertainment (§274(a)), fines paid to a government (§162(f)), premiums on life insurance that benefits the corporation (§264) and political contributions (§162(e)) are not deductible.",
          ),
        ],
        [
          cell("28"),
          cell("Taxable income before net operating loss deduction and special deductions"),
          num(
            249000,
            "Total deductions are $210,000 + $410,000 + $18,000 + $15,000 + $96,000 + $79,000 + $14,000 + $112,000 + $27,000 + $21,000 + $38,000 + $64,000 = $1,104,000, and $1,353,000 - $1,104,000 = $249,000. Dividends declared are distributions, never deductions.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-REG-00049",
    title: "Tax preparation: reviewing a draft Form 1120-S and its diagnostics",
    blueprint: "V-C-2",
    skill: "Analysis",
    reference: "/reg/taxation-of-entities/reviewing-forms-1120-s-and-1065",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "source",
        "Source Data",
        p("**Larkspur Dental Lab Inc.**\n**Summary of 2026 income and expenses, tax basis, with notes**"),
        table(
          ["Account", "Amount ($)"],
          [
            ["Gross receipts", "1,640,000"],
            ["Cost of goods sold", "(520,000)"],
            ["Gain on sale of land (note 1)", "25,000"],
            ["Gain on sale of milling machine (note 2)", "6,000"],
            ["Rent received from second-floor tenant (note 3)", "36,000"],
            ["Officer salaries: Mira Castellan $140,000, Joel Pratt $90,000", "(230,000)"],
            ["Other salaries and wages", "(310,000)"],
            ["Repairs", "(22,000)"],
            ["Payroll taxes $41,000 and property taxes $12,000", "(53,000)"],
            ["Interest on equipment loan", "(16,000)"],
            ["Depreciation per Form 4562 (no §179)", "(70,000)"],
            ["Advertising", "(12,000)"],
            ["401(k) matching contributions", "(24,000)"],
            ["Health insurance premiums (note 4)", "(68,000)"],
            ["Insurance", "(14,000)"],
            ["Meals with dentists and clients", "(10,000)"],
            ["Contribution to a state senate campaign", "(3,000)"],
            ["Office expense and utilities", "(38,000)"],
            ["Professional fees", "(9,000)"],
          ],
          { widths: [null, 160], align: ["left", "right"] },
        ),
        p("Cash distributions, not included above: $64,000 to Mira Castellan and $16,000 to Joel Pratt."),
        ol(
          "The land was a parking lot used in the business since 2019. It was sold in September 2026 for $25,000 more than its cost.",
          "The milling machine cost $40,000 in 2022, and $30,000 of depreciation was claimed on it. It was sold in May 2026 for $16,000.",
          "Larkspur owns its two-story building. Since 2024 it has leased the second floor to an unrelated insurance agency, providing no services beyond the space. Of the expenses above, $9,000 of depreciation, $4,000 of property taxes and $2,000 of insurance are for the second floor.",
          "Premiums: $42,000 for employees who own no stock, $15,000 for Mira and $11,000 for Joel.",
        ),
      ),
      exhibit(
        "draft",
        "Draft Form 1120-S",
        p("**Larkspur Dental Lab Inc.**\n**Draft 2026 Form 1120-S, prepared by staff (selected lines)**"),
        table(
          ["Line", "Description", "Amount ($)"],
          [
            ["Page 1, 1c", "Gross receipts", "1,640,000"],
            ["Page 1, 2", "Cost of goods sold", "520,000"],
            ["Page 1, 4", "Net gain from Form 4797", "31,000"],
            ["Page 1, 5", "Other income (rent)", "36,000"],
            ["Page 1, 6", "Total income", "1,187,000"],
            ["Page 1, 7", "Compensation of officers", "230,000"],
            ["Page 1, 8", "Salaries and wages", "310,000"],
            ["Page 1, 9", "Repairs and maintenance", "22,000"],
            ["Page 1, 12", "Taxes and licenses", "53,000"],
            ["Page 1, 13", "Interest", "16,000"],
            ["Page 1, 14", "Depreciation", "70,000"],
            ["Page 1, 16", "Advertising", "12,000"],
            ["Page 1, 17", "Pension, profit-sharing, etc., plans", "24,000"],
            ["Page 1, 18", "Employee benefit programs", "68,000"],
            ["Page 1, 20", "Other deductions (insurance, 50% of meals, political contribution, office expense, professional fees)", "69,000"],
            ["Page 1, 21", "Total deductions", "874,000"],
            ["Page 1, 22", "Ordinary business income", "313,000"],
            ["Schedule K, 2", "Net rental real estate income", "0"],
            ["Schedule K, 9", "Net section 1231 gain", "0"],
            ["Schedule K, 16c", "Nondeductible expenses (50% of meals)", "5,000"],
            ["Schedule K, 16d", "Distributions", "80,000"],
          ],
          { widths: [130, null, 130], align: ["left", "left", "right"] },
        ),
      ),
      exhibit(
        "messages",
        "Software Messages",
        p("**Messages raised by the tax software on the draft return**"),
        table(
          ["No.", "Message"],
          [
            ["1", "Other income (page 1, line 5) includes $36,000 coded as rent from real property."],
            ["2", "Net gain from Form 4797 (page 1, line 4) includes $25,000 described as gain on sale of land held more than one year."],
            ["3", "Employee benefit programs (page 1, line 18) include $26,000 of health insurance premiums for more-than-2% shareholders."],
            ["4", "Other deductions (page 1, line 20) include an account coded as political contributions, $3,000."],
            ["5", "Net gain from Form 4797 (page 1, line 4) includes $6,000 of ordinary gain from Form 4797, Part II. Confirm treatment."],
          ],
          { widths: [60, null] },
        ),
      ),
    ],
    body: [
      p(
        "Larkspur Dental Lab Inc. makes crowns and dentures for dental practices. It has been a calendar-year S corporation since it was formed in 2017. Mira Castellan, its president, owns 80% of the stock, and Joel Pratt, its vice president, owns 20%; both work in the business full time. A staff member has prepared a draft 2026 Form 1120-S, and the tax software has raised five messages. You are reviewing the draft.",
      ),
      p(
        "**Part 1.** For each software message in column A, select in column B how the reviewer should resolve it. " + ANY_TIMES,
      ),
      grid("messages", [330, 490], [
        [head("Software message"), head("Resolution")],
        [
          cell("1. Rent from real property in other income"),
          pick(
            RESOLUTIONS,
            "Move the rent and the related expenses to Form 8825",
            "Page 1 is for the trade or business only. Renting the second floor is a separate rental real estate activity, so the rent and the expenses that belong to it ($9,000 + $4,000 + $2,000 = $15,000) go on Form 8825, and the net $21,000 goes to Schedule K, line 2. Moving only the rent would leave the floor's expenses reducing ordinary business income.",
          ),
        ],
        [
          cell("2. Gain on sale of land in line 4"),
          pick(
            RESOLUTIONS,
            "Move the amount to a separately stated income or deduction line of Schedule K",
            "Land used in the business for more than a year is §1231 property, and land is not depreciable, so none of the gain is recapture. A §1231 gain is separately stated (Schedule K, line 9), because each shareholder nets it with his or her own §1231 gains and losses.",
          ),
        ],
        [
          cell("3. Health insurance premiums for more-than-2% shareholders"),
          pick(
            RESOLUTIONS,
            "Reclassify to another line of page 1; ordinary business income does not change",
            "Mira and Joel each own more than 2%, so they are treated like partners for fringe benefits. Larkspur deducts their premiums as compensation (line 7, since both are officers) and includes them in their W-2 wages, not as an employee benefit program. Both lines are deductions, so ordinary business income does not change.",
          ),
        ],
        [
          cell("4. Political contributions in other deductions"),
          pick(
            RESOLUTIONS,
            "Move the amount to nondeductible expenses on Schedule K, line 16c",
            "Political contributions are not deductible by anyone (§162(e)), so they are not a separately stated deduction either. They are reported on Schedule K, line 16c, and reduce the shareholders' stock basis.",
          ),
        ],
        [
          cell("5. Ordinary gain from Form 4797, Part II"),
          pick(
            RESOLUTIONS,
            "No change: the draft is correct",
            "The machine's adjusted basis was $40,000 - $30,000 = $10,000, so the $6,000 gain on its sale for $16,000 is less than the depreciation taken and is all §1245 recapture, which is ordinary income included in ordinary business income on line 4. The reviewer clears the message with a note.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Enter the corrected amount for each line in column A after all of the needed corrections. Enter whole numbers, and enter a zero for any amount that is nil.",
      ),
      grid("corrected", [520, 300], [
        [head("Line"), head("Corrected amount ($)")],
        [
          cell("Page 1, line 7, compensation of officers"),
          num(
            256000,
            "$230,000 of officer salaries + $26,000 of premiums for Mira and Joel ($15,000 + $11,000) = $256,000. Line 18 falls to $42,000, the premiums for employees who own no stock.",
          ),
        ],
        [
          cell("Page 1, line 22, ordinary business income"),
          num(
            270000,
            "Draft $313,000 - $21,000 net rent moved to Form 8825 ($36,000 - $15,000) - $25,000 §1231 gain moved to Schedule K + $3,000 political contribution moved to line 16c = $270,000. The premium reclassification and the recapture leave it unchanged.",
          ),
        ],
        [
          cell("Schedule K, line 2, net rental real estate income"),
          num(
            21000,
            "Rent of $36,000 less the second floor's depreciation, property taxes and insurance, $9,000 + $4,000 + $2,000 = $15,000: $21,000.",
          ),
        ],
        [
          cell("Schedule K, line 9, net section 1231 gain"),
          num(
            25000,
            "The $25,000 gain on the land is the only §1231 item. The $6,000 on the machine is §1245 recapture and stays in ordinary business income.",
          ),
        ],
        [
          cell("Schedule K, line 16c, nondeductible expenses"),
          num(
            8000,
            "The disallowed half of the meals, $5,000, already reported, plus the $3,000 political contribution: $8,000.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-REG-00050",
    title: "Corporate formation under section 351: gain recognized and basis",
    blueprint: "V-B-1",
    skill: "Application",
    reference: "/reg/taxation-of-entities/c-corporation",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "agreement",
        "Subscription Agreement Excerpt",
        p("**Brightwater Kayak Co.**\n**Subscription and contribution agreement (excerpt)**\nDated June 1, 2026"),
        ol(
          "**Shares.** Brightwater Kayak Co., a newly incorporated C corporation, will issue 200 shares of common stock, its only class of stock, valued at $1,000 a share.",
          "**Alma Fischer.** In exchange for the kayaks, trailers and racks listed in Schedule 1, Alma Fischer receives 100 shares and $20,000 in cash.",
          "**Bruno Saldana.** In exchange for the waterfront lot listed in Schedule 1, subject to the mortgage listed there, which the Company assumes, Bruno Saldana receives 80 shares.",
          "**Celia Ward.** In exchange for designing the Company's brand, website and booking system before it opens, Celia Ward receives 20 shares. She transfers no property.",
          "**Closing.** All transfers and issuances occur on June 1, 2026, as one transaction.",
        ),
      ),
      exhibit(
        "schedule-1",
        "Schedule 1: Transferred Property",
        p("**Brightwater Kayak Co.**\n**Schedule 1: Property transferred on June 1, 2026**"),
        table(
          ["Transferor", "Property", "Acquired", "Adjusted basis ($)", "Fair market value ($)", "Liability assumed ($)"],
          [
            ["Alma Fischer", "Kayaks, trailers and racks", "2021", "55,000", "120,000", "0"],
            ["Bruno Saldana", "Waterfront lot", "2017", "40,000", "150,000", "70,000"],
          ],
          { align: ["left", "left", "left", "right", "right", "right"] },
        ),
        p(
          "Alma used the equipment in her kayak rental sole proprietorship from 2021; it cost $90,000, and she claimed $35,000 of depreciation. Bruno held the lot as an investment.",
        ),
      ),
      exhibit(
        "email",
        "Email from Bruno Saldana",
        fields(
          ["From:", "Bruno Saldana"],
          ["To:", "Tax senior"],
          ["Sent:", "June 10, 2026"],
          ["Subject:", "Brightwater questions"],
        ),
        p(
          "The mortgage on the lot is the loan I took out in 2022 to build the dock and boat ramp. Brightwater took it over on June 1, and the bank released me. My separate loan on my own fishing boat stays with me; Brightwater has nothing to do with it.",
        ),
        p(
          "Our attorney says that because Alma and I end up with more than 80% of the stock, nobody owes tax. Is that right? Celia also wants to know whether her 20 shares are taxable.",
        ),
      ),
    ],
    body: [
      p(
        "Alma Fischer, Bruno Saldana and Celia Ward formed Brightwater Kayak Co., a C corporation that rents kayaks and runs guided tours, on June 1, 2026. You are a tax senior at the CPA firm that advises the three shareholders and Brightwater.",
      ),
      p("**Part 1.** Using the information in the exhibits, complete the table below for each shareholder in column A:"),
      ul(
        "In column B, enter the income or gain, if any, that the shareholder recognizes on the formation. If none, enter a zero.",
        "In column C, enter the shareholder's basis in his or her Brightwater stock.",
        "Enter whole numbers.",
      ),
      grid("shareholders", [300, 250, 270], [
        [head("Shareholder"), head("Income or gain recognized ($)"), head("Basis in Brightwater stock ($)")],
        [
          cell("Alma Fischer"),
          num(
            20000,
            "Alma and Bruno transfer property and together own 180 of the 200 shares, 90%, so §351 applies. Alma realizes $120,000 - $55,000 = $65,000 but recognizes gain only to the extent of the boot she receives, the $20,000 of cash.",
          ),
          num(
            55000,
            "Basis of property transferred - boot received + gain recognized: $55,000 - $20,000 + $20,000 = $55,000.",
          ),
        ],
        [
          cell("Bruno Saldana"),
          num(
            30000,
            "A corporation's assumption of a liability with a business purpose is not boot, but when the liabilities assumed exceed the transferor's basis in the property, the excess is gain (§357(c)): $70,000 - $40,000 = $30,000.",
          ),
          num(
            0,
            "$40,000 basis of the lot - $70,000 liability assumed + $30,000 gain recognized = $0. The liability is treated as money received in computing stock basis (§358(d)).",
          ),
        ],
        [
          cell("Celia Ward"),
          num(
            20000,
            "Stock received for services is not received for property, so §351 does not protect it. Celia has compensation income equal to the value of her 20 shares, 20 × $1,000 = $20,000.",
          ),
          num(
            20000,
            "Her basis is the $20,000 she includes in income, the shares' fair market value.",
          ),
        ],
      ]),
      p("**Part 2.** Enter Brightwater's basis in each asset it received. Enter whole numbers."),
      grid("corporate-basis", [480, 340], [
        [head("Asset"), head("Brightwater's basis ($)")],
        [
          cell("Kayaks, trailers and racks"),
          num(
            75000,
            "The corporation takes the transferor's basis increased by the gain the transferor recognized (§362(a)): $55,000 + $20,000 = $75,000.",
          ),
        ],
        [
          cell("Waterfront lot"),
          num(
            70000,
            "$40,000 carryover basis + $30,000 of §357(c) gain recognized by Bruno = $70,000. Unlike a partnership, a corporation adds the gain its shareholder recognized on the transfer.",
          ),
        ],
      ]),
      p("**Part 3.** Select the best answer for each item in column A."),
      grid("concepts", [400, 420], [
        [head("Item"), head("Answer")],
        [
          cell("How Celia's 20 shares are treated in the 80% control test"),
          pick(
            [
              "Counted toward the transferors' 80%",
              "Counted in the shares outstanding but not toward the transferors' 80%",
              "Left out of the shares outstanding altogether",
              "Make the whole exchange fail §351",
            ],
            "Counted in the shares outstanding but not toward the transferors' 80%",
            "A person who receives stock only for services is not a transferor of property, so her shares do not count toward control, but they are still outstanding stock. Alma and Bruno own 180 ÷ 200 = 90%, which meets the 80% test.",
          ),
        ],
        [
          cell("The character of the income Celia recognizes"),
          pick(
            ["Ordinary income", "Short-term capital gain", "Long-term capital gain", "No income: §351 applies"],
            "Ordinary income",
            "Stock received for services is compensation, taxed as ordinary income at its $20,000 fair market value.",
          ),
        ],
      ]),
    ],
  },
];
