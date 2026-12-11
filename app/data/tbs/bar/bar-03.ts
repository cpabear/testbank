import type { TbsQuestion } from "~/exam/simulation/types";
import {
  ANY_TIMES,
  SCROLL,
  cell,
  cr,
  decimals,
  dr,
  exhibit,
  fields,
  grid,
  head,
  journal,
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

/* ---- TBS-BAR-00021: acquisition and divestiture ------------------------- */

const TIDEWELL = [
  "Pursue it: Tidewell's shares are worth $4,500,000 more to Fairhaven than the asking price",
  "Pursue it: Tidewell's shares are worth $9,500,000 more to Fairhaven than the asking price",
  "Decline it: the asking price exceeds Tidewell's standalone equity value by $1,500,000",
  "Decline it: with Tidewell's $9,000,000 of debt added to the price, the cost exceeds Tidewell's value to Fairhaven",
];

const GRILLS = [
  "Accept it: the after-tax proceeds exceed the value of keeping the division by $2,000,000",
  "Accept it: the price exceeds the carrying amount of the division's net assets by $9,000,000",
  "Reject it: after tax on the price, the proceeds are less than the value of keeping the division",
  "Reject it: the sale gives up $2,500,000 of free cash flow every year",
];

const acquisitionDivestiture: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00021",
  title: "Strategy: comparing an acquisition and a divestiture",
  blueprint: "I-B-5",
  skill: "Analysis",
  reference: "/bar/business-analysis-prospective/economic-and-market-influences",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "cfo-email",
      "Email from Chief Financial Officer",
      fields(
        ["From:", "Renata Osei, Chief Financial Officer"],
        ["To:", "Corporate development analyst"],
        ["Sent:", "February 9, Year 3"],
        ["Subject:", "Tidewell and Outdoor Grills for the board"],
      ),
      p(
        "The board wants a side-by-side look at the two deals at next week's meeting. Value Tidewell the way we value every target: apply the comparable-company EBITDA multiple to the business, then adjust to the value of its shares. The sellers are asking $42,000,000 for all of Tidewell's shares, and Tidewell's debt would stay in place after we buy it.",
      ),
      p(
        "Use the corporate development group's synergy figure, not the sales team's. The sales team's estimates of synergies have run well ahead of what we have achieved on our last three deals.",
      ),
      p(
        "For Outdoor Grills, compare what we would actually keep after tax with what the division is worth to us if we hold on to it. If the board approves both deals, the Outdoor Grills proceeds go toward the Tidewell price, and we borrow the rest under our credit line.",
      ),
      p("Renata"),
    ),
    exhibit(
      "tidewell",
      "Tidewell Cookware Co. Data",
      p("**Tidewell Cookware Co.**\n**Summary prepared for the acquisition review**"),
      table(
        ["Item", "Amount"],
        [
          ["Revenue, Year 2", "$64,000,000"],
          ["EBITDA, Year 2", "$6,000,000"],
          ["Net income, Year 2", "$2,900,000"],
          ["Debt expected at closing", "$9,000,000"],
          ["Cash expected at closing", "$1,500,000"],
          ["Enterprise value to EBITDA, median of comparable cookware makers", "8.0×"],
          ["Present value of synergies, sales team's estimate", "$11,000,000"],
          [
            "Present value of synergies, corporate development group's estimate, net of integration costs",
            "$6,000,000",
          ],
        ],
        { widths: [null, 160], align: ["left", "right"] },
      ),
      p(
        "EBITDA for Year 2 is representative of the earnings the business is expected to sustain. Tidewell's shares are not publicly traded.",
      ),
    ),
    exhibit(
      "grills",
      "Outdoor Grills Division Data",
      p("**Fairhaven Brands Inc.**\n**Outdoor Grills division: offer and valuation inputs**"),
      table(
        ["Item", "Amount"],
        [
          ["Cash offered by Kettle Ridge Partners for the division's net assets", "$30,000,000"],
          ["Carrying amount of the division's net assets", "$21,000,000"],
          ["Taxable gain Fairhaven would recognize on the sale", "$12,000,000"],
          ["Income tax rate", "25%"],
          ["Revenue, Year 2", "$38,000,000"],
          ["Expected after-tax free cash flow if Fairhaven keeps the division, each year", "$2,500,000"],
          ["Discount rate Fairhaven uses for the division", "10%"],
        ],
        { widths: [null, 160], align: ["left", "right"] },
      ),
      p(
        "The division's free cash flow is expected to continue indefinitely at the same amount, with no growth. Kettle Ridge would hire all 410 of the division's employees.",
      ),
    ),
  ],
  body: [
    p(
      "Fairhaven Brands Inc. makes kitchen and outdoor cooking products. You are an analyst in its corporate development group. The board of directors is weighing two transactions for Year 3: buying all of the shares of Tidewell Cookware Co., a competitor, and selling Fairhaven's Outdoor Grills division. The chief financial officer has asked you to prepare the comparison below before the board meets.",
    ),
    p(
      "Using the information in the exhibits above, enter in column B the amount for each item in column A. Enter whole dollar amounts. If an excess is a shortfall, enter it as a negative number, using a leading minus sign.",
    ),
    grid("valuation", [560, 250], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Tidewell's enterprise value, using the comparable-company multiple"),
        num(
          48000000,
          "An EBITDA multiple values the whole business before financing, which is enterprise value: $6,000,000 × 8.0 = $48,000,000. Revenue and net income are not used, because the multiple is applied to EBITDA.",
        ),
      ],
      [
        cell("Tidewell's standalone equity value"),
        num(
          40500000,
          "Equity value is enterprise value minus debt plus cash: $48,000,000 - $9,000,000 + $1,500,000 = $40,500,000. This is what Tidewell's shares are worth on their own, and it is the figure comparable to a price paid for the shares.",
        ),
      ],
      [
        cell("Value of Tidewell's shares to Fairhaven, using the synergy estimate the CFO asks for"),
        num(
          46500000,
          "Value to the acquirer is standalone value plus a realistic estimate of synergies: $40,500,000 + $6,000,000 = $46,500,000. The CFO asks for the corporate development group's estimate, net of integration costs, because synergies are often overestimated.",
        ),
      ],
      [
        cell("Excess (shortfall) of that value over the sellers' asking price"),
        num(
          4500000,
          "$46,500,000 - $42,000,000 = $4,500,000. The price carries a premium of $42,000,000 - $40,500,000 = $1,500,000 over standalone value, and the realistic synergies of $6,000,000 more than earn it back. The sales team's $11,000,000 would give $9,500,000, an optimistic figure the CFO rejects.",
        ),
      ],
      [
        cell("Fairhaven's after-tax cash proceeds from selling Outdoor Grills"),
        num(
          27000000,
          "Tax is due on the gain, not on the whole price: $12,000,000 × 25% = $3,000,000. After-tax proceeds are $30,000,000 - $3,000,000 = $27,000,000.",
        ),
      ],
      [
        cell("Value to Fairhaven of keeping Outdoor Grills"),
        num(
          25000000,
          "A level cash flow expected to continue indefinitely is valued as a perpetuity: $2,500,000 ÷ 10% = $25,000,000. The carrying amount of $21,000,000 is a historical cost and says nothing about what the division is worth.",
        ),
      ],
      [
        cell(
          "Additional borrowing needed to pay the asking price for Tidewell if both transactions close and all of the after-tax proceeds from Outdoor Grills are applied to it",
        ),
        num(
          15000000,
          "$42,000,000 asking price - $27,000,000 after-tax proceeds = $15,000,000. Tidewell's own $9,000,000 of debt stays with Tidewell, and it was already deducted in arriving at the value of the shares, so it adds nothing to the cash Fairhaven must find.",
        ),
      ],
    ]),
    p(
      "For each transaction in column A, select in column B the conclusion best supported by your analysis.",
    ),
    grid("conclusions", [300, 510], [
      [head("Transaction"), head("Conclusion")],
      [
        cell("Buying all of Tidewell's shares at the asking price"),
        pick(
          TIDEWELL,
          TIDEWELL[0],
          "With the realistic synergies, Tidewell's shares are worth $46,500,000 to Fairhaven, $4,500,000 more than the $42,000,000 price, so the premium is earned back. The $9,500,000 figure relies on the sales team's estimate. A premium over standalone value is normal and is not a reason to decline when synergies cover it. Adding Tidewell's debt to the price counts it twice, since equity value already deducts it.",
        ),
      ],
      [
        cell("Selling Outdoor Grills to Kettle Ridge Partners"),
        pick(
          GRILLS,
          GRILLS[0],
          "Fairhaven keeps $27,000,000 after tax, against $25,000,000 of value if it holds the division, so the sale adds $2,000,000. The carrying amount is irrelevant to the decision. Taxing the whole price ($30,000,000 × 25%) would wrongly show proceeds of $22,500,000. The lost cash flows are already counted in the $25,000,000 value of keeping the division.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-BAR-00022: covenants and financing alternatives ---------------- */

const COVENANTS = [
  "None of the covenants",
  "Maximum debt-to-equity",
  "Minimum times interest earned",
  "Minimum debt service coverage",
];

const ALTERNATIVES = [
  "Alternative A: all term loan",
  "Alternative B: all common stock",
  "Alternative C: half term loan and half common stock",
];

const covenantFinancing: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00022",
  title: "Capital structure: covenants and leverage under financing alternatives",
  blueprint: "I-B-2",
  skill: "Analysis",
  reference: "/bar/business-analysis-prospective/capital-structure",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "loan-agreement",
      "Loan Agreement Excerpt",
      p(
        "**Term Loan Agreement between Brightwater Plastics Inc. (Borrower) and Granite Trust Bank (Lender)**\n**Article 7, Covenants (excerpt)**",
      ),
      p(
        "**7.1 Financial covenants.** Borrower shall maintain the following ratios, each computed from Borrower's financial statements as defined below:",
      ),
      ul(
        "(a) **Debt-to-equity.** Total funded debt divided by total stockholders' equity shall not exceed 1.50 at any time. The ratio is tested immediately after any borrowing or any issue of equity.",
        "(b) **Times interest earned.** Earnings before interest and income taxes (EBIT) for each fiscal year divided by interest expense for that year shall be at least 3.00.",
        "(c) **Debt service coverage.** EBIT plus depreciation and amortization (EBITDA) for each fiscal year divided by the sum of interest expense and scheduled principal payments on all funded debt for that year shall be at least 1.25.",
      ),
      p(
        "**7.2 Reporting.** Borrower shall deliver audited annual financial statements to Lender within 120 days after the end of each fiscal year.",
      ),
      p(
        "**8.1 Events of default.** A failure to comply with section 7.1 is an event of default, upon which Lender may declare all amounts outstanding immediately due and payable.",
      ),
    ),
    exhibit(
      "projections",
      "Treasury Projections for Year 3",
      p("**Brightwater Plastics Inc.**\n**Projections prepared by the treasury group, before the new financing**"),
      table(
        ["Item", "Amount"],
        [
          ["Total funded debt, December 31, Year 2", "$12,000,000"],
          ["Total stockholders' equity, December 31, Year 2", "$16,000,000"],
          ["Common shares outstanding, December 31, Year 2", "1,200,000"],
          ["EBIT for Year 3, including the new molding line", "$6,000,000"],
          ["Depreciation and amortization for Year 3, including the new molding line", "$1,500,000"],
          ["Interest on existing debt for Year 3", "$720,000"],
          ["Scheduled principal payments on existing debt for Year 3", "$1,600,000"],
          ["Income tax rate", "25%"],
          ["Market price of common stock, net of issue costs, per share", "$30"],
          ["Brightwater's credit rating (Varick Ratings)", "BBB-"],
        ],
        { widths: [null, 160], align: ["left", "right"] },
      ),
    ),
    exhibit(
      "alternatives",
      "Financing Alternatives Memo",
      fields(
        ["To:", "Board of directors"],
        ["From:", "Treasurer"],
        ["Date:", "November 20, Year 2"],
        ["Subject:", "Financing the $9,000,000 molding line"],
      ),
      p(
        "The molding line will be bought on January 1, Year 3, for $9,000,000. Each alternative below would close on that date, and any new shares would be outstanding for all of Year 3.",
      ),
      ul(
        "**Alternative A.** Borrow $9,000,000 from Granite Trust Bank under a new term loan at 8%. Principal of $3,000,000 is repaid each December 31 from Year 3 through Year 5, with interest on the outstanding balance paid on the same dates.",
        "**Alternative B.** Issue 300,000 common shares at $30, net of issue costs.",
        "**Alternative C.** Borrow $4,500,000 under a new term loan at 8%, repaying $1,500,000 of principal each December 31 from Year 3 through Year 5, with interest on the outstanding balance paid on the same dates, and issue 150,000 common shares at $30, net of issue costs.",
      ),
      p(
        "My staff's figures for Alternative B: debt-to-equity 0.48, times interest earned 8.33, debt service coverage 3.23 and earnings per share of $2.64 for Year 3. Figures for the other two are still being prepared.",
      ),
      p(
        "As agreed at the last meeting, the board will choose the alternative that gives the highest projected earnings per share for Year 3 while keeping Brightwater in compliance with every covenant in section 7.1 of the Granite Trust agreement.",
      ),
    ),
  ],
  body: [
    p(
      "Brightwater Plastics Inc. makes molded plastic parts and has 1,200,000 common shares outstanding, with no preferred stock. You are a financial analyst in its treasury group. Brightwater must decide how to finance a new molding line that it will buy on January 1, Year 3, and the treasurer has asked you to finish the analysis of the alternatives in the exhibits.",
    ),
    p(
      "Using the information in the exhibits above, enter in columns B and C each measure for Alternatives A and C. Compute each measure as the loan agreement defines it, using the projections for Year 3, and the debt-to-equity ratio immediately after the financing. Round each ratio, and earnings per share, to two decimal places.",
    ),
    grid("measures", [400, 205, 205], [
      [head("Measure"), head("Alternative A"), head("Alternative C")],
      [
        cell("Debt-to-equity ratio"),
        num(
          1.31,
          "Debt becomes $12,000,000 + $9,000,000 = $21,000,000, and equity is unchanged at $16,000,000: $21,000,000 ÷ $16,000,000 = 1.3125, or 1.31, within the 1.50 limit.",
          decimals(2),
        ),
        num(
          0.8,
          "Debt becomes $12,000,000 + $4,500,000 = $16,500,000, and equity $16,000,000 + (150,000 × $30) = $20,500,000: $16,500,000 ÷ $20,500,000 = 0.80.",
          decimals(2),
        ),
      ],
      [
        cell("Times interest earned"),
        num(
          4.17,
          "Interest is $720,000 + ($9,000,000 × 8%) = $1,440,000, since the full balance is outstanding until the first repayment on December 31. $6,000,000 ÷ $1,440,000 = 4.17, above the 3.00 minimum.",
          decimals(2),
        ),
        num(
          5.56,
          "Interest is $720,000 + ($4,500,000 × 8%) = $1,080,000. $6,000,000 ÷ $1,080,000 = 5.56.",
          decimals(2),
        ),
      ],
      [
        cell("Debt service coverage"),
        num(
          1.24,
          "EBITDA is $6,000,000 + $1,500,000 = $7,500,000. Debt service is $1,440,000 of interest + $1,600,000 + $3,000,000 of principal = $6,040,000. $7,500,000 ÷ $6,040,000 = 1.24, below the 1.25 minimum.",
          decimals(2),
        ),
        num(
          1.79,
          "Debt service is $1,080,000 of interest + $1,600,000 + $1,500,000 of principal = $4,180,000. $7,500,000 ÷ $4,180,000 = 1.79.",
          decimals(2),
        ),
      ],
      [
        cell("Earnings per share for Year 3 ($)"),
        num(
          2.85,
          "Net income is ($6,000,000 - $1,440,000) × (1 - 25%) = $3,420,000, spread over the existing 1,200,000 shares: $2.85.",
          decimals(2),
        ),
        num(
          2.73,
          "Net income is ($6,000,000 - $1,080,000) × 75% = $3,690,000, over 1,200,000 + 150,000 = 1,350,000 shares: $2.73.",
          decimals(2),
        ),
      ],
    ]),
    p(
      "Complete the table below. In row 2, enter a whole dollar amount. In rows 3 and 4, select the best answer from the list.",
    ),
    grid("conclusions", [400, 410], [
      [head("Question"), head("Answer")],
      [
        cell("Level of Year 3 EBIT at which Alternatives A and B would give the same earnings per share ($)"),
        num(
          4320000,
          "Set the two EPS amounts equal: (EBIT - $1,440,000) × 75% ÷ 1,200,000 = (EBIT - $720,000) × 75% ÷ 1,500,000. Cross-multiplying, 1,500,000 × (EBIT - 1,440,000) = 1,200,000 × (EBIT - 720,000), so 300,000 × EBIT = 1,296,000,000,000, and EBIT = $4,320,000. The existing interest is paid under both plans and appears on both sides. Above this level, as at the projected $6,000,000, borrowing gives the higher EPS.",
        ),
      ],
      [
        cell("Covenant in section 7.1 that Alternative A would breach"),
        pick(
          COVENANTS,
          "Minimum debt service coverage",
          "Alternative A keeps debt-to-equity at 1.31 (limit 1.50) and interest coverage at 4.17 (minimum 3.00), but its $3,000,000 of principal repayments pull debt service coverage down to 1.24, below 1.25. Times interest earned ignores principal, which takes cash all the same; that is why lenders on amortizing loans add a coverage test.",
        ),
      ],
      [
        cell("Alternative that meets the board's criterion"),
        pick(
          ALTERNATIVES,
          "Alternative C: half term loan and half common stock",
          "Alternative A has the highest EPS, $2.85, but breaches the debt service coverage covenant, which would be an event of default. Of the two that comply, Alternative C gives EPS of $2.73 against $2.64 for Alternative B, so it meets the board's criterion.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-BAR-00023: goodwill impairment memo ---------------------------- */

const GOODWILL_ACCOUNTS = [
  "Amortization expense",
  "Cash",
  "Gain on sale of business",
  "Goodwill",
  "Goodwill impairment loss",
  "Loss on sale of business",
  "Net assets of Mobile Imaging",
  "Other comprehensive income",
  "Property, plant, and equipment",
  "Retained earnings",
];

const goodwillImpairment: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00023",
  title: "Goodwill: disposal of part of a reporting unit and the annual impairment test",
  blueprint: "II-A",
  skill: "Application",
  reference: "/bar/technical-accounting-assets-and-revenue/indefinite-lived-intangible-assets",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "goodwill",
      "Goodwill by Reporting Unit",
      p("**Larchmont Health Technologies Inc.**\n**Goodwill by reporting unit, January 1, Year 3**"),
      table(
        ["Reporting unit", "Goodwill", "Source"],
        [
          ["Diagnostics", "$8,000,000", "Acquisition of Pellham Imaging, Year 1"],
          ["Clinical Software", "4,000,000", "Acquisition of Corvid Health Systems, Year 2"],
          ["Supplies", "2,500,000", "Acquisition of Brightline Medical, Year 1"],
          ["**Total**", "**$14,500,000**", ""],
        ],
        { widths: [170, 140, null], align: ["left", "right", "left"] },
      ),
      p(
        "The businesses acquired from Pellham Imaging, including its Mobile Imaging business, were integrated into the Diagnostics reporting unit soon after the acquisition. Larchmont performs its annual goodwill impairment test at December 31.",
      ),
    ),
    exhibit(
      "sale",
      "Sale of Mobile Imaging",
      p("**Larchmont Health Technologies Inc.**\n**Closing summary, sale of Mobile Imaging, June 30, Year 3**"),
      table(
        ["Item", "Amount"],
        [
          ["Cash received from Halvard Diagnostic Partners", "$9,000,000"],
          ["Carrying amount of Mobile Imaging's identifiable net assets", "$6,500,000"],
          ["Fair value of Mobile Imaging", "$9,000,000"],
          ["Fair value of the part of the Diagnostics unit retained", "$27,000,000"],
          ["Carrying amount of the identifiable net assets of the part of the Diagnostics unit retained", "$17,500,000"],
        ],
        { widths: [null, 160], align: ["left", "right"] },
      ),
      p(
        "Mobile Imaging is a business: it was sold with its equipment, customer contracts, scheduling processes and 85 employees. The fair values were measured as of June 30, Year 3, by an independent valuation firm. Larchmont has not yet made any entry for the sale.",
      ),
    ),
    exhibit(
      "test",
      "Impairment Test Summary",
      p("**Larchmont Health Technologies Inc.**\n**Goodwill impairment test, December 31, Year 3**"),
      table(
        ["Reporting unit", "Carrying amount of identifiable net assets (excluding goodwill)", "Fair value of the reporting unit"],
        [
          ["Diagnostics", "$18,000,000", "$21,500,000"],
          ["Clinical Software", "$15,000,000", "$13,800,000"],
          ["Supplies", "$11,000,000", "Not measured (qualitative assessment)"],
        ],
        { widths: [150, null, 230], align: ["left", "right", "right"] },
      ),
      ul(
        "The long-lived assets and other intangible assets of each unit were tested for impairment before goodwill, and none was impaired.",
        "Supplies: after weighing macroeconomic, industry, cost and unit-specific factors, management concluded that it is not more likely than not that the unit's fair value is less than its carrying amount.",
        "Larchmont's market capitalization at December 31, Year 3, was $71,000,000.",
      ),
    ),
  ],
  body: [
    p(
      "Larchmont Health Technologies Inc., a public business entity, reports under U.S. GAAP and has three reporting units. You are a senior accountant in its financial reporting group. A staff accountant has drafted the memo below on the sale of the Mobile Imaging business and the Year 3 goodwill impairment test, and the controller has asked you to review it against the exhibits above. Ignore income taxes.",
    ),
    p(
      "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].",
    ),
    review(
      "memo",
      rfields(
        ["To:", "Controller"],
        ["From:", "Staff accountant"],
        ["Date:", "January 22, Year 4"],
        ["Subject:", "Goodwill, Year 3 (DRAFT)"],
      ),
      rp(
        "Larchmont Health Technologies Inc. is a public business entity. ",
        segment(
          "level",
          "It tests goodwill for impairment at the level of each of its three reporting units, at December 31 of each year, and more often if events indicate that a unit's fair value may have fallen below its carrying amount.",
          [
            "It has elected the private company alternative: it amortizes goodwill over 10 years and tests it at the entity level only when a triggering event occurs.",
            "It tests goodwill for impairment at the entity level, comparing Larchmont's market capitalization with its total stockholders' equity.",
            "It tests goodwill for impairment separately for each business it has acquired, at the anniversary of each acquisition.",
          ],
          "original",
          "A public business entity cannot use the private company alternative. It tests goodwill at the reporting unit level, at least annually and on the same date each year, and between annual tests when a triggering event occurs, which is what the original says.",
        ),
      ),
      rp(
        "On June 30, Year 3, Larchmont sold Mobile Imaging, a business within the Diagnostics reporting unit, for $9,000,000 in cash. ",
        segment(
          "allocation",
          "Because goodwill cannot be sold separately from a business, none of the Diagnostics unit's goodwill was included in the carrying amount of the business sold, and the gain on the sale was $2,500,000.",
          [
            "Of the Diagnostics unit's goodwill, $2,000,000 was included in the carrying amount of the business sold, based on the relative fair values of Mobile Imaging and the part of the unit retained, and the gain on the sale was $500,000.",
            "Of the Diagnostics unit's goodwill, $2,166,667 was included in the carrying amount of the business sold, based on the relative carrying amounts of Mobile Imaging and the part of the unit retained, and the gain on the sale was $333,333.",
            "All $8,000,000 of the Diagnostics unit's goodwill was included in the carrying amount of the business sold, and the loss on the sale was $5,500,000.",
          ],
          "Of the Diagnostics unit's goodwill, $2,000,000 was included in the carrying amount of the business sold, based on the relative fair values of Mobile Imaging and the part of the unit retained, and the gain on the sale was $500,000.",
          "When a business within a reporting unit is sold, goodwill goes with it in proportion to relative fair values, not carrying amounts: $9,000,000 ÷ ($9,000,000 + $27,000,000) = 25%, and $8,000,000 × 25% = $2,000,000. Mobile Imaging was integrated into the unit, so the relative fair value rule applies, not the rule that sends a never-integrated business's own goodwill with it. Gain: $9,000,000 - $6,500,000 - $2,000,000 = $500,000.",
        ),
        " Immediately after the sale, we tested the goodwill left in the Diagnostics unit for impairment, and no loss resulted.",
      ),
      rp(
        "At December 31, Year 3, the Diagnostics unit had identifiable net assets with a carrying amount of $18,000,000 ",
        segment(
          "diagnostics",
          "and goodwill of $8,000,000. Its fair value of $21,500,000 was $4,500,000 less than its carrying amount of $26,000,000, so we recognized a $4,500,000 impairment loss.",
          [
            "and goodwill of $6,000,000. Its fair value of $21,500,000 was $2,500,000 less than its carrying amount of $24,000,000, so we recognized a $2,500,000 impairment loss.",
            "and goodwill of $6,000,000. Its fair value of $21,500,000 exceeded the carrying amount of its identifiable net assets, so no impairment loss was recognized.",
            "and goodwill of $6,000,000. Its fair value of $21,500,000 was less than its carrying amount of $24,000,000, so we wrote off all $6,000,000 of its goodwill.",
          ],
          "and goodwill of $6,000,000. Its fair value of $21,500,000 was $2,500,000 less than its carrying amount of $24,000,000, so we recognized a $2,500,000 impairment loss.",
          "After the sale, Diagnostics has goodwill of $8,000,000 - $2,000,000 = $6,000,000 and a carrying amount of $18,000,000 + $6,000,000 = $24,000,000, including goodwill. The shortfall of $24,000,000 - $21,500,000 = $2,500,000 is less than the goodwill, so the whole $2,500,000 is the loss. Comparing fair value with identifiable net assets alone leaves out the goodwill being tested.",
        ),
      ),
      rp(
        "The Clinical Software unit had identifiable net assets with a carrying amount of $15,000,000 and goodwill of $4,000,000, a carrying amount of $19,000,000, and its fair value was $13,800,000. ",
        segment(
          "clinical",
          "We recognized an impairment loss of $5,200,000, reducing goodwill to zero and the unit's other assets by $1,200,000 in proportion to their carrying amounts.",
          [
            "We recognized an impairment loss of $4,000,000, which reduced the unit's goodwill to zero.",
            "We recognized an impairment loss of $1,200,000, the amount by which the unit's fair value fell short of its identifiable net assets.",
            "We recognized an impairment loss of $5,200,000, all of it charged to goodwill.",
          ],
          "We recognized an impairment loss of $4,000,000, which reduced the unit's goodwill to zero.",
          "The shortfall is $19,000,000 - $13,800,000 = $5,200,000, but a goodwill impairment loss is capped at the goodwill of the unit, $4,000,000. The goodwill test never writes down the unit's other assets, which were tested first under their own rules and were not impaired. Charging $5,200,000 to goodwill would leave it negative.",
        ),
        " ",
        segment(
          "remainder",
          "The remaining $1,200,000 of the shortfall will be recognized as a goodwill impairment loss in Year 4 if the unit's fair value has not recovered by then.",
          [
            "The remaining $1,200,000 of the shortfall was deferred and will be recognized when the unit is sold.",
            "The remaining $1,200,000 of the shortfall was recognized in other comprehensive income.",
          ],
          "delete",
          "Once goodwill is zero, the part of a shortfall that exceeds it is not recognized by the goodwill test, now or later, and it is neither deferred nor taken to other comprehensive income. The unit has no goodwill left to impair, so the sentence should go and neither alternative can replace it.",
        ),
      ),
      rp(
        segment(
          "supplies",
          "For the Supplies unit, our qualitative assessment concluded that it is not more likely than not that the unit's fair value is less than its carrying amount, so no quantitative test was required and no loss was recognized.",
          [
            "For the Supplies unit, our qualitative assessment was favorable, but a quantitative test is still required each year, so the unit's fair value will be measured before the statements are issued.",
            "For the Supplies unit, our qualitative assessment was favorable, so its goodwill was reduced only to the amount the assessment supports.",
          ],
          "original",
          "The qualitative assessment is optional, and when it concludes that a unit's fair value is not more likely than not below its carrying amount, the test stops there. No quantitative test or loss is required for Supplies, as the original says.",
        ),
      ),
      rp(
        segment(
          "method",
          "For each unit with a shortfall, we measured the loss by assigning the unit's fair value to its individual assets and liabilities and comparing the implied fair value of its goodwill with the goodwill's carrying amount.",
          [
            "For each unit with a shortfall, we measured the loss as the excess of the unit's carrying amount, including goodwill, over its fair value, limited to the goodwill of the unit.",
            "For each unit with a shortfall, we measured the loss as the excess of the undiscounted cash flows expected from the unit over its fair value.",
          ],
          "For each unit with a shortfall, we measured the loss as the excess of the unit's carrying amount, including goodwill, over its fair value, limited to the goodwill of the unit.",
          "ASU 2017-04 removed the implied fair value step. The loss is now measured in one step: carrying amount, including goodwill, minus fair value, capped at goodwill. Undiscounted cash flows belong to the recoverability test for long-lived assets under ASC 360, not to goodwill.",
        ),
        " The goodwill impairment losses will be presented as a separate line item in the income statement, within continuing operations. ",
        segment(
          "reversal",
          "If the units' fair values recover in later years, the losses will be reversed, up to the goodwill originally recognized.",
          [
            "The losses will not be reversed, even if the units' fair values recover in later years.",
            "If the units' fair values recover within the next 12 months, the losses will be reversed through other comprehensive income.",
          ],
          "The losses will not be reversed, even if the units' fair values recover in later years.",
          "A goodwill impairment loss is never reversed. The reduced goodwill becomes the new carrying amount for later tests, whatever happens to the unit's fair value.",
        ),
      ),
    ),
    p(
      "Prepare the journal entries below. Larchmont has recorded neither transaction.",
    ),
    ul(
      "To prepare an entry, select an account in the Account Name column and enter an amount in the Debit or the Credit column of the same line. Use only as many lines as the entry needs.",
      "Enter whole numbers.",
      "If no entry is required, check the No Entry Required box above the table.",
    ),
    p(
      "**1.** Record the sale of Mobile Imaging on June 30, Year 3.",
    ),
    journal(
      "sale-entry",
      GOODWILL_ACCOUNTS,
      [
        dr("Cash", 9000000),
        cr("Net assets of Mobile Imaging", 6500000),
        cr("Goodwill", 2000000),
        cr("Gain on sale of business", 500000),
      ],
      [
        "The carrying amount disposed of is Mobile Imaging's identifiable net assets, $6,500,000, plus the goodwill that goes with it, $8,000,000 × 25% = $2,000,000.",
        "The gain is $9,000,000 - $6,500,000 - $2,000,000 = $500,000. Leaving out the goodwill would overstate the gain at $2,500,000 and leave the $2,000,000 in the Diagnostics unit.",
        "The $6,000,000 of goodwill left in the unit is then tested for impairment: $17,500,000 + $6,000,000 = $23,500,000 is less than the retained part's $27,000,000 fair value, so no loss arises at June 30.",
      ],
    ),
    p("**2.** Record the goodwill impairment losses from the annual test at December 31, Year 3."),
    journal(
      "impairment-entry",
      GOODWILL_ACCOUNTS,
      [dr("Goodwill impairment loss", 6500000), cr("Goodwill", 6500000)],
      [
        "Diagnostics: $24,000,000 - $21,500,000 = $2,500,000. Clinical Software: the $5,200,000 shortfall is capped at its $4,000,000 of goodwill. Supplies: no loss after the qualitative assessment.",
        "Total loss: $2,500,000 + $4,000,000 = $6,500,000, credited directly to goodwill. Goodwill is not amortized by a public business entity, so there is no accumulated amortization to credit.",
      ],
    ),
  ],
};

/* ---- TBS-BAR-00024: internally developed software ---------------------- */

const internalSoftware: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00024",
  title: "Internally developed software: internal-use and for-sale projects",
  blueprint: "II-B",
  skill: "Application",
  reference: "/bar/technical-accounting-assets-and-revenue/internally-developed-software",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "route-planner",
      "Route Planner Project Costs",
      p("**Kestrel Freight Systems Inc.**\n**Route planner project: costs and milestones, Year 1**"),
      table(
        ["Dates", "Activity", "Amount"],
        [
          ["Jan. 10 - Feb. 25", "Feasibility study; evaluating three vendors' packages and deciding to build in-house", "$60,000"],
          ["Mar. 1", "*Board approves the project and commits funding; management judges it probable that the project will be completed and the software used as intended*", ""],
          ["Mar. - Aug.", "Fees of Larkin Code Partners for design, coding and configuration", "420,000"],
          ["Mar. - Aug.", "Salaries and benefits of Kestrel programmers, for time spent directly on the project", "260,000"],
          ["Mar. - Sep.", "IT department overhead allocated to the project (rent, utilities, administration)", "45,000"],
          ["Mar. - Sep.", "Interest capitalized under ASC 835-20 on borrowings that financed the project", "18,000"],
          ["July", "Utility software bought to convert the old system's route data into the new system's format", "25,000"],
          ["August", "Staff time spent cleansing and reconciling old route data before conversion", "35,000"],
          ["Aug. - Sep.", "Testing, including parallel processing with the old system", "55,000"],
          ["Sep. 30", "*All substantial testing complete; the system is ready for its intended use*", ""],
          ["Sep. - Oct.", "Training of dispatchers and drivers", "40,000"],
          ["Nov. 1", "*System placed in service at all depots*", ""],
          ["Nov. - Dec.", "Maintenance and minor bug fixes", "12,000"],
        ],
        { widths: [120, null, 110], align: ["left", "left", "right"] },
      ),
      p(
        "The route planner is for Kestrel's own dispatch operations, and Kestrel has no plan to market it. It will be amortized on a straight-line basis over 5 years, with no residual value.",
      ),
    ),
    exhibit(
      "fleetlink",
      "FleetLink Product Costs",
      p("**Kestrel Freight Systems Inc.**\n**FleetLink mobile application: costs and milestones**"),
      table(
        ["Dates", "Activity", "Amount"],
        [
          ["Jan. - Mar., Year 1", "Product planning and concept design", "$150,000"],
          ["Apr. - June, Year 1", "Coding and testing of a prototype", "210,000"],
          ["June 30, Year 1", "*Working model completed and tested; confirmed consistent with the product design*", ""],
          ["July - Dec., Year 1", "Coding and testing of the final product", "300,000"],
          ["Nov. - Dec., Year 1", "User documentation and training materials for the product masters", "40,000"],
          ["Jan. 1, Year 2", "*Product available for general release to customers*", ""],
          ["Year 2", "Customer support and maintenance", "45,000"],
        ],
        { widths: [150, null, 110], align: ["left", "left", "right"] },
      ),
      ul(
        "FleetLink is sold to independent truckers under perpetual licenses. Customers download it and run it on their own phones and tablets. Kestrel does not prepare a detailed program design for its products.",
        "At general release, Kestrel expected gross revenue from FleetLink of $1,500,000 over Years 2 through 5, its estimated economic life of 4 years.",
        "Gross revenue for Year 2 was $600,000. At December 31, Year 2, Kestrel still expects $900,000 of gross revenue over Years 3 through 5, and $240,000 of costs for maintenance and customer support over those years.",
      ),
    ),
  ],
  body: [
    p(
      "Kestrel Freight Systems Inc. operates a trucking and logistics business and reports under U.S. GAAP, with a fiscal year that ends December 31. In Year 1, it developed two pieces of software: a route planner for its own dispatchers and FleetLink, a mobile application that it sells to independent truckers. You are a senior accountant, and the controller has asked you to determine the amounts for both projects that will appear in Kestrel's financial statements.",
    ),
    p(
      "Using the information in the exhibits above, enter in column B the amount for each item in column A. Enter whole numbers. If the amount is zero, enter a zero.",
    ),
    grid("software", [580, 230], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Route planner: cost capitalized as internal-use software"),
        num(
          778000,
          "Only costs of the application development stage, from March 1 to the September 30 readiness date, of the kinds ASC 350-40 allows are capitalized: external fees $420,000 + direct payroll $260,000 + testing $55,000 + interest $18,000 + data conversion software $25,000 = $778,000. Software that converts old data is the one data conversion cost that is capitalized.",
        ),
      ],
      [
        cell("Route planner: Year 1 expense for project costs, other than amortization"),
        num(
          192000,
          "Expensed: the preliminary stage study $60,000, allocated overhead $45,000, cleansing old data $35,000, training $40,000 and maintenance $12,000, a total of $192,000. Overhead and data cleansing are expensed even in the development stage, and training always is.",
        ),
      ],
      [
        cell("Route planner: amortization for Year 1"),
        num(
          38900,
          "Amortization begins when the software is ready for its intended use, September 30, not when it was placed in service on November 1: $778,000 ÷ 5 × 3/12 = $38,900.",
        ),
      ],
      [
        cell("Route planner: carrying amount at December 31, Year 2"),
        num(
          583500,
          "Year 2 amortization is $778,000 ÷ 5 = $155,600. Carrying amount: $778,000 - $38,900 - $155,600 = $583,500.",
        ),
      ],
      [
        cell("FleetLink: research and development expense for Year 1"),
        num(
          360000,
          "Software to be sold follows ASC 985-20. Costs incurred before technological feasibility, established by the working model on June 30, are research and development expense: $150,000 + $210,000 = $360,000.",
        ),
      ],
      [
        cell("FleetLink: capitalized software cost at December 31, Year 1"),
        num(
          340000,
          "Costs of producing the product masters between technological feasibility and general release are capitalized: coding and testing $300,000 + documentation and training materials $40,000 = $340,000.",
        ),
      ],
      [
        cell("FleetLink: amortization for Year 2"),
        num(
          136000,
          "Amortization is the greater of the revenue-based amount, $340,000 × $600,000 ÷ ($600,000 + $900,000) = $136,000, and the straight-line amount, $340,000 ÷ 4 = $85,000. The revenue-based amount is greater.",
        ),
      ],
      [
        cell("FleetLink: carrying amount at December 31, Year 2"),
        num(
          204000,
          "The unamortized cost is $340,000 - $136,000 = $204,000. Its net realizable value, $900,000 of expected revenue - $240,000 of costs = $660,000, is higher, so no write-down is needed. Year 2 customer support of $45,000 is expensed and does not affect the asset.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-BAR-00025: revenue analytics ------------------------------------ */

const REVENUE_CONCLUSIONS = [
  "Recorded correctly: the customer obtained control in Year 2",
  "Bill-and-hold criteria not met: revenue on delivery",
  "Consignment: revenue as the distributor resells",
  "Acceptance not a formality: revenue on acceptance",
  "Right to access: revenue over the license period",
  "Right to use: revenue when the license period begins",
  "Collection not probable: no contract exists",
];
const revenueConclusion = picker(REVENUE_CONCLUSIONS);

const revenueAnalytics: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00025",
  title: "Revenue recognition: investigating transactions flagged by revenue analytics",
  blueprint: "II-C",
  skill: "Analysis",
  reference: "/bar/technical-accounting-assets-and-revenue/revenue-recognition",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "dashboard",
      "Quarterly Revenue Dashboard",
      p("**Northgate Industrial Supply Corp.**\n**Revenue dashboard, Year 2 (dollar amounts in thousands)**"),
      table(
        ["Metric", "Q1", "Q2", "Q3", "Q4"],
        [
          ["Revenue", "$5,200", "$5,350", "$5,100", "$6,480"],
          ["Customer orders received", "410", "425", "398", "405"],
          ["Days sales outstanding", "41", "42", "40", "53"],
          ["Contract liability, end of quarter", "$610", "$590", "$620", "$575"],
        ],
        { widths: [null, 90, 90, 90, 90], align: ["left", "right", "right", "right", "right"] },
      ),
      p(
        "Q4 revenue rose 27% over Q3 while orders received were about flat, and days sales outstanding rose by 13 days. The revenue analytics team traced most of the increase to the five transactions in the exceptions report.",
      ),
    ),
    exhibit(
      "exceptions",
      "Revenue Exceptions Report",
      p("**Northgate Industrial Supply Corp.**\n**Q4, Year 2: revenue transactions flagged by automated tests**"),
      table(
        ["Ref.", "Customer", "Recorded", "Revenue recorded", "Test that flagged it"],
        [
          ["R-1", "Ardent Mills Co.", "Dec. 18", "$240,000", "Invoiced; no shipping record by Dec. 31"],
          ["R-2", "Belmont Foundry Inc.", "Dec. 27", "$180,000", "Invoiced; no shipping record by Dec. 31"],
          ["R-3", "Coastal Equipment Distributors", "Nov. 15", "$150,000", "No cash received in 45 days; return rights in contract"],
          ["R-4", "Delancey Packaging Co.", "Dec. 22", "$320,000", "Customer acceptance clause in contract"],
          ["R-5", "Everton Tools Ltd.", "Oct. 1", "$360,000", "Recognized in one period; contract term over one year"],
        ],
        { widths: [50, 190, 80, 120, null], align: ["left", "left", "left", "right", "left"] },
      ),
    ),
    exhibit(
      "contract-notes",
      "Contract File Notes",
      p("**Northgate Industrial Supply Corp.**\n**Notes from contract files for flagged transactions, prepared by the revenue analytics team**"),
      ul(
        "**R-1.** Ardent ordered 400 pumps at $600 each. In a letter dated December 10, Year 2, Ardent asked Northgate to hold the pumps until its new distribution center opens in March, Year 3. The pumps were finished on December 15, tagged with Ardent's name and stored in a separate locked bay, ready to ship. The contract prohibits Northgate from using them or sending them to any other customer. Ardent pays Northgate's standard storage fee of $1,500 a month under a separate agreement, and payment for the pumps is due January 17, Year 3.",
        "**R-2.** Belmont ordered 300 valves at $600 each and asked Northgate to deliver them in February, Year 3, when its plant expansion is finished. The valves are kept in Northgate's general warehouse with its other stock. When stock runs short, the warehouse manager fills other customers' orders from them and replaces them before Belmont's delivery date.",
        "**R-3.** Northgate shipped 300 compressors to Coastal on November 15, Year 2. Coastal pays Northgate $500 for each compressor only when Coastal resells it to one of its own customers, at a price Coastal sets. Coastal may return unsold compressors at any time, and Northgate may require Coastal to send them to another distributor. Coastal reports that it had resold 120 of the compressors by December 31, Year 2.",
        "**R-4.** Northgate shipped a packaging line to Delancey on December 22, Year 2, for $320,000. The line is a standard model assembled from catalog components. The contract states that Delancey accepts the line only after it runs at 1,200 packages an hour for five consecutive days in Delancey's plant, a test Northgate cannot perform in its own facility, and that Northgate has no right to payment until acceptance. Delancey accepted the line on January 14, Year 3.",
        "**R-5.** On October 1, Year 2, Everton paid Northgate a nonrefundable $360,000 for a license to use Northgate's trade name and logo on Everton's own line of hand tools for three years, from October 1, Year 2, to September 30, Year 5. Northgate continues to advertise the trade name and to maintain its reputation with buyers. Everton owes nothing more under the license.",
      ),
      p("Credit checks were performed on all five customers before their contracts were signed, and each was approved."),
    ),
  ],
  body: [
    p(
      "Northgate Industrial Supply Corp. makes and sells pumps, valves, compressors and packaging equipment and reports under U.S. GAAP. Its fiscal year ends December 31. You are a senior analyst in the financial reporting group. Before Northgate closes its books for Year 2, the revenue analytics team has run automated tests on fourth-quarter revenue and pulled the contract files for the transactions the tests flagged.",
    ),
    p(
      "Using the information in the exhibits above, complete the table below for each flagged transaction in column A:",
    ),
    ul(
      "In column B, select the conclusion that best describes how revenue should be recognized on the transaction. " + ANY_TIMES,
      "In column C, enter the revenue that Northgate should recognize on the transaction for Year 2. Enter whole numbers. If no revenue should be recognized in Year 2, enter a zero.",
    ),
    grid("flagged", [250, 370, 190], [
      [head("Transaction"), head("Conclusion"), head("Year 2 revenue ($)")],
      [
        cell("R-1: Ardent Mills Co., $240,000 recorded December 18"),
        revenueConclusion(
          "Recorded correctly: the customer obtained control in Year 2",
          "All four bill-and-hold criteria are met: Ardent asked for the arrangement for a substantive reason, the pumps are identified as Ardent's, they are ready to ship, and Northgate cannot use them or send them to anyone else. Ardent obtained control in December even though Northgate still holds the pumps. Storage is priced separately at Northgate's standard rate.",
        ),
        num(
          240000,
          "400 pumps × $600 = $240,000, all recognized in Year 2, as recorded. Payment terms and the January due date do not affect when control passed.",
        ),
      ],
      [
        cell("R-2: Belmont Foundry Inc., $180,000 recorded December 27"),
        revenueConclusion(
          "Bill-and-hold criteria not met: revenue on delivery",
          "The valves are not set apart as Belmont's, and Northgate uses them to fill other customers' orders. A bill-and-hold arrangement transfers control only if the seller cannot use the goods or direct them to another customer, so Belmont does not control the valves until delivery in Year 3.",
        ),
        num(
          0,
          "None of the $180,000 belongs in Year 2. The sale is recognized when the valves are delivered in February, Year 3.",
        ),
      ],
      [
        cell("R-3: Coastal Equipment Distributors, $150,000 recorded November 15"),
        revenueConclusion(
          "Consignment: revenue as the distributor resells",
          "Coastal has no obligation to pay until it resells, may return unsold units, and Northgate can redirect them to another distributor: these are the indicators of a consignment. Northgate keeps control until each compressor is resold.",
        ),
        num(
          60000,
          "120 compressors resold × $500 = $60,000. The other 180 compressors, $90,000 at Northgate's price, are still Northgate's inventory at December 31.",
        ),
      ],
      [
        cell("R-4: Delancey Packaging Co., $320,000 recorded December 22"),
        revenueConclusion(
          "Acceptance not a formality: revenue on acceptance",
          "Acceptance depends on output in Delancey's own plant, which Northgate cannot test in advance, so acceptance is substantive and Delancey does not obtain control until it accepts. A standard model with no right to payment before acceptance does not qualify for recognition over time.",
        ),
        num(
          0,
          "Delancey accepted the line on January 14, Year 3, so all $320,000 is Year 3 revenue.",
        ),
      ],
      [
        cell("R-5: Everton Tools Ltd., $360,000 recorded October 1"),
        revenueConclusion(
          "Right to access: revenue over the license period",
          "A trade name and logo are symbolic intellectual property, with no standalone functionality; their value comes from Northgate's continuing activities to support the brand. A license of symbolic IP is a right to access, recognized over the license period, not at the start as functional IP would be.",
        ),
        num(
          30000,
          "$360,000 × 3/36 months = $30,000 for October through December, Year 2. The other $330,000 is a contract liability at December 31, Year 2. That the fee is nonrefundable does not change when it is earned.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-BAR-00026: stock options with graded vesting -------------------- */

const OPTION_ACCOUNTS = [
  "Additional paid-in capital",
  "Additional paid-in capital, stock options",
  "Cash",
  "Common stock",
  "Compensation expense",
  "Deferred tax asset",
  "Gain on forfeiture of stock options",
  "Retained earnings",
  "Stock option liability",
  "Treasury stock",
];

const stockOptions: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00026",
  title: "Stock compensation: options with graded vesting, forfeitures and exercise",
  blueprint: "II-D",
  skill: "Application",
  reference: "/bar/technical-accounting-assets-and-revenue/stock-compensation",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "award-terms",
      "Stock Option Award Terms",
      p("**Cobalt Ridge Software Inc.**\n**Summary of the engineering retention grant, approved by the compensation committee**"),
      ol(
        "On January 1, Year 1, each of 25 engineers was granted 1,200 nonqualified options to buy Cobalt Ridge's $1 par common stock, 30,000 options in all. Each option is settled by issuing one share.",
        "The exercise price is $20 a share, the market price on the grant date. The options expire 10 years after the grant date.",
        "The options vest in three tranches of 400 options each, on December 31 of Year 1, Year 2 and Year 3, if the engineer is still employed by Cobalt Ridge on that date. There are no performance or market conditions.",
        "An engineer who leaves forfeits all unvested options. Vested options of an engineer who leaves expire if they are not exercised within 90 days after the engineer leaves.",
      ),
    ),
    exhibit(
      "valuation",
      "Valuation and Policy Memo",
      fields(
        ["To:", "Accounting files"],
        ["From:", "Assistant controller"],
        ["Date:", "January 15, Year 1"],
        ["Subject:", "Engineering retention grant: fair value and policies"],
      ),
      p(
        "The grant-date fair value of each option is $6.00, measured with the Black-Scholes-Merton model using a single expected term for the whole award. Inputs: expected volatility 38%, risk-free rate 4.1%, expected term 6 years, no dividends.",
      ),
      p(
        "Policies: (1) For awards with graded vesting and only service conditions, Cobalt Ridge recognizes compensation cost on a graded (accelerated) basis, treating each tranche as a separate award with its own service period. (2) Cobalt Ridge accounts for forfeitures when they occur. (3) The options are classified as equity.",
      ),
    ),
    exhibit(
      "activity",
      "Option Activity Log",
      p("**Cobalt Ridge Software Inc.**\n**Engineering retention grant: activity, Years 1 and 2**"),
      table(
        ["Date", "Event"],
        [
          ["Mar. 15, Year 1", "One engineer leaves; 1,200 unvested options forfeited"],
          ["Aug. 31, Year 1", "One engineer leaves; 1,200 unvested options forfeited"],
          ["Dec. 31, Year 1", "First tranche vests for the 23 engineers still employed: 9,200 options"],
          ["June 30, Year 2", "Three engineers leave; 2,400 unvested options forfeited. Each of the three holds 400 vested options"],
          ["Sep. 28, Year 2", "The 1,200 vested options of the three engineers who left on June 30 expire unexercised"],
          ["Nov. 12, Year 2", "Ten engineers exercise 4,000 vested options at $20 a share; the market price is $31"],
          ["Dec. 31, Year 2", "Second tranche vests for the 20 engineers still employed: 8,000 options"],
        ],
        { widths: [150, null] },
      ),
    ),
  ],
  body: [
    p(
      "Cobalt Ridge Software Inc. reports under U.S. GAAP, with a fiscal year that ends December 31. On January 1, Year 1, it granted stock options to its engineers to retain them. You are a senior accountant preparing the entries for the grant for Years 1 and 2.",
    ),
    p(
      "Using the information in the exhibits above, prepare the journal entries described below. Ignore income taxes.",
    ),
    ul(
      "To prepare an entry, select an account in the Account Name column and enter an amount in the Debit or the Credit column of the same line. Use only as many lines as the entry needs, with one line for each account and its net amount.",
      "Enter whole numbers.",
      "If no entry is required, check the No Entry Required box above the table.",
    ),
    p("**1.** Record compensation cost for the grant for Year 1 on December 31, Year 1."),
    journal(
      "year1-cost",
      OPTION_ACCOUNTS,
      [dr("Compensation expense", 101200), cr("Additional paid-in capital, stock options", 101200)],
      [
        "Each engineer's tranche is worth 400 × $6 = $2,400. Under graded attribution, Year 1 bears all of the first tranche, half of the second and a third of the third: $2,400 × (1 + 1/2 + 1/3) = $4,400 per engineer.",
        "Forfeitures are recognized when they occur, so any cost for the two engineers who left in Year 1 is reversed in Year 1, leaving cost for the 23 who remain: 23 × $4,400 = $101,200.",
        "The options are equity-classified, so the credit is to additional paid-in capital, not a liability.",
      ],
    ),
    p("**2.** Record the expiration of options on September 28, Year 2."),
    journal(
      "expiration",
      OPTION_ACCOUNTS,
      [dr("Additional paid-in capital, stock options", 7200), cr("Additional paid-in capital", 7200)],
      [
        "The 1,200 options that expired had vested, so the service was received and the cost is not reversed: there is no credit to compensation expense and no gain.",
        "The $6 recognized for each, 1,200 × $6 = $7,200, is moved from the stock option account to ordinary additional paid-in capital.",
      ],
    ),
    p("**3.** Record the exercise of options on November 12, Year 2."),
    journal(
      "exercise",
      OPTION_ACCOUNTS,
      [
        dr("Cash", 80000),
        dr("Additional paid-in capital, stock options", 24000),
        cr("Common stock", 4000),
        cr("Additional paid-in capital", 100000),
      ],
      [
        "Cash received is 4,000 × $20 = $80,000, and the stock option account is closed for the options exercised, 4,000 × $6 = $24,000.",
        "Common stock is credited at par, 4,000 × $1 = $4,000, and the rest, $80,000 + $24,000 - $4,000 = $100,000, goes to additional paid-in capital. The $31 market price on the exercise date is not used.",
      ],
    ),
    p("**4.** Record compensation cost for the grant for Year 2 on December 31, Year 2."),
    journal(
      "year2-cost",
      OPTION_ACCOUNTS,
      [dr("Compensation expense", 34000), cr("Additional paid-in capital, stock options", 34000)],
      [
        "For the 20 engineers still employed, Year 2 bears the second half of the second tranche and a third of the third: $1,200 + $800 = $2,000 each, or $40,000.",
        "The three engineers who left on June 30 forfeited their second and third tranches, so the $2,000 each recognized for those tranches in Year 1 is reversed in Year 2: 3 × $2,000 = $6,000. Their vested first tranches are not reversed.",
        "Net expense: $40,000 - $6,000 = $34,000.",
      ],
    ),
    p(
      "Then enter in column B the amount for each item in column A. Enter whole numbers.",
    ),
    grid("balances", [580, 230], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Balance of additional paid-in capital, stock options, at December 31, Year 2"),
        num(
          104000,
          "$101,200 - $7,200 - $24,000 + $34,000 = $104,000. As a check: 4,000 first-tranche options still outstanding × $6 = $24,000, plus the vested second tranche, 8,000 × $6 = $48,000, plus two-thirds of the third tranche for 20 engineers, 20 × $2,400 × 2/3 = $32,000.",
        ),
      ],
      [
        cell("Compensation cost not yet recognized at December 31, Year 2, assuming no further forfeitures"),
        num(
          16000,
          "Only the last third of the third tranche remains: 20 engineers × $2,400 × 1/3 = $16,000, to be recognized in Year 3.",
        ),
      ],
      [
        cell("Compensation expense for Year 1 had Cobalt Ridge elected straight-line attribution instead"),
        num(
          55200,
          "Straight-line spreads the cost of all three tranches for the 23 engineers over three years: 23 × $7,200 ÷ 3 = $55,200. Cumulative cost must at least equal the value of the tranches already vested, 23 × $2,400 = $55,200, which it does, so the floor changes nothing.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-BAR-00027: research and development costs --------------------- */

const RD_TREATMENTS = [
  "Research and development expense in full",
  "Capitalize; depreciation for the year is R&D expense",
  "Capitalize as a prepayment; R&D expense as the work is performed",
  "Capitalize as an intangible asset, not amortized until the project is complete",
  "Cost of contract services; not R&D",
  "Cost of production; not R&D",
  "Selling and marketing expense; not R&D",
];
const rdTreatment = picker(RD_TREATMENTS);

const researchDevelopment: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00027",
  title: "Research and development: identifying and measuring R&D expense",
  blueprint: "II-E",
  skill: "Application",
  reference: "/bar/technical-accounting-assets-and-revenue/research-and-development-costs",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "ledger",
      "Technical Division Cost Ledger",
      p("**Pellucid Coatings Inc.**\n**Technical division: costs charged in Year 2, before year-end classification**"),
      table(
        ["Ref.", "Description", "Amount"],
        [
          ["T-1", "Salaries and benefits of chemists developing the ThermaShield heat-resistant coating", "$640,000"],
          ["T-2", "Pilot plant built and operated to test ThermaShield production methods", "500,000"],
          ["T-3", "Spectrometry equipment bought January 2, Year 2", "400,000"],
          ["T-4", "Payment to Varden Analytical Laboratories, October 1, Year 2", "300,000"],
          ["T-5", "Rights to the unfinished CoroGuard formula, bought from Ostrava Materials Ltd. on June 1, Year 2", "350,000"],
          ["T-6", "Testing work performed for Halberd Marine Inc. under contract", "210,000"],
          ["T-7", "Routine quality control testing of coatings in commercial production", "70,000"],
          ["T-8", "Survey of industrial buyers on demand for ThermaShield", "55,000"],
          ["", "**Total**", "**$2,525,000**"],
        ],
        { widths: [60, null, 120], align: ["left", "left", "right"] },
      ),
    ),
    exhibit(
      "director-email",
      "Email from Director of Research",
      fields(
        ["From:", "Tomasz Lindqvist, Director of Research"],
        ["To:", "Financial reporting"],
        ["Sent:", "January 8, Year 3"],
        ["Subject:", "Background for the year-end R&D schedule"],
      ),
      ul(
        "**T-2.** The pilot plant is far too small for commercial production. It was built only to work out how ThermaShield could be produced, and it will be dismantled when the project ends. Nothing in it can be used elsewhere.",
        "**T-3.** The spectrometry equipment has a five-year useful life with no residual value. It was used only in research in Year 2, and we will use it on several projects after ThermaShield. We depreciate equipment on a straight-line basis.",
        "**T-5.** We bought only the CoroGuard formula and its lab notebooks. No employees, facilities or processes came with it, so it is not a business. The formula is still being developed, and it has no use other than in the CoroGuard project.",
        "**T-6.** Halberd pays us a fixed fee of $260,000 for this testing and owns all of the results. None of it relates to our own products.",
        "Patent counsel expects the ThermaShield patent application to cost about $45,000 in Year 3.",
      ),
    ),
    exhibit(
      "varden",
      "Varden Laboratories Agreement",
      p("**Testing Services Agreement between Pellucid Coatings Inc. and Varden Analytical Laboratories (excerpt)**"),
      ol(
        "Varden will perform accelerated weathering tests of ThermaShield samples over the 12 months beginning October 1, Year 2.",
        "Pellucid will pay the full fee of $300,000 on October 1, Year 2. The payment is not refundable for any reason.",
        "Varden will report the work performed each quarter.",
      ),
      p(
        "Varden's report for the quarter ended December 31, Year 2, shows tests performed with a value of $90,000. Pellucid expects Varden to complete the rest of the tests in Year 3.",
      ),
    ),
  ],
  body: [
    p(
      "Pellucid Coatings Inc. develops and makes industrial coatings and reports under U.S. GAAP, with a fiscal year that ends December 31. Its technical division charged all of the costs in the *Technical Division Cost Ledger* exhibit to one account during Year 2. You are preparing the year-end schedule that classifies them for the financial statements.",
    ),
    p(
      "Using the information in the exhibits above, select in column B how Pellucid should account for each cost in column A in its financial statements for Year 2. " + ANY_TIMES,
    ),
    grid("classification", [400, 410], [
      [head("Cost"), head("Treatment in Year 2")],
      [
        cell("T-1: Salaries and benefits of chemists, $640,000"),
        rdTreatment(
          "Research and development expense in full",
          "Salaries and benefits of employees engaged in research and development are R&D costs, expensed as incurred.",
        ),
      ],
      [
        cell("T-2: Pilot plant, $500,000"),
        rdTreatment(
          "Research and development expense in full",
          "Building and operating a pilot plant that is not of a scale economically feasible for commercial production is an R&D activity. With no alternative future use, its full cost is expensed now, even though the plant will stand until the project ends.",
        ),
      ],
      [
        cell("T-3: Spectrometry equipment, $400,000"),
        rdTreatment(
          "Capitalize; depreciation for the year is R&D expense",
          "The equipment will be used on other research projects, so it has an alternative future use. It is capitalized, and only its depreciation for the year, $400,000 ÷ 5 = $80,000, is R&D expense.",
        ),
      ],
      [
        cell("T-4: Payment to Varden Analytical Laboratories, $300,000"),
        rdTreatment(
          "Capitalize as a prepayment; R&D expense as the work is performed",
          "A nonrefundable advance payment for research services to be performed later is deferred and recognized as R&D expense as the services are performed (ASC 730-20). That the payment cannot be refunded does not make it an expense when paid.",
        ),
      ],
      [
        cell("T-5: Rights to the CoroGuard formula, $350,000"),
        rdTreatment(
          "Research and development expense in full",
          "In-process R&D bought in an asset acquisition, rather than in a business combination, is expensed at once when it has no alternative future use. Only in a business combination is it capitalized as an indefinite-lived intangible until the project is completed or abandoned.",
        ),
      ],
      [
        cell("T-6: Testing work for Halberd Marine Inc., $210,000"),
        rdTreatment(
          "Cost of contract services; not R&D",
          "Research performed for another party that owns the results is not Pellucid's own R&D. Its costs are matched against the $260,000 contract revenue as the cost of contract services.",
        ),
      ],
      [
        cell("T-7: Quality control testing in commercial production, $70,000"),
        rdTreatment(
          "Cost of production; not R&D",
          "Routine quality control testing during commercial production supports ongoing operations and is excluded from R&D. It is a cost of producing the coatings.",
        ),
      ],
      [
        cell("T-8: Survey of industrial buyers, $55,000"),
        rdTreatment(
          "Selling and marketing expense; not R&D",
          "Market research and market testing are excluded from R&D; they are selling and marketing activities.",
        ),
      ],
    ]),
    p("Then enter in column B the amount for each item in column A. Enter whole numbers."),
    grid("amounts", [580, 230], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Research and development expense for Year 2"),
        num(
          1660000,
          "$640,000 salaries + $500,000 pilot plant + $80,000 depreciation + $90,000 of Varden's tests performed + $350,000 CoroGuard formula = $1,660,000. The Halberd contract costs, quality control and the buyer survey are not R&D, and the $45,000 patent application is a Year 3 cost.",
        ),
      ],
      [
        cell("Prepaid research and development at December 31, Year 2"),
        num(
          210000,
          "$300,000 paid - $90,000 of tests performed by December 31 = $210,000, to be expensed in Year 3 as Varden performs the rest of the tests.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-BAR-00028: business combinations -------------------------------- */

const COMBINATION_ACCOUNTS = [
  "Acquisition-related expense",
  "Additional paid-in capital",
  "Cash",
  "Common stock",
  "Excess of acquired net assets over cost",
  "Gain on bargain purchase",
  "Goodwill",
  "Identifiable assets acquired",
  "Liabilities assumed",
  "Other comprehensive income",
  "Retained earnings",
];

const ASSET_ACQUISITION = [
  "Record the assets at fair value; recognize a $400,000 gain in earnings",
  "Record the assets at fair value; report the $400,000 as a deferred credit",
  "Allocate the cost to the assets by relative fair values; recognize no gain",
  "Record the assets at fair value; credit the $400,000 to additional paid-in capital",
];

const businessCombination: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00028",
  title: "Business combinations: goodwill and a bargain purchase",
  blueprint: "II-F",
  skill: "Application",
  reference: "/bar/technical-accounting-combinations-and-reporting/business-combinations",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "agreement",
      "Pinecrest Acquisition Summary",
      p("**Harborline Foods Corp.**\n**Acquisition of Pinecrest Bakeries, Inc.: summary of terms**"),
      ul(
        "Harborline acquired 100% of the outstanding shares of Pinecrest Bakeries, Inc. on July 1, Year 2, the closing date, when it obtained control.",
        "Consideration: $6,000,000 in cash paid at closing, and 200,000 shares of Harborline's $1 par common stock issued to Pinecrest's former owners at closing.",
        "Harborline's common stock closed at $23 a share on May 15, Year 2, when the agreement was signed, and at $25 a share on July 1, Year 2.",
        "There is no contingent consideration, and none of Pinecrest's former owners will work for Harborline.",
      ),
    ),
    exhibit(
      "valuation",
      "Pinecrest Valuation Report",
      p("**Pinecrest Bakeries, Inc.**\n**Assets acquired and liabilities assumed, July 1, Year 2**"),
      table(
        ["Item", "Carrying amount in Pinecrest's books", "Fair value"],
        [
          ["Current assets (cash, receivables, inventory)", "$3,200,000", "$3,150,000"],
          ["Property, plant, and equipment, net", "5,200,000", "6,300,000"],
          ["Customer relationships", "Not recorded", "1,400,000"],
          ["Pinecrest trade name", "Not recorded", "900,000"],
          ["Assembled workforce", "Not recorded", "600,000"],
          ["Current liabilities", "(900,000)", "(900,000)"],
          ["Long-term debt", "(2,400,000)", "(2,300,000)"],
          ["Lawsuit by a former distributor", "Not recorded", "(250,000)"],
        ],
        { widths: [null, 200, 140], align: ["left", "right", "right"] },
      ),
      p(
        "Pinecrest had not accrued the lawsuit because it judged a loss reasonably possible but not probable. The appraiser measured the lawsuit's fair value from the probabilities of the possible outcomes. The customer relationships arise from supply contracts, and the trade name is registered.",
      ),
    ),
    exhibit(
      "costs",
      "Acquisition Costs Paid",
      p("**Harborline Foods Corp.**\n**Costs paid in cash on July 1, Year 2, for the Pinecrest acquisition**"),
      table(
        ["Payee", "Service", "Amount"],
        [
          ["Merrow & Pratt LLP", "Legal work on the acquisition agreement", "$230,000"],
          ["Calder Advisory Group", "Due diligence and valuation", "150,000"],
          ["Various", "Registering and issuing the 200,000 shares", "90,000"],
          ["", "**Total**", "**$470,000**"],
        ],
        { widths: [190, null, 120], align: ["left", "left", "right"] },
      ),
    ),
    exhibit(
      "sable-creek",
      "Sable Creek Acquisition Summary",
      p("**Harborline Foods Corp.**\n**Acquisition of Sable Creek Dairy LLC, October 1, Year 2**"),
      ul(
        "Harborline bought 100% of the ownership interests in Sable Creek Dairy LLC, a business, from the estate of its founder for $3,200,000 in cash. The estate had to sell within 60 days to settle the founder's affairs, and Harborline was the only bidder.",
        "An independent appraiser measured the fair value of Sable Creek's identifiable assets at $4,600,000 and of the liabilities Harborline assumed at $1,000,000.",
        "Harborline's staff then confirmed that every asset acquired and liability assumed had been identified, and reviewed the appraiser's measurement procedures. No changes were needed.",
      ),
    ),
  ],
  body: [
    p(
      "Harborline Foods Corp., a packaged foods company that reports under U.S. GAAP, made two acquisitions in Year 2. You are a senior accountant preparing the acquisition-date accounting. Ignore income taxes.",
    ),
    p(
      "Using the information in the exhibits above, enter in column B the amount Harborline should recognize for each item in column A in accounting for the acquisition of Pinecrest Bakeries, Inc. Enter whole numbers. If the amount is zero, enter a zero.",
    ),
    grid("pinecrest", [580, 230], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Consideration transferred"),
        num(
          11000000,
          "Cash of $6,000,000 plus the shares at their fair value on the acquisition date, 200,000 × $25 = $5,000,000: $11,000,000. The $23 price on the signing date is not used, and the $470,000 of acquisition costs is never part of the consideration.",
        ),
      ],
      [
        cell("Identifiable intangible assets recognized, in total"),
        num(
          2300000,
          "Customer relationships, $1,400,000, arise from contracts, and the trade name, $900,000, from legal rights, so both are recognized apart from goodwill: $2,300,000. An assembled workforce meets neither the contractual-legal nor the separability criterion, so its $600,000 stays in goodwill.",
        ),
      ],
      [
        cell("Liability for the lawsuit by the former distributor"),
        num(
          250000,
          "A contingency whose acquisition-date fair value can be determined is recognized at that fair value, $250,000, even though Pinecrest had not accrued it because a loss was only reasonably possible.",
        ),
      ],
      [
        cell("Fair value of the identifiable net assets acquired"),
        num(
          8300000,
          "Assets: $3,150,000 + $6,300,000 + $1,400,000 + $900,000 = $11,750,000. Liabilities: $900,000 + $2,300,000 + $250,000 = $3,450,000. Net: $11,750,000 - $3,450,000 = $8,300,000, using fair values, not Pinecrest's carrying amounts.",
        ),
      ],
      [
        cell("Goodwill"),
        num(
          2700000,
          "$11,000,000 consideration - $8,300,000 identifiable net assets = $2,700,000. Recognizing the workforce separately would understate goodwill at $2,100,000, and adding the $380,000 of legal and advisory costs to the price would overstate it at $3,080,000.",
        ),
      ],
    ]),
    p("Prepare the journal entries described below."),
    ul(
      "To prepare an entry, select an account in the Account Name column and enter an amount in the Debit or the Credit column of the same line. Use only as many lines as the entry needs, with one line for each account.",
      "Enter whole numbers.",
      "If no entry is required, check the No Entry Required box above the table.",
    ),
    p(
      "**1.** Record the payment of the costs shown in the *Acquisition Costs Paid* exhibit on July 1, Year 2. Harborline's entry for the acquisition itself has already been made.",
    ),
    journal(
      "pinecrest-costs",
      COMBINATION_ACCOUNTS,
      [
        dr("Acquisition-related expense", 380000),
        dr("Additional paid-in capital", 90000),
        cr("Cash", 470000),
      ],
      [
        "The acquirer's legal, advisory, due diligence and valuation fees are expensed as incurred: $230,000 + $150,000 = $380,000. They are not part of the price paid for the business and do not increase goodwill.",
        "Costs of registering and issuing the shares, $90,000, reduce additional paid-in capital, the proceeds of the share issue.",
      ],
    ),
    p(
      "**2.** Record Harborline's acquisition of Sable Creek Dairy LLC on October 1, Year 2. Use the accounts Identifiable assets acquired and Liabilities assumed for Sable Creek's assets and liabilities.",
    ),
    journal(
      "sable-creek-entry",
      COMBINATION_ACCOUNTS,
      [
        dr("Identifiable assets acquired", 4600000),
        cr("Liabilities assumed", 1000000),
        cr("Cash", 3200000),
        cr("Gain on bargain purchase", 400000),
      ],
      [
        "The identifiable net assets, $4,600,000 - $1,000,000 = $3,600,000, exceed the $3,200,000 paid by $400,000. A forced sale by an estate with one bidder is a typical cause.",
        "Before recognizing a gain, the acquirer must confirm that it has identified every asset and liability and review how they were measured. Harborline did, so the $400,000 is a gain in earnings on the acquisition date, not negative goodwill, a deferred credit or a reduction of the assets.",
      ],
    ),
    p(
      "Suppose instead that Sable Creek had not been a business, so that the purchase was an asset acquisition. Select in column B how Harborline would then account for the assets acquired.",
    ),
    grid("asset-acquisition", [300, 510], [
      [head("Transaction"), head("Accounting")],
      [
        cell("Sable Creek purchase, as an asset acquisition"),
        pick(
          ASSET_ACQUISITION,
          "Allocate the cost to the assets by relative fair values; recognize no gain",
          "An asset acquisition is measured at cost, including any transaction costs, and that cost is spread over the assets acquired in proportion to their fair values. No goodwill and no gain arise, so the $400,000 excess lowers the amounts assigned to the assets. A bargain purchase gain belongs only to a business combination, and a deferred credit or a credit to additional paid-in capital is never used.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-BAR-00029: consolidation with a noncontrolling interest --------- */

const NCI_DIVIDENDS = [
  "Financing activities outflow",
  "Operating activities outflow",
  "Investing activities outflow",
  "Eliminated in consolidation and not reported",
];

const consolidation: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00029",
  title: "Consolidated statements: intercompany eliminations and the noncontrolling interest",
  blueprint: "II-G",
  skill: "Application",
  reference: "/bar/technical-accounting-combinations-and-reporting/consolidated-financial-statements",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "separate-statements",
      "Separate Financial Statements",
      p("**Mercer Valley Holdings Inc. and Tolland Components Inc.**\n**Separate income statements, year ended December 31, Year 3**"),
      table(
        ["", "Mercer Valley", "Tolland"],
        [
          ["Sales", "$9,000,000", "$4,000,000"],
          ["Cost of goods sold", "(5,400,000)", "(2,600,000)"],
          ["Operating expenses", "(2,100,000)", "(700,000)"],
          ["Dividend income from Tolland", "160,000", "-"],
          ["Interest income (expense) on intercompany loan", "30,000", "(30,000)"],
          ["**Net income**", "**$1,690,000**", "**$670,000**"],
          ["Inventory, December 31, Year 3", "$1,300,000", "$700,000"],
        ],
        { widths: [null, 160, 160], align: ["left", "right", "right"] },
      ),
      p(
        "Mercer Valley carries its investment in Tolland at cost in its own books, and Tolland did not elect pushdown accounting.",
      ),
    ),
    exhibit(
      "intercompany",
      "Intercompany Schedule",
      p("**Mercer Valley Holdings Inc.**\n**Consolidation information, Year 3**"),
      ol(
        "Mercer Valley acquired 80% of Tolland's common stock on January 1, Year 1. On that date, the fair value of the noncontrolling interest was $1,500,000, and Tolland's equipment was worth $400,000 more than its carrying amount, with a remaining useful life of 8 years and no residual value. Goodwill from the acquisition has not been impaired.",
        "The noncontrolling interest was carried at $1,640,000 in the consolidated balance sheet at January 1, Year 3.",
        "Tolland sells parts to Mercer Valley at a gross margin of 30% of the selling price. Its sales to Mercer Valley were $800,000 in Year 3. Mercer Valley's inventory included parts bought from Tolland of $150,000 at January 1, Year 3, and $200,000 at December 31, Year 3, at Tolland's selling prices.",
        "Since January, Year 3, Mercer Valley has sold finished assemblies to Tolland at a gross margin of 20% of the selling price. Its sales to Tolland were $500,000 in Year 3, and Tolland's inventory at December 31, Year 3, included $100,000 of them at Mercer Valley's selling prices.",
        "On January 1, Year 3, Mercer Valley lent Tolland $500,000 at 6%. Tolland paid the year's interest on December 31, Year 3.",
        "Tolland declared and paid dividends of $200,000 in Year 3.",
      ),
      p("Mercer Valley's common stock traded at $42 a share at December 31, Year 3."),
    ),
  ],
  body: [
    p(
      "Mercer Valley Holdings Inc. owns 80% of Tolland Components Inc. and prepares consolidated financial statements under U.S. GAAP for the year ended December 31, Year 3. You are a senior accountant preparing the consolidation.",
    ),
    p(
      "Using the information in the exhibits above, enter in column B the amount that Mercer Valley should report for each item in column A in its consolidated financial statements for Year 3. Enter whole numbers.",
    ),
    grid("consolidated", [580, 230], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Sales"),
        num(
          11700000,
          "$9,000,000 + $4,000,000 - $800,000 upstream - $500,000 downstream = $11,700,000. All intercompany sales are eliminated in full, in both directions, whatever the ownership percentage.",
        ),
      ],
      [
        cell("Cost of goods sold"),
        num(
          6735000,
          "$5,400,000 + $2,600,000 - $1,300,000 of intercompany sales = $6,700,000. Add the profit in ending inventory, $200,000 × 30% = $60,000 upstream and $100,000 × 20% = $20,000 downstream, and subtract the profit in beginning inventory realized this year, $150,000 × 30% = $45,000: $6,700,000 + $60,000 + $20,000 - $45,000 = $6,735,000.",
        ),
      ],
      [
        cell("Inventory at December 31, Year 3"),
        num(
          1920000,
          "$1,300,000 + $700,000 - $60,000 - $20,000 of unrealized intercompany profit = $1,920,000, the cost of the goods to the group.",
        ),
      ],
      [
        cell("Consolidated net income"),
        num(
          2115000,
          "Sales $11,700,000 - cost of goods sold $6,735,000 - operating expenses ($2,100,000 + $700,000 + $50,000 of depreciation on the equipment step-up, $400,000 ÷ 8) = $2,115,000. The dividend income and the intercompany interest are eliminated.",
        ),
      ],
      [
        cell("Net income attributable to the noncontrolling interest"),
        num(
          121000,
          "Tolland's income is adjusted for the step-up depreciation and for its own upstream profits: $670,000 - $50,000 - $60,000 + $45,000 = $605,000. 20% × $605,000 = $121,000. The downstream profit was Mercer Valley's, so it does not affect the noncontrolling interest.",
        ),
      ],
      [
        cell("Net income attributable to Mercer Valley"),
        num(
          1994000,
          "$2,115,000 - $121,000 = $1,994,000. As a check: Mercer Valley's own income without the dividend, $1,530,000, + 80% × $605,000 - $20,000 downstream profit = $1,994,000.",
        ),
      ],
      [
        cell("Noncontrolling interest at December 31, Year 3"),
        num(
          1721000,
          "$1,640,000 + $121,000 share of income - $40,000 of dividends paid to the noncontrolling shareholders (20% × $200,000) = $1,721,000.",
        ),
      ],
    ]),
    p(
      "Select in column B how the item in column A should be reported in Mercer Valley's consolidated statement of cash flows for Year 3.",
    ),
    grid("cash-flows", [400, 410], [
      [head("Item"), head("Presentation")],
      [
        cell("Dividends of $40,000 paid by Tolland to its noncontrolling shareholders"),
        pick(
          NCI_DIVIDENDS,
          "Financing activities outflow",
          "The noncontrolling interest is part of consolidated equity, so dividends paid to the noncontrolling shareholders leave the group as a distribution to owners: a financing outflow. Only the $160,000 paid to Mercer Valley is eliminated.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-BAR-00030: fair value hedge of a fixed-rate note ---------------- */

const HEDGE_ACCOUNTS = [
  "Allowance for credit losses",
  "Cash",
  "Credit loss expense",
  "Gain on hedged note receivable",
  "Gain on interest rate swap",
  "Interest expense",
  "Interest income",
  "Interest rate swap",
  "Loss on hedged note receivable",
  "Loss on interest rate swap",
  "Note receivable",
  "Other comprehensive income",
];

const fairValueHedge: TbsQuestion = {
  kind: "tbs",
  id: "TBS-BAR-00030",
  title: "Derivatives: fair value hedge of a fixed-rate note receivable with an interest rate swap",
  blueprint: "II-H",
  skill: "Application",
  reference: "/bar/technical-accounting-combinations-and-reporting/derivatives-and-hedge-accounting",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "terms",
      "Note and Swap Terms",
      p("**Crestmoor Industrial Corp.**\n**Note receivable and interest rate swap: key terms**"),
      table(
        ["Term", "Note receivable from Saltmarsh Equipment Dealers Inc.", "Interest rate swap with Ashcombe Bank"],
        [
          ["Date", "January 1, Year 1", "January 1, Year 1"],
          ["Principal or notional amount", "$4,000,000", "$4,000,000"],
          ["Interest", "5% fixed, received each December 31", "Crestmoor pays 5% fixed and receives SOFR; net settled each December 31"],
          ["Rate resets", "None", "SOFR is set each January 1 for that year; 5.0% for Year 1"],
          ["Maturity", "December 31, Year 3; principal due at maturity; no prepayment", "December 31, Year 3"],
          ["Fair value on January 1, Year 1", "$4,000,000", "$0"],
        ],
        { widths: [170, null, null], align: ["left", "left", "left"] },
      ),
      p("Crestmoor holds the note to collect its contractual cash flows and carries it at amortized cost."),
    ),
    exhibit(
      "designation",
      "Hedge Designation Memo",
      fields(
        ["To:", "Accounting files"],
        ["From:", "Treasury"],
        ["Date:", "January 1, Year 1"],
        ["Subject:", "Designation of the Ashcombe Bank swap"],
      ),
      p(
        "Today Crestmoor designates the Ashcombe Bank swap as a fair value hedge of changes in the fair value of the Saltmarsh note attributable to changes in the benchmark interest rate (SOFR). The objective is to protect the note's value from a rise in interest rates. The swap's terms match the note's, and the hedge meets the conditions of the shortcut method, so it is assumed to be perfectly effective.",
      ),
      p(
        "Accounting policy: Crestmoor records each net settlement of the swap as an adjustment of interest income when it is received or paid, and then adjusts the swap to its fair value. Gains and losses on the swap and on the hedged note are recorded in their own gain and loss accounts and presented within interest income in the income statement. Adjustments to the note's carrying amount for the hedged risk are not amortized while the hedge is in place.",
      ),
    ),
    exhibit(
      "valuations",
      "Valuation Report",
      p("**Ashcombe Bank, derivatives valuation group**\n**Crestmoor Industrial Corp.: swap valuations after each year's settlement and rate reset**"),
      table(
        ["Date", "SOFR set for the next year", "Fair value of swap to Crestmoor"],
        [
          ["December 31, Year 1", "6.0%", "$73,336 asset"],
          ["December 31, Year 2", "4.5%", "$19,139 liability"],
        ],
        { widths: [190, 200, null], align: ["left", "right", "right"] },
      ),
      p(
        "Crestmoor's own valuation shows that the fair value of the Saltmarsh note fell by a total of $118,000 during Year 1, of which $44,664 resulted from a widening of Saltmarsh's credit spread. Crestmoor's allowance for credit losses on the note did not change in Year 1 or Year 2.",
      ),
    ),
  ],
  body: [
    p(
      "Crestmoor Industrial Corp., a public business entity that makes heavy equipment, reports under U.S. GAAP with a fiscal year that ends December 31. On January 1, Year 1, it lent $4,000,000 at a fixed rate to Saltmarsh Equipment Dealers Inc., one of its dealers, and entered into an interest rate swap to hedge the note. You are a senior accountant preparing the hedge entries.",
    ),
    p(
      "Using the information in the exhibits above, prepare the journal entries described below. Interest received on the note has been recorded correctly each year and is not part of these entries.",
    ),
    ul(
      "To prepare an entry, select an account in the Account Name column and enter an amount in the Debit or the Credit column of the same line. Use only as many lines as the entry needs.",
      "Enter whole numbers.",
      "If no entry is required, check the No Entry Required box above the table.",
    ),
    p("**1.** Record any entry required for the swap when Crestmoor enters into it and designates it on January 1, Year 1."),
    journal(
      "inception",
      HEDGE_ACCOUNTS,
      "none",
      [
        "Both legs of the swap are at 5% when it is entered into, so its fair value is zero, and nothing is exchanged. No entry is needed, although the designation must be documented on that date.",
      ],
    ),
    p("**2.** Adjust the swap to its fair value on December 31, Year 1."),
    journal(
      "swap-year1",
      HEDGE_ACCOUNTS,
      [dr("Interest rate swap", 73336), cr("Gain on interest rate swap", 73336)],
      [
        "SOFR rose to 6%, so Crestmoor will receive 1% more than it pays in each of the two remaining years, and the swap has become an asset worth $73,336.",
        "In a fair value hedge, the change in the swap's fair value, from $0 to $73,336, goes to earnings. Putting it in other comprehensive income would be cash flow hedge accounting.",
      ],
    ),
    p("**3.** Record the effect of the hedged risk on the note on December 31, Year 1."),
    journal(
      "note-year1",
      HEDGE_ACCOUNTS,
      [dr("Loss on hedged note receivable", 73336), cr("Note receivable", 73336)],
      [
        "The note's carrying amount is adjusted, through earnings, for the change in its fair value attributable to the hedged risk, the benchmark rate. Under the shortcut method that change is assumed to equal the swap's, $73,336, so the gain and the loss offset.",
        "The $44,664 of the total decline caused by Saltmarsh's credit spread is not part of the hedged risk. The note is carried at amortized cost, so that part is not recognized, and the allowance for credit losses did not change.",
      ],
    ),
    p("**4.** Record the net settlement of the swap on December 31, Year 2."),
    journal(
      "settlement-year2",
      HEDGE_ACCOUNTS,
      [dr("Cash", 40000), cr("Interest income", 40000)],
      [
        "For Year 2, Crestmoor receives SOFR of 6% and pays 5% on $4,000,000: ($4,000,000 × 6%) - ($4,000,000 × 5%) = $40,000 received.",
        "Crestmoor's policy records the net settlement as an adjustment of interest income, raising the note's yield to the 6% variable rate the hedge was meant to produce.",
      ],
    ),
    p("**5.** Adjust the swap to its fair value on December 31, Year 2, after the settlement."),
    journal(
      "swap-year2",
      HEDGE_ACCOUNTS,
      [dr("Loss on interest rate swap", 92475), cr("Interest rate swap", 92475)],
      [
        "SOFR fell to 4.5%, so Crestmoor will pay 0.5% more than it receives in Year 3, and the swap is now a liability of $19,139.",
        "The swap goes from a $73,336 asset to a $19,139 liability, a decrease of $73,336 + $19,139 = $92,475, recognized as a loss in earnings.",
      ],
    ),
    p("**6.** Record the effect of the hedged risk on the note on December 31, Year 2."),
    journal(
      "note-year2",
      HEDGE_ACCOUNTS,
      [dr("Note receivable", 92475), cr("Gain on hedged note receivable", 92475)],
      [
        "The fall in the benchmark rate raised the note's fair value. Under the shortcut method, the change attributable to the hedged risk equals the swap's change, $92,475, which is added to the note's carrying amount and recognized as a gain that offsets the swap's loss.",
      ],
    ),
    p("Then enter in column B the amount for each item in column A. Enter whole numbers."),
    grid("hedge-amounts", [580, 230], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Carrying amount of the note receivable at December 31, Year 1"),
        num(
          3926664,
          "$4,000,000 - $73,336 hedge adjustment = $3,926,664. The credit-related part of the decline is not recognized, so the carrying amount is not $4,000,000 - $118,000.",
        ),
      ],
      [
        cell("Interest income Crestmoor reports for Year 2 from the note and the swap, including the hedge gains and losses"),
        num(
          240000,
          "Interest received on the note, $4,000,000 × 5% = $200,000, + net settlement $40,000 + gain on the note $92,475 - loss on the swap $92,475 = $240,000, or 6% of $4,000,000: the hedge has turned the fixed-rate note into a SOFR-based asset.",
        ),
      ],
    ]),
  ],
};

export const simulations: TbsQuestion[] = [
  acquisitionDivestiture,
  covenantFinancing,
  goodwillImpairment,
  internalSoftware,
  revenueAnalytics,
  stockOptions,
  researchDevelopment,
  businessCombination,
  consolidation,
  fairValueHedge,
];
