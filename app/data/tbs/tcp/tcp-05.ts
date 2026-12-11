import type { TbsQuestion } from "~/exam/simulation/types";
import {
  ANY_TIMES,
  SCROLL,
  cell,
  decimals,
  exhibit,
  fields,
  grid,
  head,
  num,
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

/**
 * TCP Areas III and IV: a partnership's plan for contributed land, an
 * owner's exit from a C corporation, and property transactions (§1231
 * netting and the lookback, recapture, like-kind exchanges, installment
 * sales, involuntary conversions, related party losses, the sale of a
 * business, and capital gains and losses). Written for this project, under
 * the law in force for 2026.
 */
const planning = "/tcp/entity-tax-planning";
const property = "/tcp/property-transactions";

const MONEY2: ("left" | "right")[] = ["left", "right"];
const MONEY3: ("left" | "right")[] = ["left", "right", "right"];

/* ---- TBS-TCP-00041: contributed land and §704(c) ------------------------ */

const contributedLand: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00041",
  title: "Partnership planning: contributed land, §704(c) allocations and the 7-year rule",
  blueprint: "III-D",
  skill: "Analysis",
  reference: `${planning}/tax-planning-for-partnerships`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "agreement",
      "Operating Agreement Excerpts",
      p("**Saltgrass Ridge LLC**\n**Operating Agreement (excerpts)**"),
      p("**2.1 Formation.** The Company was formed on March 15, 2022. It is classified as a partnership for federal income tax purposes and uses the calendar year."),
      p("**3.1 Initial contributions.** On March 15, 2022, Celia Ortiz contributed Parcel 9, 14 acres of undeveloped land in Kerrville Township, at an agreed value of $400,000. Her adjusted basis in Parcel 9 was $150,000. Devesh Malhotra contributed $400,000 in cash."),
      p("**4.1 Sharing.** Profits, losses and distributions are shared 50% by each member."),
      p("**4.4 Section 704(c).** Income, gain, loss and deduction with respect to property contributed by a member are allocated for tax purposes under the traditional method of Treas. Reg. §1.704-3(b)."),
      p("**5.2 Distributions in kind.** The Company may distribute property in kind to a member with the written consent of both members."),
      p("**6.1 Management.** Devesh Malhotra is the managing member."),
    ),
    exhibit(
      "capital",
      "Member Capital and Basis Schedule",
      p("**Saltgrass Ridge LLC**\n**Member capital accounts and outside basis**\n**As of December 1, 2026**"),
      table(
        ["", "Celia Ortiz", "Devesh Malhotra"],
        [
          ["Book capital account, March 15, 2022", "$400,000", "$400,000"],
          ["Net income allocated, 2022 through November 2026", "95,000", "95,000"],
          ["Distributions of cash, 2022 through November 2026", "(55,000)", "(55,000)"],
          ["**Book capital account, December 1, 2026**", "**$440,000**", "**$440,000**"],
          ["Tax basis of interest, March 15, 2022", "$150,000", "$400,000"],
          ["Net income allocated (book and tax are the same)", "95,000", "95,000"],
          ["Distributions of cash", "(55,000)", "(55,000)"],
          ["**Tax basis of interest, December 1, 2026**", "**$190,000**", "**$440,000**"],
        ],
        { widths: [null, 150, 160], align: MONEY3 },
      ),
      p("The Company has no liabilities. Its only assets are Parcel 9 (tax basis $150,000; book value $400,000) and $480,000 in a money market account. It leases Parcel 9 to a neighboring farm for about $19,000 a year and holds no receivables, inventory or other property."),
    ),
    exhibit(
      "email",
      "Email from Managing Member",
      fields(
        ["From:", "Devesh Malhotra, Managing Member, Saltgrass Ridge LLC"],
        ["To:", "Tax senior"],
        ["Sent:", "December 2, 2026"],
        ["Subject:", "Parcel 9 before year end"],
      ),
      p("Celia and I need to decide what to do with Parcel 9, and we would like your numbers on three possibilities."),
      p("**Proposal 1.** Sell Parcel 9 to Brightfield Homes, an unrelated developer, which has offered $460,000 in cash, closing December 18, 2026. Our appraiser's report puts the value at $460,000 as of November 30, 2026."),
      p("**Proposal 2.** Distribute Parcel 9 to me on December 18, 2026, so that I can build on it myself. Celia would receive nothing in this distribution; we would even up our capital accounts some other way next year."),
      p("**Proposal 3.** If we turn Brightfield down and the market softens, the appraiser thinks a sale in 2027 could bring as little as $350,000. Assume that sale happens with nothing else changed, and show us how the gain or loss would be split under our agreement. Our attorney also asked how it would have come out if the agreement had used the remedial method instead."),
      p("Celia also wants to know how long we would have to wait before a distribution of the land to me would cost her nothing. The farm lease continues whatever we decide."),
      p("Dev"),
    ),
  ],
  body: [
    p("Saltgrass Ridge LLC is a calendar-year limited liability company classified as a partnership. Its two members, Celia Ortiz and Devesh (Dev) Malhotra, share profits, losses and distributions equally. You are the tax senior who prepares the Company's Form 1065, and Dev has asked you to compare the tax results of the proposals in his email. Use the exhibits above."),
    p("For each item in column A, enter in column B the amount described. Each proposal is independent of the others."),
    ul(
      "Enter whole numbers.",
      "Enter a loss as a negative number, using a leading minus sign.",
      "If the member recognizes no gain or loss, enter a zero.",
      "Ignore the Company's income for the period after November 30, 2026.",
    ),
    grid("amounts", [560, 250], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Proposal 1, sale for $460,000: gain allocated to Celia"),
        num(
          280000,
          "Under §704(c), the $250,000 of gain built in at contribution ($400,000 agreed value - $150,000 basis) is allocated to Celia, who contributed the land. Only the $60,000 of appreciation after the contribution ($460,000 - $400,000) is shared: $250,000 + 50% × $60,000 = $280,000.",
        ),
      ],
      [
        cell("Proposal 1, sale for $460,000: gain allocated to Dev"),
        num(
          30000,
          "Dev shares only the appreciation after the contribution: 50% × ($460,000 - $400,000) = $30,000. The Company's tax gain is $460,000 - $150,000 = $310,000, and $280,000 + $30,000 = $310,000. Splitting the whole $310,000 equally ($155,000 each) ignores §704(c).",
        ),
      ],
      [
        cell("Proposal 2, distribution to Dev: gain Celia recognizes in 2026"),
        num(
          250000,
          "Under §704(c)(1)(B), when contributed property is distributed to another partner within 7 years of the contribution, the contributor recognizes the gain that §704(c) would have allocated to her had the property been sold for its value at the distribution. A sale for $460,000 would have allocated her the $250,000 of built-in gain; the $60,000 of later appreciation is not included. She recognizes it even though she receives nothing.",
        ),
      ],
      [
        cell("Proposal 2: Dev's basis in Parcel 9"),
        num(
          400000,
          "Celia's $250,000 of gain increases the Company's basis in the land to $150,000 + $250,000 = $400,000 just before the distribution. Dev takes the Company's basis, limited to his outside basis; his $440,000 basis is larger, so his basis in Parcel 9 is $400,000. The land's $460,000 value and its old $150,000 basis are both wrong.",
        ),
      ],
      [
        cell("Proposal 2: Dev's basis in his interest in the Company after the distribution"),
        num(
          40000,
          "A nonliquidating distribution of property reduces the partner's outside basis by the basis he takes in the property: $440,000 - $400,000 = $40,000. Dev receives no money, so he recognizes no gain.",
        ),
      ],
      [
        cell("Proposal 3, sale for $350,000, under the operating agreement: gain or loss allocated to Celia"),
        num(
          200000,
          "The tax gain is $350,000 - $150,000 = $200,000, less than Celia's $250,000 of built-in gain. Under the traditional method, the ceiling rule limits allocations to the tax items that actually exist, so the whole $200,000 goes to Celia.",
        ),
      ],
      [
        cell("Proposal 3, sale for $350,000, under the operating agreement: gain or loss allocated to Dev"),
        num(
          0,
          "There is a book loss of $400,000 - $350,000 = $50,000, and Dev's share of it is $25,000. Under the traditional method the Company has only a tax gain to allocate, so the ceiling rule leaves Dev with no tax loss at all, although he bears half of the economic loss.",
        ),
      ],
      [
        cell("Proposal 3, sale for $350,000, had the agreement used the remedial method: gain or loss allocated to Dev"),
        num(
          -25000,
          "The remedial method creates a notional tax loss for the noncontributing partner equal to his share of the book loss, $25,000, and an equal amount of notional gain for the contributor, whose gain would be $200,000 + $25,000 = $225,000. It removes the ceiling rule's distortion.",
        ),
      ],
    ]),
    p("Select from the list the answer to Celia's question."),
    grid("timing", [470, 345], [
      [head("Question"), head("Answer")],
      [
        cell("The earliest time at which the Company could distribute Parcel 9 to Dev without Celia recognizing her precontribution gain"),
        pick(
          [
            "After March 15, 2024 (2 years after the contribution)",
            "After March 15, 2027 (5 years after the contribution)",
            "After March 15, 2029 (7 years after the contribution)",
            "After December 31, 2029",
            "Never; the gain is triggered whenever the land goes to another member",
          ],
          "After March 15, 2029 (7 years after the contribution)",
          "Section 704(c)(1)(B) reaches distributions of contributed property to another partner within 7 years after the contribution. Celia contributed Parcel 9 on March 15, 2022, so a distribution after March 15, 2029, triggers no precontribution gain. Two years is the presumption period for disguised sales, and 5 years is an S corporation's built-in gains recognition period; neither governs here.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-TCP-00042: selling the stock or the assets --------------------- */

const ownerExit: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00042",
  title: "Owner exit: sale of C corporation stock versus an asset sale and liquidation",
  blueprint: "III-B",
  skill: "Analysis",
  reference: `${planning}/formation-and-liquidation`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "loi",
      "Letter of Intent Summary",
      p("**Corvane Scientific LLC**\n**Summary of nonbinding letter of intent to acquire Thistledown Instruments Inc.**\n**November 9, 2026**"),
      p("Corvane Scientific LLC is not related to Thistledown or to either of its shareholders. It offers the shareholders a choice of two structures, each closing on December 15, 2026."),
      table(
        ["Term", "Offer 1: stock purchase", "Offer 2: asset purchase"],
        [
          ["What Corvane buys", "All 1,000 outstanding shares of Thistledown", "All of Thistledown's operating assets: receivables, inventory, equipment, building, land, trade name, customer relationships and goodwill"],
          ["Price", "$4,000,000 in cash ($4,000 a share)", "$4,600,000 in cash, paid to Thistledown"],
          ["Liabilities", "Thistledown pays all of its liabilities from its cash on hand before closing", "Same; Corvane assumes no liabilities"],
          ["After closing", "Thistledown continues as Corvane's subsidiary", "Thistledown pays its tax, adopts a plan of complete liquidation and distributes all its remaining cash to its shareholders before December 31, 2026"],
          ["Consulting", "Mara Ellison consults for Corvane for 2 years at $120,000 a year", "Same"],
        ],
        { widths: [150, null, null] },
      ),
    ),
    exhibit(
      "assets",
      "Thistledown Asset Schedule",
      p("**Thistledown Instruments Inc.**\n**Operating assets: tax basis and appraised value**\n**Projected at December 15, 2026**"),
      table(
        ["Asset", "Adjusted tax basis", "Appraised value"],
        [
          ["Accounts receivable (accrual method)", "$310,000", "$310,000"],
          ["Inventory", "540,000", "620,000"],
          ["Machinery and equipment (accumulated depreciation $1,150,000)", "260,000", "700,000"],
          ["Building", "520,000", "1,050,000"],
          ["Land", "170,000", "300,000"],
          ["Trade name, customer relationships and goodwill (developed by Thistledown)", "0", "1,620,000"],
          ["**Total**", "**$1,800,000**", "**$4,600,000**"],
        ],
        { widths: [null, 150, 150], align: MONEY3 },
      ),
      p("After paying its liabilities, Thistledown will hold no cash or other assets apart from those listed. It has no net operating loss or capital loss carryovers."),
    ),
    exhibit(
      "register",
      "Shareholder Register",
      p("**Thistledown Instruments Inc.**\n**Stock register (1,000 shares of common stock outstanding)**"),
      table(
        ["Shareholder", "Shares", "Acquired", "Tax basis"],
        [
          ["Mara Ellison", "700", "At formation, 2008", "$210,000"],
          ["Rafael Ostrowski", "300", "Bought from a retiring founder, June 1, 2023", "$540,000"],
        ],
        { widths: [null, 80, 230, 110], align: ["left", "right", "left", "right"] },
      ),
    ),
    exhibit(
      "email",
      "Email from Mara Ellison",
      fields(
        ["From:", "Mara Ellison, President, Thistledown Instruments Inc."],
        ["To:", "Tax manager"],
        ["Sent:", "November 12, 2026"],
        ["Subject:", "Corvane's two offers"],
      ),
      p("Rafael and I need to tell Corvane by the end of the month which structure we want. Our banker says Corvane is offering more for the assets because it gets to write them off. A friend who sold her S corporation last year told me the asset sale cost her nothing extra, so we are leaning that way."),
      p("Thistledown is a C corporation and always has been. For your comparison, assume Thistledown pays federal income tax at 21% on its gain, and that every gain Rafael or I report is long-term capital gain taxed at 23.8% (20% plus the 3.8% net investment income tax); none of our shares qualifies for the §1202 exclusion. Ignore state taxes, my consulting fees, and Thistledown's operating income for 2026."),
      p("Mara"),
    ),
  ],
  body: [
    p("Thistledown Instruments Inc., a calendar-year C corporation, makes precision laboratory scales. Its two shareholders, Mara Ellison and Rafael Ostrowski, have received the offers summarized in the exhibits from Corvane Scientific LLC. You are the tax manager advising the shareholders, and Mara has asked you to compare the two structures."),
    p("For each item in column A, enter in column B the amount described, using the assumptions in Mara's email. Enter whole numbers."),
    grid("amounts", [560, 250], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Offer 1: gain Mara recognizes on the sale of her shares"),
        num(
          2590000,
          "Mara receives 70% × $4,000,000 = $2,800,000 for her 700 shares, less her $210,000 basis = $2,590,000. A sale of the stock is taxed once, to the shareholders; Thistledown recognizes nothing.",
        ),
      ],
      [
        cell("Offer 1: gain Rafael recognizes on the sale of his shares"),
        num(
          660000,
          "Rafael receives 30% × $4,000,000 = $1,200,000, less his $540,000 basis = $660,000. He has held the shares since June 1, 2023, so the gain is long-term.",
        ),
      ],
      [
        cell("Offer 2: Thistledown's federal income tax on the sale of its assets"),
        num(
          588000,
          "Thistledown's gain is $4,600,000 - $1,800,000 = $2,800,000, taxed at 21%: $588,000. A C corporation has no capital gain rate preference, so whether part of the gain is depreciation recapture does not change its tax.",
        ),
      ],
      [
        cell("Offer 2: total cash Thistledown distributes to its shareholders in liquidation"),
        num(
          4012000,
          "Thistledown distributes what is left after its tax: $4,600,000 - $588,000 = $4,012,000.",
        ),
      ],
      [
        cell("Offer 2: gain Mara recognizes on the liquidating distribution"),
        num(
          2598400,
          "Under §331 a shareholder treats a liquidating distribution as received in exchange for the stock. Mara receives 70% × $4,012,000 = $2,808,400, less her $210,000 basis = $2,598,400. This is the second level of tax on the same appreciation.",
        ),
      ],
      [
        cell("The lowest total price Corvane could pay for all the stock that would leave the two shareholders together with as much cash after tax as Offer 2"),
        num(
          4012000,
          "Each shareholder's tax depends only on the amount received and the shareholder's basis, and the bases are the same under both offers. The shareholders are equally well off after tax when they receive the same amount before tax, so the break-even stock price is the $4,012,000 they would receive in the liquidation.",
        ),
      ],
    ]),
    p("For each question in column A, select the best answer in column B."),
    grid("choices", [330, 485], [
      [head("Question"), head("Answer")],
      [
        cell("Which offer leaves the two shareholders with more cash after all federal income taxes, and by how much in total?"),
        pick(
          [
            "Offer 1, by $130,800",
            "The offers leave them with the same amount",
            "Offer 2, by $9,144",
            "Offer 2, by $12,000",
            "Offer 2, by $457,200",
          ],
          "Offer 2, by $9,144",
          "Offer 1 nets $4,000,000 - 23.8% × ($4,000,000 - $750,000) = $3,226,500. Offer 2 nets $4,012,000 - 23.8% × ($4,012,000 - $750,000) = $3,235,644, which is $9,144 more (76.2% × the extra $12,000). $12,000 ignores the shareholders' tax, $457,200 ignores Thistledown's tax, and $130,800 in favor of Offer 1 taxes the shareholders on the whole $4,600,000 price instead of the $4,012,000 they receive.",
        ),
      ],
      [
        cell("Why is Corvane willing to pay $600,000 more under Offer 2?"),
        pick(
          [
            "It takes a cost basis in the assets and can recover the price through depreciation and amortization, including 15-year amortization of the goodwill",
            "It inherits Thistledown's tax attributes, including its $1,800,000 basis in the assets",
            "It avoids the 21% tax that Thistledown would owe on its assets under Offer 1",
            "It can deduct the whole price in 2026 under 100% bonus depreciation",
          ],
          "It takes a cost basis in the assets and can recover the price through depreciation and amortization, including 15-year amortization of the goodwill",
          "A buyer of assets takes a cost basis, so the $4,600,000 is recovered through depreciation, cost of goods sold and §197 amortization. A buyer of stock keeps the corporation's old $1,800,000 basis in its assets. Thistledown owes no tax on its assets under Offer 1, and bonus depreciation does not reach goodwill, land or the building.",
        ),
      ],
      [
        cell("Mara's friend sold an S corporation. Had Thistledown been an S corporation since its formation, how would the gain under Offer 2 have been taxed?"),
        pick(
          [
            "Twice, as for a C corporation, because the assets are sold before the liquidation",
            "Once, to the shareholders, with recapture on the equipment passing through as ordinary income",
            "Once, at the corporate level at 21%, with no tax to the shareholders",
            "Not at all until the shareholders sell the cash they receive",
          ],
          "Once, to the shareholders, with recapture on the equipment passing through as ordinary income",
          "An S corporation's gain on an asset sale passes through to its shareholders and raises their stock basis, so the liquidating distribution produces little or no further gain: one level of tax. The character passes through too, so §1245 recapture on the equipment is ordinary income. With no C corporation history, there is no built-in gains tax.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-TCP-00043: §1231 netting and the lookback ---------------------- */

const SECTION_1231 = [
  "§1231 gain or loss, netted with the other §1231 items",
  "Ordinary, because the year's casualty and theft losses exceed its casualty and theft gains",
  "Ordinary, because the asset was held one year or less",
  "Ordinary, as §1245 recapture",
  "Long-term capital gain or loss, outside §1231",
  "Short-term capital gain or loss",
];
const treat1231 = picker(SECTION_1231);

const lookback: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00043",
  title: "Section 1231: casualty netting, the main netting and the 5-year lookback",
  blueprint: "IV-B",
  skill: "Application",
  reference: `${property}/gains-and-losses-on-asset-disposition`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "dispositions",
      "2026 Asset Disposition Worksheet",
      p("**Vance Landscape Supply (Marisol Vance, sole proprietor)**\n**Dispositions of property, tax year 2026**\n**Prepared from the fixed asset ledger and Form 1099-B**"),
      table(
        ["No.", "Asset", "Acquired", "Disposed", "How", "Adjusted basis", "Amount realized", "Gain (loss)"],
        [
          ["1", "Land, former storage yard", "6/2014", "3/2026", "Sale", "$90,000", "$175,000", "$85,000"],
          ["2", "Showroom building (cost $351,000, depreciation $90,000)", "3/2016", "3/2026", "Sale", "261,000", "231,000", "(30,000)"],
          ["3", "Dump truck (cost $72,000, depreciation $50,000)", "5/2023", "6/2026", "Sale", "22,000", "64,000", "42,000"],
          ["4", "Storage shed (cost $24,000, depreciation $9,000)", "9/2018", "8/2026", "Destroyed by storm", "15,000", "20,000", "5,000"],
          ["5", "Forklift (cost $30,000, depreciation $21,000)", "2/2022", "10/2026", "Stolen", "9,000", "0", "(9,000)"],
          ["6", "Compact loader", "1/2026", "11/2026", "Sale", "48,000", "41,000", "(7,000)"],
          ["7", "200 shares of Norland Utilities (investment)", "2/2023", "7/2026", "Sale", "19,000", "30,000", "11,000"],
        ],
        {
          widths: [40, null, 75, 75, 95, 95, 95, 90],
          align: ["left", "left", "left", "left", "left", "right", "right", "right"],
        },
      ),
      p("The showroom and the storage shed are buildings, depreciated straight-line. Marisol elected out of bonus depreciation in every year she placed property in service, so the depreciation shown is the full amount allowable. The compact loader was placed in service and sold in 2026, so no depreciation was allowed on it. The amount realized for the shed is the insurance settlement; the shed was not replaced, and no §1033 election will be made. The forklift was uninsured."),
    ),
    exhibit(
      "history",
      "Section 1231 History",
      p("**Marisol Vance**\n**Net §1231 results from Form 4797 of prior returns**"),
      table(
        ["Tax year", "Net §1231 gain (loss)", "Recaptured as ordinary income under the lookback", "Treated as long-term capital gain"],
        [
          ["2020", "$12,000", "$0", "$12,000"],
          ["2021", "(18,000)", "None (deducted as an ordinary loss)", "None"],
          ["2022", "0", "None", "None"],
          ["2023", "10,000", "10,000", "0"],
          ["2024", "(25,000)", "None (deducted as an ordinary loss)", "None"],
          ["2025", "6,000", "6,000", "0"],
        ],
        { widths: [90, 150, null, 160], align: ["left", "right", "right", "right"] },
      ),
      p("Marisol had no net §1231 losses in 2015 through 2019."),
    ),
    exhibit(
      "email",
      "Email from Client",
      fields(
        ["From:", "Marisol Vance"],
        ["To:", "Tax senior"],
        ["Sent:", "January 22, 2027"],
        ["Subject:", "2026 sales"],
      ),
      p("I sent the 1099-B and the insurance letters last week. The storm in August flattened the old storage shed, and the insurer paid $20,000. The forklift was stolen from the yard in October, and the claim was denied because I had let that policy lapse. I bought the compact loader in January and sold it in November because it was too small for our jobs."),
      p("My husband, Tomas, had $85,000 of wages, and we file jointly as usual. I plan to buy a new dump truck in the spring. Can you tell me how much of the business sales will be taxed at capital gain rates this year?"),
      p("Marisol"),
    ),
  ],
  body: [
    p("Marisol Vance operates Vance Landscape Supply as a sole proprietorship and files a calendar-year joint return. You are the tax senior preparing her 2026 Form 4797. All the business assets were used in her trade or business, and none was sold to a related party."),
    p("For each item in column A, enter in column B the amount described for 2026. Enter whole numbers. Enter a loss as a negative number, using a leading minus sign. If the amount is nil, enter a zero."),
    grid("amounts", [560, 250], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Ordinary income from §1245 recapture on the dump truck"),
        num(
          42000,
          "The truck's gain is $64,000 - $22,000 = $42,000, less than the $50,000 of depreciation allowed, so all of it is ordinary income under §1245 and none of it is §1231 gain.",
        ),
      ],
      [
        cell("Net gain or loss from the storage shed and the forklift, after netting them with each other"),
        num(
          -4000,
          "Casualty and theft gains and losses on business property held more than one year are netted first: $5,000 shed gain - $9,000 forklift loss = $4,000 net loss. A stolen business asset's loss is its adjusted basis, less any insurance. Because the losses exceed the gains, both items stay out of §1231, and the $4,000 is an ordinary loss.",
        ),
      ],
      [
        cell("Net §1231 gain, before applying the lookback rule"),
        num(
          55000,
          "Land gain $85,000 - showroom loss $30,000 = $55,000. The truck's gain is all recapture, the casualty items netted to a loss and stay out, the loader was held one year or less, and the Norland shares are capital assets.",
        ),
      ],
      [
        cell("Nonrecaptured net §1231 losses from the 5 preceding years"),
        num(
          27000,
          "The lookback reaches 2021 through 2025: losses of $18,000 (2021) + $25,000 (2024) = $43,000, less the $10,000 (2023) and $6,000 (2025) already recaptured as ordinary income = $27,000. The 2020 gain is outside the period and recaptured nothing.",
        ),
      ],
      [
        cell("Part of the net §1231 gain that is ordinary income under the lookback rule"),
        num(
          27000,
          "A net §1231 gain is ordinary income to the extent of the nonrecaptured net §1231 losses of the prior 5 years: the lesser of $55,000 or $27,000 = $27,000. After this year, none of those losses remains to be recaptured.",
        ),
      ],
      [
        cell("Part of the net §1231 gain that is treated as long-term capital gain"),
        num(
          28000,
          "$55,000 - $27,000 = $28,000 is long-term capital gain. Calling the whole $55,000 capital gain skips the lookback.",
        ),
      ],
    ]),
    p("For each disposition in column A, select in column B how its gain or loss is treated on the 2026 return. " + ANY_TIMES),
    grid("treatment", [330, 485], [
      [head("Disposition"), head("Treatment")],
      [
        cell("2. Showroom building"),
        treat1231(
          "§1231 gain or loss, netted with the other §1231 items",
          "The building is depreciable real property used in the business and held more than one year. A sale at a loss has no recapture, so the $30,000 loss is a §1231 loss that offsets the land's gain in the netting.",
        ),
      ],
      [
        cell("4. Storage shed"),
        treat1231(
          "Ordinary, because the year's casualty and theft losses exceed its casualty and theft gains",
          "The shed's $5,000 casualty gain is netted with the $9,000 theft loss on the forklift. When casualty and theft losses exceed the gains, all of these items are excluded from §1231, so the shed's gain is ordinary income, offset by the ordinary theft loss.",
        ),
      ],
      [
        cell("6. Compact loader"),
        treat1231(
          "Ordinary, because the asset was held one year or less",
          "Business property held one year or less is neither a capital asset nor §1231 property, so the loader's $7,000 loss is an ordinary loss that does not enter the §1231 netting.",
        ),
      ],
      [
        cell("7. Norland Utilities shares"),
        treat1231(
          "Long-term capital gain or loss, outside §1231",
          "Shares held for investment are capital assets, not property used in a business. The $11,000 gain, on shares held more than one year, is a long-term capital gain on Schedule D and plays no part in the §1231 netting or the lookback.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-TCP-00044: recapture review ---------------------------------- */

const RATE = ["15%", "20%", "25%", "28%", "37%"];

const recaptureReview: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00044",
  title: "Recapture review: §1245, §1250, unrecaptured §1250 gain and §291",
  blueprint: "IV-B",
  skill: "Analysis",
  reference: `${property}/gains-and-losses-on-asset-disposition`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "ledger",
      "Fixed Asset Ledger Extracts",
      p("**Fixed assets disposed of in 2026**\n**Per the tax depreciation ledgers, through the date of each sale**"),
      table(
        ["Owner and asset", "Placed in service", "Cost", "Depreciation allowed", "Method", "Adjusted basis"],
        [
          ["**Desmond Achebe (Schedule C)**", "", "", "", "", ""],
          ["Office building, 41 Linden Avenue", "6/2014", "$624,000", "$192,000", "Straight-line, 39 years", "$432,000"],
          ["Land under the office building", "6/2014", "110,000", "0", "None", "110,000"],
          ["3D laser scanning system", "2/3/2025", "95,000", "95,000", "100% bonus", "0"],
          ["**Achebe Metalworks Inc. (Form 1120)**", "", "", "", "", ""],
          ["Factory building, 9 Kiln Road", "3/2012", "1,170,000", "420,000", "Straight-line, 39 years", "750,000"],
          ["CNC machining center", "8/2023", "240,000", "150,000", "MACRS, 7 years", "90,000"],
        ],
        {
          widths: [null, 100, 100, 110, 150, 110],
          align: ["left", "left", "right", "right", "left", "right"],
        },
      ),
      p("Desmond bought the scanner under a purchase contract signed on January 27, 2025, and claimed the 100% special depreciation allowance for it on his 2025 return. Achebe Metalworks elected out of the special depreciation allowance for 7-year property placed in service in 2023."),
    ),
    exhibit(
      "sales",
      "Closing Statements Summary",
      p("**Sales of business property in 2026**\n**All buyers are unrelated to Desmond Achebe and to Achebe Metalworks Inc.**"),
      table(
        ["Seller", "Property sold", "Date", "Price"],
        [
          ["Desmond Achebe", "Office building, 41 Linden Avenue", "June 30, 2026", "$760,000"],
          ["Desmond Achebe", "Land under the office building (same contract)", "June 30, 2026", "150,000"],
          ["Desmond Achebe", "3D laser scanning system", "September 14, 2026", "70,000"],
          ["Achebe Metalworks Inc.", "Factory building, 9 Kiln Road (the land is leased)", "April 2, 2026", "1,070,000"],
          ["Achebe Metalworks Inc.", "CNC machining center", "October 20, 2026", "200,000"],
        ],
        { widths: [170, null, 150, 120], align: ["left", "left", "left", "right"] },
      ),
      p("Each price is net of the seller's selling expenses. The contract for 41 Linden Avenue allocates the price between the building and the land as shown."),
    ),
    exhibit(
      "draft",
      "Draft Form 4797 Summary",
      p("**Draft prepared by staff accountant, February 4, 2027**"),
      table(
        ["Line item", "Draft amount"],
        [
          ["**Desmond Achebe (Form 1040)**", ""],
          ["Office building: §1250 ordinary income", "$0"],
          ["Office building: unrecaptured §1250 gain (25% rate)", "$328,000"],
          ["§1231 gain taxed at 0%, 15% or 20% (building and land)", "$40,000"],
          ["3D laser scanning system: §1245 ordinary income", "$0"],
          ["3D laser scanning system: §1231 gain", "$70,000"],
          ["**Achebe Metalworks Inc. (Form 1120)**", ""],
          ["Factory building: §291 ordinary income", "$0"],
          ["Factory building: §1231 gain", "$320,000"],
          ["CNC machining center: §1245 ordinary income", "$110,000"],
        ],
        { widths: [null, 150], align: MONEY2 },
      ),
      p("**Software messages:** (1) Form 4797, Part III: the 3D laser scanning system shows a $95,000 special depreciation allowance; confirm recapture. (2) Form 1120: §1250 property sold by a corporation with no §291 amount entered."),
      p("**Staff note:** I left the scanner's gain as §1231 gain, because bonus depreciation is not regular MACRS depreciation. I treated the whole gain on the office building as 25% gain, because the building was depreciated."),
    ),
  ],
  body: [
    p("Your firm prepares the 2026 returns of Desmond Achebe, a consulting engineer who files a calendar-year Form 1040, and of Achebe Metalworks Inc., a calendar-year C corporation that Desmond owns. You are reviewing the staff accountant's draft Form 4797 summary against the source documents. Neither taxpayer disposed of any other property in 2026, and neither has nonrecaptured net §1231 losses from prior years."),
    p("For each line item in column A, the draft amount is shown in column B. Enter in column C the correct amount. Enter whole numbers. If the correct amount is nil, enter a zero."),
    grid("review", [430, 180, 200], [
      [head("Line item"), head("Draft amount ($)"), head("Correct amount ($)")],
      [
        cell("Desmond, office building: §1250 ordinary income"),
        cell("0", "right"),
        num(
          0,
          "Section 1250 recaptures as ordinary income only depreciation in excess of straight-line. The building was depreciated straight-line over 39 years, so there is no excess depreciation, and the draft's zero is right.",
        ),
      ],
      [
        cell("Desmond, office building: unrecaptured §1250 gain"),
        cell("328,000", "right"),
        num(
          192000,
          "The gain is $760,000 - $432,000 = $328,000. Unrecaptured §1250 gain is the lesser of the gain or the depreciation taken, less any §1250 recapture: min($328,000, $192,000) - $0 = $192,000. The other $136,000 is appreciation above cost, not gain from depreciation, so the draft overstates the 25% layer.",
        ),
      ],
      [
        cell("Desmond: §1231 gain taxed at 0%, 15% or 20% (building and land)"),
        cell("40,000", "right"),
        num(
          176000,
          "Desmond's §1231 gains are $328,000 (building) + $40,000 (land, $150,000 - $110,000) = $368,000, with no losses and no lookback. Of that, $192,000 is unrecaptured §1250 gain, so $136,000 + $40,000 = $176,000 is taxed at 0%, 15% or 20%. Land is never depreciated, so its gain has no 25% part.",
        ),
      ],
      [
        cell("Desmond, 3D laser scanning system: §1245 ordinary income"),
        cell("0", "right"),
        num(
          70000,
          "Section 1245 recaptures all depreciation, including bonus depreciation and §179 expensing. The scanner's gain is $70,000 - $0 = $70,000, less than the $95,000 claimed, so all of it is ordinary income and none of it is §1231 gain. The staff note is wrong.",
        ),
      ],
      [
        cell("Achebe Metalworks, factory building: §291 ordinary income"),
        cell("0", "right"),
        num(
          64000,
          "Section 291 makes a C corporation treat 20% of the lesser of its gain or its straight-line depreciation on real property as ordinary income. The gain is $1,070,000 - $750,000 = $320,000, so 20% × min($320,000, $420,000) = $64,000.",
        ),
      ],
      [
        cell("Achebe Metalworks, factory building: §1231 gain"),
        cell("320,000", "right"),
        num(
          256000,
          "The rest of the gain is §1231 gain: $320,000 - $64,000 = $256,000.",
        ),
      ],
      [
        cell("Achebe Metalworks, CNC machining center: §1245 ordinary income"),
        cell("110,000", "right"),
        num(
          110000,
          "The gain is $200,000 - $90,000 = $110,000, less than the $150,000 of depreciation, so all of it is §1245 recapture. The draft is right.",
        ),
      ],
    ]),
    p("For each question in column A, select the best answer in column B."),
    grid("questions", [380, 435], [
      [head("Question"), head("Answer")],
      [
        cell("The maximum federal income tax rate on Desmond's unrecaptured §1250 gain, before the net investment income tax"),
        pick(
          RATE,
          "25%",
          "Unrecaptured §1250 gain is long-term capital gain taxed at a maximum 25% for individuals. The 28% rate is for collectibles and the taxable part of a partial §1202 exclusion; 37% is the top ordinary rate, which applies to recapture.",
        ),
      ],
      [
        cell("How should software message (2) be resolved?"),
        pick(
          [
            "Enter the §291 amount: 20% of the lesser of the gain or the depreciation taken is ordinary income",
            "Report the corporation's straight-line depreciation as unrecaptured §1250 gain taxed at 25%",
            "Recapture all $420,000 of depreciation as ordinary income under §1245",
            "Leave it: straight-line depreciation on a building produces no ordinary income for any taxpayer",
          ],
          "Enter the §291 amount: 20% of the lesser of the gain or the depreciation taken is ordinary income",
          "A C corporation has no capital gain rate preference, so the 25% rate does not apply to it; instead §291 converts 20% of the depreciation-related gain on real property into ordinary income. Buildings are §1250 property, not §1245 property, so full recapture does not apply.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-TCP-00045: like-kind exchange memo ----------------------------- */

const exchangeMemo: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00045",
  title: "Like-kind exchange: boot, liabilities, exchange expenses and basis",
  blueprint: "IV-A",
  skill: "Analysis",
  reference: `${property}/nontaxable-disposition-of-assets`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "agreement",
      "Exchange Agreement Summary",
      p("**Exchange Agreement**\n**Dated September 18, 2026**"),
      p("**Parties.** Harlan Whitcomb (Party A) and Juniper Row Properties LLC (Party B). The parties are not related."),
      p("**Party A conveys** the warehouse at 2214 Foundry Road, land and building, which Party A has leased to tenants since buying it in 2011. Agreed value: $900,000. The property is subject to a first mortgage of $300,000, which Party B assumes."),
      p("**Party B conveys** the office building at 75 Canal Street, land and building, at an agreed value of $750,000, subject to a mortgage of $180,000, which Party A assumes, and pays Party A $30,000 in cash."),
      p("**Closing.** Both conveyances close simultaneously on September 18, 2026. Each party pays its own closing costs. Party A intends to lease the office building to tenants."),
    ),
    exhibit(
      "settlement",
      "Settlement Statement",
      p("**Settlement statement for Harlan Whitcomb**\n**Closing date: September 18, 2026**"),
      table(
        ["Item", "Amount"],
        [
          ["Cash due to Harlan Whitcomb from Juniper Row Properties LLC", "$30,000"],
          ["Less: broker's commission", "(9,500)"],
          ["Less: title and recording fees", "(1,800)"],
          ["Less: legal fees for the exchange", "(700)"],
          ["**Net cash paid to Harlan Whitcomb at closing**", "**$18,000**"],
        ],
        { widths: [null, 140], align: MONEY2 },
      ),
      p("Mortgage of $300,000 on 2214 Foundry Road assumed by Juniper Row Properties LLC. Mortgage of $180,000 on 75 Canal Street assumed by Harlan Whitcomb."),
    ),
    exhibit(
      "depreciation",
      "Depreciation Record",
      p("**Harlan Whitcomb, Schedule E rental property**\n**2214 Foundry Road, through September 18, 2026**"),
      table(
        ["Component", "Cost", "Depreciation allowed", "Adjusted basis"],
        [
          ["Building (straight-line, 39 years)", "$546,000", "$220,000", "$326,000"],
          ["Land", "94,000", "0", "94,000"],
          ["**Total**", "**$640,000**", "**$220,000**", "**$420,000**"],
        ],
        { widths: [null, 120, 150, 130], align: ["left", "right", "right", "right"] },
      ),
    ),
  ],
  body: [
    p("Harlan Whitcomb, an individual who files a calendar-year Form 1040, exchanged a rental warehouse for an office building in 2026. A staff accountant has drafted the memo below for the tax manager, and you have been asked to review it against the exhibits."),
    p("To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text]."),
    review(
      "memo",
      rfields(
        ["To:", "Tax manager"],
        ["From:", "Staff accountant"],
        ["Date:", "October 6, 2026"],
        ["Subject:", "Harlan Whitcomb: exchange of 2214 Foundry Road (DRAFT)"],
      ),
      rp(
        "On September 18, 2026, Harlan exchanged his warehouse at 2214 Foundry Road for an office building at 75 Canal Street owned by Juniper Row Properties LLC, an unrelated party. ",
        segment(
          "qualifies",
          "The exchange qualifies under §1031, because both properties are real property held for use in a trade or business or for investment.",
          [
            "The exchange does not qualify under §1031, because a warehouse and an office building are not property of a like kind.",
            "The exchange qualifies under §1031 only if Harlan holds the office building for at least 2 years.",
          ],
          "original",
          "Since 2018, §1031 applies only to real property, and any real property held for business or investment is of like kind to any other such real property, so a warehouse may be exchanged for an office building. The 2-year holding rule applies only to exchanges between related parties, and Juniper Row is unrelated.",
        ),
      ),
      rp(
        segment(
          "realized",
          "Harlan's realized gain is $480,000: the $900,000 value of the warehouse less its $420,000 adjusted basis.",
          [
            "Harlan's realized gain is $468,000: the $900,000 value of what he received in the exchange, less his $12,000 of exchange expenses and the warehouse's $420,000 adjusted basis.",
            "Harlan's realized gain is $260,000: the $900,000 value of the warehouse less its $640,000 original cost.",
            "Harlan's realized gain is $330,000: the $750,000 value of the office building less the warehouse's $420,000 adjusted basis.",
          ],
          "Harlan's realized gain is $468,000: the $900,000 value of what he received in the exchange, less his $12,000 of exchange expenses and the warehouse's $420,000 adjusted basis.",
          "Harlan received the $750,000 office building, $30,000 of cash and $120,000 of net relief from debt ($300,000 - $180,000), or $900,000. Exchange expenses reduce the amount realized, as selling expenses do: $900,000 - $12,000 - $420,000 = $468,000. Original cost ignores the $220,000 of depreciation, and the office building's value alone leaves out the cash and the debt relief.",
        ),
      ),
      rp(
        segment(
          "boot",
          "Because the mortgage Harlan assumed offsets the mortgage he was relieved of, his only boot is the $30,000 of cash, and the $12,000 of closing costs is deductible on his Schedule E.",
          [
            "His boot is $138,000: the $30,000 of cash plus $120,000 of net mortgage relief ($300,000 - $180,000), reduced by the $12,000 of exchange expenses.",
            "His boot is $330,000: the $300,000 mortgage he was relieved of plus the $30,000 of cash; the mortgage he assumed is not netted.",
            "His boot is $18,000: the $30,000 of cash less the $12,000 of exchange expenses; mortgages are never boot.",
          ],
          "His boot is $138,000: the $30,000 of cash plus $120,000 of net mortgage relief ($300,000 - $180,000), reduced by the $12,000 of exchange expenses.",
          "Liabilities are netted: the $300,000 Harlan was relieved of less the $180,000 he assumed is $120,000 of boot received. A liability assumed never offsets cash received, so the $30,000 is boot as well. Exchange expenses are not deducted; they reduce the boot received, not below zero: $30,000 + $120,000 - $12,000 = $138,000.",
        ),
        " ",
        segment(
          "recognized",
          "He recognizes $138,000 of gain, the lesser of his net boot and his realized gain.",
          [
            "He recognizes $468,000 of gain, his entire realized gain, because he received cash.",
            "He recognizes no gain, because the office building is worth more than the cash he received.",
          ],
          "original",
          "Recognized gain is the lesser of net boot received, $138,000, or realized gain, $468,000. Receiving some cash makes only the boot taxable, not the whole exchange.",
        ),
        " ",
        segment(
          "deferred",
          "The other $330,000 of realized gain is deferred.",
          ["The other $342,000 of realized gain is deferred.", "None of the realized gain is deferred."],
          "original",
          "$468,000 - $138,000 = $330,000 is deferred and carried into the office building through a lower basis. $342,000 starts from a realized gain of $480,000, which ignores the exchange expenses.",
        ),
      ),
      rp(
        segment(
          "basis",
          "Harlan's basis in the office building is $750,000, its fair market value, because he recognized gain in the exchange.",
          [
            "Harlan's basis in the office building is $420,000: its $750,000 value less the $330,000 of deferred gain.",
            "Harlan's basis in the office building is $282,000: the warehouse's $420,000 basis, less the $150,000 of boot received, plus the $12,000 of exchange expenses.",
            "Harlan's basis in the office building is $558,000: the warehouse's $420,000 basis plus the $138,000 of gain recognized.",
          ],
          "Harlan's basis in the office building is $420,000: its $750,000 value less the $330,000 of deferred gain.",
          "Basis = old basis $420,000 - boot received $150,000 ($30,000 cash + $120,000 net debt relief) + exchange expenses $12,000 + gain recognized $138,000 = $420,000, which equals the $750,000 value less the $330,000 deferred gain. $282,000 leaves out the gain recognized, and $558,000 leaves out the boot received. Recognizing some gain does not give a basis equal to value.",
        ),
        " ",
        segment(
          "holding",
          "The office building's holding period begins on September 18, 2026, so a sale within the next year would produce short-term gain.",
          [
            "The office building's holding period includes the time Harlan held the warehouse, beginning in 2011.",
            "The office building's holding period begins on September 18, 2026, but any gain on its sale would be long-term because it is real property.",
          ],
          "The office building's holding period includes the time Harlan held the warehouse, beginning in 2011.",
          "Property received in a like-kind exchange takes the holding period of the property given up (§1223(1)), so Harlan's holding period runs from 2011. Only boot property, such as non-like-kind property received, starts a new holding period.",
        ),
      ),
      rp(
        segment(
          "reinvest",
          "Harlan can still avoid tax on the $138,000 by reinvesting the $18,000 of net cash he received in other real property within 180 days.",
          [
            "Harlan can still avoid tax on the $138,000 by reinvesting the $18,000 of net cash he received in other real property within 2 years.",
            "Harlan can still avoid tax on the $138,000 by electing to report it on the installment method.",
          ],
          "delete",
          "Nothing defers boot already received in a completed exchange. The 180-day period governs the receipt of replacement property in a deferred exchange through a qualified intermediary, and a 2-year reinvestment period belongs to involuntary conversions under §1033. The sentence is wrong and should be removed.",
        ),
        " ",
        segment(
          "form",
          "The exchange is reported on Form 8824, attached to Harlan's 2026 Form 1040.",
          [
            "The exchange is reported on Form 6252, attached to Harlan's 2026 Form 1040.",
            "The exchange is not reported, because most of the gain is deferred.",
          ],
          "original",
          "Every like-kind exchange is reported on Form 8824 for the year of the transfer, whether or not gain is recognized. Form 6252 is for installment sales.",
        ),
      ),
    ),
  ],
};

/* ---- TBS-TCP-00046: installment sales ----------------------------------- */

const installmentSales: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00046",
  title: "Installment sales: recapture, gross profit percentage and a mortgage over basis",
  blueprint: "IV-B",
  skill: "Application",
  reference: `${property}/gains-and-losses-on-asset-disposition`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "crane",
      "Equipment Sale Agreement Summary",
      p("**Equipment Sale Agreement**\n**July 1, 2026**"),
      p("**Seller:** Ines Valdivia, doing business as Valdivia Crane Rental. **Buyer:** Hollis Erection Co., which is not related to the seller."),
      p("**Property:** One lattice-boom crawler crane, which the seller has used in her rental business for several years."),
      p("**Price:** $500,000, payable $100,000 in cash at closing and $400,000 by the buyer's promissory note. The note is payable in four annual principal installments of $100,000 on July 1 of 2027, 2028, 2029 and 2030, with interest at 6% a year on the unpaid balance, a rate above the applicable federal rate."),
      p("**Commission:** The seller pays a broker's commission of $20,000 at closing."),
    ),
    exhibit(
      "ledger",
      "Fixed Asset Ledger Extract",
      p("**Valdivia Crane Rental**\n**Crawler crane, through July 1, 2026**"),
      table(
        ["Cost", "Depreciation allowed", "Adjusted basis"],
        [["$420,000", "$300,000", "$120,000"]],
        { widths: [160, 180, 160], align: ["right", "right", "right"] },
      ),
    ),
    exhibit(
      "land",
      "Land Closing Statement Summary",
      p("**Closing statement: 22 acres on Route 9**\n**Closing date: December 1, 2026**"),
      table(
        ["Item", "Amount"],
        [
          ["Sale price", "$600,000"],
          ["Existing mortgage assumed by the buyer, Mesa Verde Storage LLC (not related to the seller)", "(200,000)"],
          ["Purchase-money note from the buyer, payable $80,000 on December 1 of 2027 through 2030, plus interest at 6% on the unpaid balance (above the applicable federal rate)", "(320,000)"],
          ["**Cash paid to the seller at closing, before her costs**", "**$80,000**"],
          ["Seller's closing costs (commission, title and transfer fees)", "$10,000"],
        ],
        { widths: [null, 140], align: MONEY2 },
      ),
      p("Ines bought the land as an investment in 2009 for $150,000, its adjusted basis. In 2019, years before she thought of selling, she borrowed $200,000 on a mortgage secured by the land."),
    ),
  ],
  body: [
    p("Ines Valdivia, who files a calendar-year Form 1040, sold two properties in 2026 for payments to be received over several years. She does not elect out of the installment method for either sale. You are preparing her Forms 6252 and 4797 for 2026 and projecting the gain she will report in 2027. Assume every payment due is received on time."),
    p("For each item in column A, enter in column B the amount described."),
    ul(
      "Enter whole numbers, except the gross profit percentage.",
      "Enter the gross profit percentage as a percentage rounded to two decimal places: for 37.5%, enter 37.50.",
      "If the amount is nil, enter a zero.",
    ),
    p("**Sale 1: the crawler crane**"),
    grid("crane", [560, 250], [
      [head("Item"), head("Amount")],
      [
        cell("Ordinary income from §1245 recapture reported in 2026 ($)"),
        num(
          300000,
          "The gain is $500,000 - $20,000 commission - $120,000 basis = $360,000. Recapture is the lesser of the gain or the $300,000 of depreciation: $300,000, all reported in the year of sale, although only $100,000 of cash arrived in 2026.",
        ),
      ],
      [
        cell("Gross profit percentage (%)"),
        num(
          12,
          "The recapture is added to basis so that it is not taxed twice: gross profit = $500,000 - ($120,000 + $20,000 + $300,000) = $60,000. With no mortgage, the contract price is the $500,000 selling price, so $60,000 ÷ $500,000 = 12.00%. Using the whole $360,000 gain gives 72% and taxes the recapture again.",
          decimals(2),
        ),
      ],
      [
        cell("Total gain recognized on the crane in 2026 ($)"),
        num(
          312000,
          "$300,000 of recapture + $100,000 received at closing × 12% = $12,000 of installment gain, a total of $312,000.",
        ),
      ],
      [
        cell("Gain recognized on the crane in 2027 ($)"),
        num(
          12000,
          "$100,000 of principal × 12% = $12,000. The interest on the note is taxed separately as interest income and is not a payment of the selling price.",
        ),
      ],
    ]),
    grid("crane-character", [470, 345], [
      [head("Question"), head("Answer")],
      [
        cell("The character of the gain on the crane recognized in 2027"),
        pick(
          ["Ordinary income from §1245 recapture", "§1231 gain", "Short-term capital gain", "Interest income"],
          "§1231 gain",
          "The crane is depreciable property used in the business for more than one year. All of the recapture was reported in 2026; the gain above it is §1231 gain, reported as the principal payments arrive.",
        ),
      ],
    ]),
    p("**Sale 2: the land on Route 9**"),
    grid("land", [560, 250], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Contract price"),
        num(
          440000,
          "Contract price = selling price $600,000 - mortgage assumed $200,000 + the excess of the mortgage over basis plus selling expenses ($200,000 - ($150,000 + $10,000) = $40,000) = $440,000.",
        ),
      ],
      [
        cell("Gain recognized on the land in 2026"),
        num(
          120000,
          "Gross profit = $600,000 - $150,000 - $10,000 = $440,000, so the gross profit percentage is $440,000 ÷ $440,000 = 100%. Payments in 2026 are the $80,000 of cash plus the $40,000 excess of the mortgage, treated as received in the year of sale: $120,000, all of it gain.",
        ),
      ],
      [
        cell("Gain recognized on the land in 2027"),
        num(
          80000,
          "$80,000 of principal × 100% = $80,000. Over the 5 years, $120,000 + 4 × $80,000 = $440,000, the whole gross profit.",
        ),
      ],
    ]),
    grid("land-payment", [470, 345], [
      [head("Question"), head("Answer")],
      [
        cell("Which amounts are treated as payments received on the land in 2026?"),
        pick(
          [
            "Only the $80,000 of cash received at closing",
            "The $80,000 of cash plus the $40,000 by which the mortgage exceeds her basis plus selling expenses",
            "The $80,000 of cash plus the $50,000 by which the mortgage exceeds her basis",
            "The $80,000 of cash plus the entire $200,000 mortgage assumed by the buyer",
          ],
          "The $80,000 of cash plus the $40,000 by which the mortgage exceeds her basis plus selling expenses",
          "A mortgage the buyer assumes is not a payment, except to the extent it exceeds the seller's basis plus selling expenses: $200,000 - $160,000 = $40,000 is treated as received in the year of sale. Leaving out the selling expenses gives $50,000; ignoring the excess would make the gross profit percentage exceed 100%.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-TCP-00047: involuntary conversions ---------------------------- */

const conversions: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00047",
  title: "Involuntary conversions: §1033 replacement, deferral and basis",
  blueprint: "IV-A",
  skill: "Application",
  reference: `${property}/nontaxable-disposition-of-assets`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "insurance",
      "Insurance Settlement Letter",
      fields(
        ["From:", "Mariner Mutual Insurance Co., Commercial Claims"],
        ["To:", "Fenwick Cold Storage Inc."],
        ["Date:", "June 15, 2026"],
        ["Re:", "Claim CP-26-0412, fire of March 3, 2026, Warehouse B, 410 Quarry Lane"],
      ),
      p("We have completed our adjustment of the total loss of Warehouse B. The agreed settlement for the building is $610,000. Under the mortgagee clause, we have paid $150,000 directly to First Harbor Bank in full satisfaction of its mortgage on the building, and the balance of $460,000 is enclosed. The land was not damaged."),
    ),
    exhibit(
      "condemnation",
      "Condemnation Award Notice",
      p("**County of Linwood, Department of Public Works**\n**Notice of final award**"),
      p("Owner: Fenwick Cold Storage Inc. Property: Parcel 17-C, 1.2 acres used as the owner's employee parking lot. The County gave notice of its intent to acquire the parcel for a road widening on May 4, 2026, and took title on August 10, 2026, on payment of a final award of $240,000."),
    ),
    exhibit(
      "log",
      "Fixed Asset and Replacement Log",
      p("**Fenwick Cold Storage Inc.**\n**Conversions and replacements, prepared by the controller, January 2027**"),
      table(
        ["Property lost", "Adjusted basis", "Proceeds", "Replacement"],
        [
          [
            "Warehouse B (building), destroyed by fire March 3, 2026",
            "$260,000",
            "$610,000 (June 15, 2026)",
            "New cold storage warehouse built on the same land by Arlo Construction LLC and completed November 20, 2026, at a cost of $650,000: $120,000 in cash and a new $530,000 mortgage loan. We used $300,000 of the insurance money to pay down our line of credit.",
          ],
          [
            "Parcel 17-C (land), condemned August 10, 2026",
            "$90,000",
            "$240,000 (August 10, 2026)",
            "Planned: an office condominium unit in Harborview Commons for our sales staff, under contract with its developer for $200,000, closing in March 2027.",
          ],
          [
            "Refrigerated delivery van (cost $70,000, depreciation $52,000), stolen September 9, 2026",
            "$18,000",
            "$30,000 (October 2, 2026)",
            "No van bought, and none will be: an outside carrier now makes our deliveries. We used the insurance toward a $35,000 forklift that moves pallets inside the rebuilt warehouse.",
          ],
        ],
        { widths: [190, 100, 130, null], align: ["left", "right", "left", "left"] },
      ),
      p("Arlo Construction LLC and the Harborview Commons developer are not related to Fenwick or its shareholders. All three properties lost were held more than one year."),
    ),
    exhibit(
      "email",
      "Email from Chief Financial Officer",
      fields(
        ["From:", "Renata Holm, CFO, Fenwick Cold Storage Inc."],
        ["To:", "Tax senior"],
        ["Sent:", "January 18, 2027"],
        ["Subject:", "Fire, county taking and van"],
      ),
      p("We want to defer every gain we can. Please tell me what we will report on the 2026 return, what our new properties' tax bases will be, and how long we have to finish buying replacements. Our 2026 return is due April 15, 2027, and we usually extend it to October 15."),
      p("Renata"),
    ),
  ],
  body: [
    p("Fenwick Cold Storage Inc. is a calendar-year C corporation that operates refrigerated warehouses. In 2026 it lost three business properties to a fire, a condemnation and a theft. You are the tax senior preparing its 2026 Form 1120. Fenwick will make every election available to defer gain under §1033."),
    p("For each item in column A, enter in column B the amount described. For the condemned parcel, assume Fenwick buys the office condominium for $200,000 in March 2027, as planned. Enter whole numbers. If the amount is nil, enter a zero."),
    grid("amounts", [560, 250], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Warehouse B: realized gain"),
        num(
          350000,
          "The proceeds include the $150,000 the insurer paid to the lender on Fenwick's behalf: $610,000 - $260,000 = $350,000.",
        ),
      ],
      [
        cell("Warehouse B: gain recognized"),
        num(
          0,
          "Under §1033, gain is recognized only to the extent the proceeds, $610,000, exceed the cost of the replacement property, $650,000. The rebuilt warehouse serves the same function, and its cost includes the $530,000 borrowed; the proceeds need not be traced into the new building, so paying down the line of credit does not matter. Comparing the $460,000 of cash received with the $120,000 of cash invested would wrongly recognize $340,000.",
        ),
      ],
      [
        cell("Warehouse B: basis of the rebuilt warehouse"),
        num(
          300000,
          "Basis is the replacement's cost less the deferred gain: $650,000 - $350,000 = $300,000.",
        ),
      ],
      [
        cell("Parcel 17-C: gain recognized"),
        num(
          40000,
          "Realized gain is $240,000 - $90,000 = $150,000. Proceeds not reinvested are $240,000 - $200,000 = $40,000, and the recognized gain is the lesser of the two, $40,000.",
        ),
      ],
      [
        cell("Parcel 17-C: basis of the office condominium"),
        num(
          90000,
          "The deferred gain is $150,000 - $40,000 = $110,000, so the basis is $200,000 - $110,000 = $90,000.",
        ),
      ],
      [
        cell("Delivery van: gain recognized"),
        num(
          12000,
          "A forklift that moves pallets inside a warehouse is not similar or related in service or use to a delivery van, and Fenwick will not buy another van, so none of the $30,000 is reinvested in qualifying property, and the whole $30,000 - $18,000 = $12,000 gain is recognized. It is ordinary income under §1245, because it is less than the $52,000 of depreciation. Spending more than the proceeds on the forklift does not help.",
        ),
      ],
    ]),
    p("For each question in column A, select the best answer in column B."),
    grid("questions", [380, 435], [
      [head("Question"), head("Answer")],
      [
        cell("Parcel 17-C: the last day on which Fenwick can buy replacement property"),
        pick(
          ["August 10, 2028", "December 31, 2028", "August 10, 2029", "December 31, 2029", "December 31, 2030"],
          "December 31, 2029",
          "The gain was realized in 2026, when the award was received. For condemned real property held for business or investment, the replacement period ends 3 years after the close of that tax year: December 31, 2029. The 2-year period, ending December 31, 2028, applies to the fire and the theft; 4 years applies to a principal residence in a federally declared disaster area.",
        ),
      ],
      [
        cell("Parcel 17-C: does an office condominium qualify as replacement property for a parking lot?"),
        pick(
          [
            "Yes, because condemned real property held for business or investment may be replaced with like-kind real property",
            "No, because the replacement must be similar or related in service or use, and an office is not a parking lot",
            "No, because replacement property must be bought in the year of the condemnation",
            "Yes, because any property bought with the award qualifies once the election is made",
          ],
          "Yes, because condemned real property held for business or investment may be replaced with like-kind real property",
          "For condemned real property held for business or investment, §1033(g) applies the broader like-kind standard of §1031, so any real property held for business or investment qualifies, including an office condominium. The narrower similar-use test applies to the fire and the theft. The seller is unrelated, so the bar on a C corporation buying replacement property from a related person does not apply.",
        ),
      ],
      [
        cell("Parcel 17-C: in which year is the recognized gain reported?"),
        pick(
          [
            "2026, the year the gain was realized, on an amended return if the original return claimed full deferral",
            "2027, the year the office condominium is bought",
            "2029, the year the replacement period ends",
            "Ratably over 2026 through 2029",
          ],
          "2026, the year the gain was realized, on an amended return if the original return claimed full deferral",
          "Gain under §1033 is taxed in the year it is realized. If Fenwick elects deferral on its 2026 return before buying anything and then reinvests only $200,000, it amends the 2026 return to report the $40,000. If it buys the condominium before filing, it reports the $40,000 on the original 2026 return.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-TCP-00048: related party losses -------------------------------- */

const LOSS_TREATMENT = [
  "Deductible in 2026",
  "Disallowed under the related party rules; the buyer may use it to reduce its gain on a later sale",
  "Not recognized because the buyer is her spouse; the buyer takes her basis",
  "Deferred until the property is sold outside the controlled group",
];
const lossTreatment = picker(LOSS_TREATMENT);

const relatedLosses: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00048",
  title: "Related parties: §267 loss disallowance, constructive ownership and the buyer's later sale",
  blueprint: "IV-C",
  skill: "Application",
  reference: `${property}/related-party-transactions`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "ownership",
      "Family and Ownership Summary",
      p("**Ingrid Solberg**\n**Family members and business interests, as of January 1, 2026 (unchanged during 2026)**"),
      table(
        ["Person or entity", "Relationship to Ingrid"],
        [
          ["Gunnar Solberg", "Husband; a U.S. citizen"],
          ["Anders Solberg", "Brother"],
          ["Liv Solberg", "Niece (Anders's daughter)"],
          ["Freya Lund", "Daughter"],
        ],
        { widths: [220, null] },
      ),
      table(
        ["Entity", "Owners"],
        [
          ["Solberg Marine Inc., a C corporation (1,000 shares)", "Ingrid 300 shares; Anders 250 shares; Halvorsen Capital LLC, an unrelated investor, 450 shares"],
          ["Fjord Partners LP", "Ingrid 40% of capital and profits (general partner); Freya 15%; three unrelated limited partners 45%"],
        ],
        { widths: [260, null] },
      ),
    ),
    exhibit(
      "sales",
      "2026 Sales Log",
      p("**Ingrid Solberg**\n**Sales of property in 2026, each at its appraised fair market value**"),
      table(
        ["No.", "Date", "Property", "Acquired", "Ingrid's adjusted basis", "Buyer", "Price"],
        [
          ["S1", "Feb. 12", "Lot 4, Bayview (land held for investment)", "2015", "$100,000", "Solberg Marine Inc.", "$70,000"],
          ["S2", "Mar. 30", "Hull molding equipment used in her boat repair sole proprietorship", "2019", "32,000", "Liv Solberg", "20,000"],
          ["S3", "June 1", "Duplex at 18 Tern Street (rental property)", "2017", "200,000", "Gunnar Solberg", "170,000"],
          ["S4", "Sept. 15", "Vacant lot, Pine Hollow (land held for investment)", "2012", "150,000", "Fjord Partners LP", "120,000"],
        ],
        {
          widths: [45, 70, null, 75, 110, 140, 90],
          align: ["left", "left", "left", "left", "right", "left", "right"],
        },
      ),
    ),
    exhibit(
      "email",
      "Email from Client",
      fields(
        ["From:", "Ingrid Solberg"],
        ["To:", "Tax senior"],
        ["Sent:", "January 25, 2027"],
        ["Subject:", "Losses for 2026"],
      ),
      p("Every one of these sales was at the appraised value, so I expect to deduct all four losses, $102,000 in all. Solberg Marine has already resold Lot 4: it sold the lot to an unrelated builder on December 8, 2026, for $110,000. Gunnar is keeping the duplex as a rental. I had no other sales in 2026 and no loss carryovers."),
      p("Ingrid"),
    ),
  ],
  body: [
    p("Ingrid Solberg files a calendar-year Form 1040, separately from her husband, Gunnar. You are the tax senior preparing her 2026 return and reviewing the four sales in the exhibits, which she believes produced deductible losses."),
    p("For each sale in column A, select in column B the treatment of Ingrid's loss. " + ANY_TIMES),
    grid("treatment", [330, 485], [
      [head("Sale"), head("Treatment of Ingrid's loss")],
      [
        cell("S1: Lot 4 to Solberg Marine Inc."),
        lossTreatment(
          "Disallowed under the related party rules; the buyer may use it to reduce its gain on a later sale",
          "Under §267(c), Ingrid constructively owns her brother's 250 shares, so she owns 30% + 25% = 55% of Solberg Marine, more than 50%. The $30,000 loss on a sale to a related corporation is disallowed under §267(a)(1), even at fair market value. The controlled-group deferral of §267(f) applies only between two corporations.",
        ),
      ],
      [
        cell("S2: Equipment to Liv Solberg"),
        lossTreatment(
          "Deductible in 2026",
          "The §267 family is brothers and sisters, spouse, ancestors and lineal descendants. A niece is not included, so the $12,000 loss ($20,000 - $32,000) on business equipment held more than one year is a deductible §1231 loss.",
        ),
      ],
      [
        cell("S3: Duplex to Gunnar Solberg"),
        lossTreatment(
          "Not recognized because the buyer is her spouse; the buyer takes her basis",
          "Section 267(g) defers to §1041: no gain or loss is recognized on a transfer to a spouse, even a sale for full value. Gunnar takes Ingrid's adjusted basis and holding period, so the $30,000 loss is postponed, not lost. Filing separately does not change this.",
        ),
      ],
      [
        cell("S4: Pine Hollow lot to Fjord Partners LP"),
        lossTreatment(
          "Disallowed under the related party rules; the buyer may use it to reduce its gain on a later sale",
          "Section 707(b)(1) disallows a loss on a sale between a partnership and a partner who owns, directly or constructively, more than 50% of its capital or profits. Ingrid owns 40% and constructively her daughter's 15%, a total of 55%, so the $30,000 loss is disallowed.",
        ),
      ],
    ]),
    p("For each item in column A, enter in column B the amount described. Enter whole numbers; enter a percentage as a whole number (for 25%, enter 25). If the amount is nil, enter a zero."),
    grid("amounts", [560, 250], [
      [head("Item"), head("Amount")],
      [
        cell("Ingrid's ownership of Solberg Marine Inc. for §267, direct and constructive (%)"),
        num(
          55,
          "Direct 300 ÷ 1,000 = 30%, plus her brother's 250 ÷ 1,000 = 25% by family attribution: 55%. Siblings are family under §267(c), though not under the §318 redemption rules.",
        ),
      ],
      [
        cell("Total loss from the four sales that Ingrid deducts in 2026 ($)"),
        num(
          12000,
          "Only the S2 loss on the sale to her niece, $12,000, is deductible. The S1 and S4 losses are disallowed, and the S3 loss is not recognized under §1041. Her $102,000 total treats every sale at fair value as deductible.",
        ),
      ],
      [
        cell("Gain Solberg Marine Inc. recognizes on its December 8 resale of Lot 4 ($)"),
        num(
          10000,
          "Solberg Marine's basis is its $70,000 cost, so its realized gain is $110,000 - $70,000 = $40,000. Under §267(d), Ingrid's $30,000 disallowed loss reduces that gain to $10,000.",
        ),
      ],
      [
        cell("Gunnar's basis in the duplex ($)"),
        num(
          200000,
          "Under §1041, Gunnar is treated as receiving the duplex by gift and takes Ingrid's $200,000 adjusted basis, even though he paid $170,000 and the value is below her basis.",
        ),
      ],
      [
        cell("Fjord Partners LP's basis in the Pine Hollow lot ($)"),
        num(
          120000,
          "A buyer whose seller's loss is disallowed takes a cost basis, here $120,000. Ingrid's $30,000 disallowed loss can only reduce Fjord's gain if it later sells the lot at a gain; it is not added to basis.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-TCP-00049: sale of a sole proprietorship ----------------------- */

const CHARACTER = [
  "Ordinary income, not recapture",
  "Ordinary income from §1245 recapture",
  "Ordinary income from §1250 recapture",
  "§1231 gain",
  "Long-term capital gain",
  "Short-term capital gain",
];
const character = picker(CHARACTER);

const businessSale: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00049",
  title: "Sale of a business: §1060 residual allocation and the character of each gain",
  blueprint: "IV-B",
  skill: "Application",
  reference: `${property}/how-to-review-asset-disposition-schedules`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "agreement",
      "Asset Purchase Agreement Excerpts",
      p("**Asset Purchase Agreement**\n**Between Odalys Brennan, doing business as Brennan Print & Sign (Seller), and Lattice Graphics LLC (Buyer)**\n**Closing date: October 1, 2026**"),
      p("**1.1 Assets sold.** Seller sells to Buyer all assets of the Brennan Print & Sign business, including its accounts receivable, inventory, printing and finishing equipment, the building and land at 600 Mill Street, its customer relationships, telephone numbers, website and goodwill. Seller keeps all cash and bank accounts."),
      p("**1.2 Liabilities.** Buyer assumes no liabilities. Seller will pay all liabilities of the business from her own funds."),
      p("**2.1 Price.** $1,200,000 in cash at closing."),
      p("**2.3 Covenant not to compete.** Seller will not engage in a printing or sign business within 50 miles of 600 Mill Street for 5 years after the closing. $50,000 of the price is allocated to this covenant."),
      p("**2.4 Allocation.** The price is allocated among the assets under §1060 and its regulations, using the appraised values in Schedule A. Seller and Buyer will each file Form 8594 consistent with this allocation."),
      p("Buyer is not related to Seller."),
    ),
    exhibit(
      "schedule-a",
      "Schedule A: Appraised Values",
      p("**Schedule A to the Asset Purchase Agreement**\n**Appraised fair market values at October 1, 2026**"),
      table(
        ["Asset", "Fair market value"],
        [
          ["Accounts receivable", "$60,000"],
          ["Inventory of paper, ink, vinyl and sign blanks", "90,000"],
          ["Printing and finishing equipment", "210,000"],
          ["Building, 600 Mill Street", "380,000"],
          ["Land, 600 Mill Street", "120,000"],
        ],
        { widths: [null, 160], align: MONEY2 },
      ),
      p("The appraiser found no value in the customer relationships, telephone numbers or website apart from the business's goodwill, and did not value them separately."),
    ),
    exhibit(
      "basis",
      "Seller's Tax Basis Records",
      p("**Brennan Print & Sign**\n**Tax basis of assets sold, at October 1, 2026**"),
      table(
        ["Asset", "Acquired", "Cost", "Depreciation allowed", "Adjusted basis"],
        [
          ["Accounts receivable (cash method)", "2026", "n/a", "n/a", "$0"],
          ["Inventory", "2026", "$70,000", "n/a", "70,000"],
          ["Printing and finishing equipment", "2023-2024", "300,000", "$160,000", "140,000"],
          ["Building (straight-line, 39 years)", "2016", "350,000", "95,000", "255,000"],
          ["Land", "2016", "100,000", "n/a", "100,000"],
          ["Goodwill and customer relationships (built by Odalys since 2005)", "n/a", "0", "n/a", "0"],
        ],
        { widths: [null, 90, 100, 120, 120], align: ["left", "left", "right", "right", "right"] },
      ),
      p("Odalys elected out of bonus depreciation for the equipment in 2023 and 2024, so the depreciation shown is the full amount allowable. She has no other §1231 transactions in 2026 and no net §1231 losses in the 5 preceding years."),
    ),
    exhibit(
      "email",
      "Email from Client",
      fields(
        ["From:", "Odalys Brennan"],
        ["To:", "Tax senior"],
        ["Sent:", "September 22, 2026"],
        ["Subject:", "Lattice's last request"],
      ),
      p("Lattice's lawyer has asked, at the last minute, to move $150,000 of the price from goodwill to the covenant not to compete, because a 5-year covenant would let Lattice write the money off faster. The total price would not change. My bookkeeper says I would report $635,000 of capital gain on the sale either way. Should I agree?"),
      p("Odalys"),
    ),
  ],
  body: [
    p("Odalys Brennan has operated Brennan Print & Sign as a cash-method sole proprietorship since 2005. On October 1, 2026, she sold the business to Lattice Graphics LLC under the agreement in the exhibits, which was signed as drafted. You are the tax senior preparing her 2026 Form 1040, Form 4797 and Form 8594."),
    p("For each item in column A, enter in column B the amount described. Enter whole numbers."),
    grid("amounts", [560, 250], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Part of the price allocated to goodwill (Class VII)"),
        num(
          290000,
          "Under the residual method, the price goes to Classes I through VI up to their values, and the rest is goodwill. Odalys keeps the cash, so Class I is empty. Receivables $60,000 (Class III) + inventory $90,000 (Class IV) + equipment, building and land $710,000 (Class V) + the covenant $50,000 (Class VI) = $910,000, leaving $1,200,000 - $910,000 = $290,000 for goodwill.",
        ),
      ],
      [
        cell("Gain on the printing and finishing equipment"),
        num(70000, "Allocated price $210,000 - adjusted basis $140,000 = $70,000."),
      ],
      [
        cell("Gain on the building"),
        num(
          125000,
          "Allocated price $380,000 - adjusted basis $255,000 = $125,000. Of this, the lesser of the gain or the $95,000 of depreciation, $95,000, is unrecaptured §1250 gain, taxed at up to 25% if the §1231 netting produces a net gain.",
        ),
      ],
      [
        cell("Total ordinary income from the sale"),
        num(
          200000,
          "Receivables $60,000 (no basis under the cash method) + inventory $20,000 ($90,000 - $70,000) + equipment recapture $70,000 + covenant $50,000 = $200,000. The building's straight-line depreciation produces no §1250 recapture.",
        ),
      ],
    ]),
    p("For each asset in column A, select in column B the character of Odalys's gain on it. " + ANY_TIMES),
    grid("character", [330, 485], [
      [head("Asset"), head("Character of the gain")],
      [
        cell("Accounts receivable"),
        character(
          "Ordinary income, not recapture",
          "Receivables of a cash-method business represent fees not yet reported, so they have no basis, and the $60,000 she receives for them is ordinary income. Receivables are excluded from capital assets and are not depreciable, so recapture does not apply.",
        ),
      ],
      [
        cell("Printing and finishing equipment"),
        character(
          "Ordinary income from §1245 recapture",
          "The $70,000 gain is less than the $160,000 of depreciation allowed, so all of it is recaptured as ordinary income under §1245, and none is §1231 gain.",
        ),
      ],
      [
        cell("Building"),
        character(
          "§1231 gain",
          "The building was depreciated straight-line, so there is no excess depreciation and no §1250 recapture. The whole $125,000 is §1231 gain, of which $95,000 is unrecaptured §1250 gain. With no §1231 losses or lookback, it is taxed as long-term capital gain.",
        ),
      ],
      [
        cell("Covenant not to compete"),
        character(
          "Ordinary income, not recapture",
          "A payment for the seller's promise not to compete pays her to stay out of the business, like compensation for services, so the $50,000 is ordinary income. The covenant is not a capital asset in her hands.",
        ),
      ],
      [
        cell("Goodwill"),
        character(
          "Long-term capital gain",
          "Goodwill Odalys built herself is a capital asset with no basis and was never amortized, so its $290,000 gain is capital gain, long-term because the business has run since 2005. Purchased goodwill that had been amortized would instead be §1231 property subject to §1245 recapture.",
        ),
      ],
    ]),
    p("Select the best answer to Odalys's question."),
    grid("covenant", [330, 485], [
      [head("Question"), head("Answer")],
      [
        cell("What is the effect of moving $150,000 of the price from goodwill to the covenant not to compete?"),
        pick(
          [
            "Odalys would turn $150,000 of long-term capital gain into ordinary income, and Lattice would still amortize both amounts over 15 years",
            "Nothing changes for Odalys, because covenant and goodwill payments are both capital gain to a seller",
            "Lattice could deduct the $150,000 over the 5-year term of the covenant, so the change helps Lattice and costs Odalys nothing",
            "Odalys's total gain would fall by $150,000, because the covenant is taxed when the 5 years end",
          ],
          "Odalys would turn $150,000 of long-term capital gain into ordinary income, and Lattice would still amortize both amounts over 15 years",
          "For the seller, covenant payments are ordinary income and gain on self-created goodwill is capital gain, so the change costs Odalys the rate difference on $150,000. A covenant entered into in acquiring a business is a §197 intangible, amortized over 15 years whatever its term, as is goodwill, so Lattice gains nothing. Her bookkeeper's $635,000 is her total gain, but only $435,000 of it is capital or §1231 gain.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-TCP-00050: capital gains and losses ----------------------------- */

const capitalLosses: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00050",
  title: "Capital gains and losses: netting for an individual and a C corporation",
  blueprint: "IV-B",
  skill: "Application",
  reference: `${property}/gains-and-losses-on-asset-disposition`,
  directions: SCROLL,
  exhibits: [
    exhibit(
      "theo-sales",
      "Theo Marchetti: 2026 Sales",
      p("**Theo Marchetti**\n**Sales of property in 2026, from Forms 1099-B and Theo's records**"),
      table(
        ["Property", "Acquired", "Sold", "Proceeds", "Basis", "Gain (loss)"],
        [
          ["300 shares of Arbor Biotech Inc.", "Apr. 7, 2026", "Dec. 1, 2026", "$41,000", "$27,000", "$14,000"],
          ["1,000 shares of Kestrel Rail Corp.", "Mar. 2023", "Oct. 2026", "62,000", "102,000", "(40,000)"],
          ["40 gold coins (collectibles)", "2021", "June 2026", "47,000", "35,000", "12,000"],
          ["Building lot, Carver Township (investment)", "2020", "Aug. 2026", "64,000", "55,000", "9,000"],
          ["Family SUV (personal use only)", "2022", "May 2026", "23,000", "28,000", "(5,000)"],
        ],
        {
          widths: [null, 100, 100, 95, 95, 100],
          align: ["left", "left", "left", "right", "right", "right"],
        },
      ),
      p("Theo did not buy any Kestrel Rail shares, or anything substantially identical, within 30 days before or after the sale."),
    ),
    exhibit(
      "carryover",
      "2025 Carryover Worksheet",
      p("**Theo and Celeste Marchetti, 2025 Form 1040**\n**Capital loss carryover worksheet (summary)**"),
      table(
        ["Carryover to 2026", "Amount"],
        [
          ["Short-term capital loss carryover", "$6,000"],
          ["Long-term capital loss carryover", "$0"],
        ],
        { widths: [null, 140], align: MONEY2 },
      ),
    ),
    exhibit(
      "corporation",
      "Marchetti Tile Corp.: Capital Transactions",
      p("**Marchetti Tile Corp.**\n**2026 capital transactions and history**"),
      table(
        ["Property", "Held", "Gain (loss)"],
        [
          ["500 shares of Pellham Ceramics Inc.", "2 years", "$25,000"],
          ["Land held for investment", "4 years", "(60,000)"],
          ["Shares of a Treasury bond exchange-traded fund", "5 months", "10,000"],
        ],
        { widths: [null, 110, 130], align: ["left", "left", "right"] },
      ),
      p("Taxable income before capital gains and losses: $400,000. Marchetti Tile had no capital gains or losses in 2023, 2024 or 2025 and has no capital loss carryovers into 2026."),
    ),
  ],
  body: [
    p("Theo Marchetti and his wife, Celeste, file a calendar-year joint return. Their taxable income before capital gains and losses is about $185,000, and Celeste had no sales of property in 2026. Theo also owns all the stock of Marchetti Tile Corp., a calendar-year C corporation that distributes tile. You are the tax senior preparing both 2026 returns."),
    p("For each item in column A, enter in column B the amount described for 2026. Enter whole numbers. Enter a net loss as a negative number, using a leading minus sign. If the amount is nil, enter a zero."),
    p("**Theo and Celeste Marchetti**"),
    grid("theo", [560, 250], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Net short-term capital gain or loss, after the carryover from 2025"),
        num(
          8000,
          "Short-term items net first: the $14,000 gain on Arbor Biotech, held less than a year, less the $6,000 short-term carryover = $8,000 net short-term capital gain.",
        ),
      ],
      [
        cell("Net long-term capital gain or loss"),
        num(
          -19000,
          "$12,000 on the coins + $9,000 on the lot - $40,000 on Kestrel Rail = $19,000 net long-term capital loss. The collectibles gain nets with the other long-term items. The SUV's loss is not a capital loss at all.",
        ),
      ],
      [
        cell("Net capital loss deducted against ordinary income"),
        num(
          3000,
          "The two groups net: $8,000 - $19,000 = $11,000 net capital loss. An individual deducts up to $3,000 of it against ordinary income ($1,500 if married filing separately).",
        ),
      ],
      [
        cell("Capital loss carryover to 2027"),
        num(
          8000,
          "$11,000 - $3,000 = $8,000, carried forward with no time limit.",
        ),
      ],
      [
        cell("Gain taxed at the 28% rate for collectibles"),
        num(
          0,
          "Rates apply only to a net capital gain. Theo has a net capital loss, so there is no gain to tax at 28%: the coins' $12,000 gain was absorbed in the netting.",
        ),
      ],
    ]),
    grid("theo-questions", [380, 435], [
      [head("Question"), head("Answer")],
      [
        cell("The character of Theo's capital loss carryover to 2027"),
        pick(
          ["Short-term capital loss", "Long-term capital loss", "Part short-term and part long-term", "Ordinary loss"],
          "Long-term capital loss",
          "The $8,000 net short-term gain and the $3,000 deduction, which is treated as a short-term gain for this purpose (§1212(b)(2)), both absorb long-term loss: $19,000 - $8,000 - $3,000 = $8,000 of long-term loss. Nothing short-term is left to carry.",
        ),
      ],
      [
        cell("The treatment of the $5,000 loss on the family SUV"),
        pick(
          [
            "Deductible as a long-term capital loss",
            "Deductible as an ordinary loss",
            "Not deductible, because the SUV was personal-use property",
            "Deductible only against gains on other personal-use property",
          ],
          "Not deductible, because the SUV was personal-use property",
          "An individual deducts losses only on business property, investment property and certain casualties (§165(c)). A loss on selling personal-use property is not deductible, although a gain on it would be taxed as capital gain.",
        ),
      ],
    ]),
    p("**Marchetti Tile Corp.**"),
    grid("corporation", [560, 250], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Net capital loss deducted against ordinary income"),
        num(
          0,
          "Marchetti Tile's capital items net to $25,000 + $10,000 - $60,000 = a $25,000 net capital loss. A corporation's capital losses offset only capital gains, so none of it reduces the $400,000 of ordinary income; there is no $3,000 allowance for corporations.",
        ),
      ],
      [
        cell("Capital loss carryover to 2027"),
        num(
          25000,
          "A corporation carries a net capital loss back 3 years first, but Marchetti Tile had no capital gains in 2023 through 2025 to absorb it, so all $25,000 carries forward.",
        ),
      ],
    ]),
    grid("corporation-question", [380, 435], [
      [head("Question"), head("Answer")],
      [
        cell("The character and life of Marchetti Tile's capital loss carryover"),
        pick(
          [
            "Long-term capital loss that can be used through 2031",
            "Short-term capital loss that can be used through 2031",
            "Short-term capital loss that can be used indefinitely",
            "Ordinary loss that can be used indefinitely",
          ],
          "Short-term capital loss that can be used through 2031",
          "Under §1212(a), a corporation's unused capital loss is carried forward 5 years, here 2027 through 2031, and is treated as a short-term capital loss in each of those years, whatever its original character. The indefinite carryforward is the individual rule, and the ordinary treatment belongs to net operating losses.",
        ),
      ],
    ]),
  ],
};

export const simulations: TbsQuestion[] = [
  contributedLand,
  ownerExit,
  lookback,
  recaptureReview,
  exchangeMemo,
  installmentSales,
  conversions,
  relatedLosses,
  businessSale,
  capitalLosses,
];
