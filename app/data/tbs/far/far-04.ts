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
  p,
  picker,
  review,
  rfields,
  rp,
  segment,
  table,
  ul,
} from "../build";

/* ---- TBS-FAR-00031: equity securities ------------------------------------ */

const equitySecurities: TbsQuestion = {
  kind: "tbs",
  id: "TBS-FAR-00031",
  title: "Equity securities: fair value through net income and the measurement alternative",
  blueprint: "II-E-1",
  skill: "Application",
  reference: "/far/assets/investments",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "portfolio",
      "Equity Investment Schedule",
      p("**Harrowgate Instruments Inc.**\n**Equity securities held, December 31, Year 1**"),
      table(
        ["Investee", "Security", "Shares held", "Carrying amount ($)", "Measurement"],
        [
          [
            "Corvane Lighting Corp.",
            "Common stock, listed on a national exchange (2% of shares)",
            "8,000",
            "336,000",
            "Fair value through net income, $42.00 per share",
          ],
          [
            "Pellbrook Foods Inc.",
            "Common stock, listed on a national exchange (less than 1% of shares)",
            "5,000",
            "300,000",
            "Fair value through net income, $60.00 per share",
          ],
          [
            "Tarnwell Robotics Inc.",
            "Common stock, privately held (4% of shares)",
            "20,000",
            "250,000",
            "Measurement alternative: cost, no observable price changes to date",
          ],
          [
            "Quillfeather Analytics Inc.",
            "Common stock, privately held (6% of shares)",
            "15,000",
            "180,000",
            "Measurement alternative: cost, no observable price changes to date",
          ],
          ["**Total**", "", "", "**1,066,000**", ""],
        ],
        { widths: [150, null, 80, 110, 190], align: ["left", "left", "right", "right", "left"] },
      ),
      p(
        "Harrowgate bought the Corvane shares in an earlier year for $310,000 and the Pellbrook shares for $52.00 per share. Harrowgate has no significant influence over any of these companies and has not elected the fair value option for any of them.",
      ),
    ),
    exhibit(
      "activity",
      "Year 2 Investment Activity",
      p("**Harrowgate Instruments Inc.**\n**Custodian's report of activity, January 1 through December 31, Year 2**"),
      table(
        ["Date", "Investee", "Activity", "Cash ($)"],
        [
          ["Jun. 15", "Pellbrook Foods Inc.", "Sold 2,000 shares at $55.00 per share", "110,000"],
          ["Aug. 20", "Pellbrook Foods Inc.", "Cash dividend, $0.80 per share on 3,000 shares", "2,400"],
          ["Sep. 30", "Corvane Lighting Corp.", "Cash dividend, $1.50 per share on 8,000 shares", "12,000"],
          ["Nov. 18", "Tarnwell Robotics Inc.", "Cash dividend, $0.50 per share on 20,000 shares", "10,000"],
        ],
        { widths: [80, 190, null, 100], align: ["left", "left", "left", "right"] },
      ),
      p("No commissions or other transaction costs were charged. Harrowgate bought no equity securities in Year 2."),
      table(
        ["Closing price on the exchange", "Dec. 31, Year 2", "Feb. 15, Year 3"],
        [
          ["Corvane Lighting Corp.", "$47.00", "$44.00"],
          ["Pellbrook Foods Inc.", "$58.00", "$61.00"],
        ],
        { widths: [null, 140, 140], align: ["left", "right", "right"] },
      ),
    ),
    exhibit(
      "email",
      "Email from Treasurer",
      fields(
        ["From:", "Dana Whitlock, Treasurer"],
        ["To:", "Accounting staff"],
        ["Sent:", "January 12, Year 3"],
        ["Subject:", "Private company holdings at year-end"],
      ),
      p("Two updates on our private company holdings for the year-end close."),
      p(
        "**Tarnwell Robotics.** In September, Year 2, Tarnwell sold 100,000 newly issued shares of its common stock, the same class we hold, to a venture capital fund for $15.00 per share. The round was offered to several investors and negotiated at arm's length. Our own discounted cash flow model values our Tarnwell shares at $17.00 per share, but none of the model's inputs is observable in a market.",
      ),
      p(
        "**Quillfeather Analytics.** Quillfeather lost its largest customer in October and has told its investors that it is in breach of its bank covenants. Our qualitative assessment at December 31, Year 2, indicates that the investment is impaired. An outside valuation firm estimates the fair value of our 15,000 shares at $110,000 at that date. Quillfeather has never paid a dividend.",
      ),
      p("Dana"),
    ),
  ],
  body: [
    p(
      "Harrowgate Instruments Inc., a nonissuer that makes laboratory instruments, invests surplus cash in the common stock of other companies. Its fiscal year ends December 31. You are a staff accountant preparing the Year 2 year-end entries for its equity securities.",
    ),
    p("Using the information in the exhibits, complete the table below for each investment. Enter whole numbers."),
    ul(
      "In column B, enter the carrying amount of the investment in Harrowgate's December 31, Year 2, balance sheet.",
      "In column C, enter the total effect of the investment on Harrowgate's Year 2 income before income taxes, other than dividend income: unrealized and realized gains and losses, and impairment losses. Enter a decrease in income as a negative number, using a leading minus sign. If there is no such effect, enter a zero.",
    ),
    grid("investments", [300, 255, 255], [
      [head("Investment"), head("Carrying amount, December 31, Year 2 ($)"), head("Effect on Year 2 income, excluding dividends ($)")],
      [
        cell("Corvane Lighting Corp."),
        num(
          376000,
          "Equity securities with a readily determinable fair value are measured at fair value through net income: 8,000 shares × $47.00 = $376,000. The $310,000 original cost no longer matters, because the shares were remeasured to fair value at each earlier balance sheet date.",
        ),
        num(
          40000,
          "The change in fair value since the last remeasurement goes to net income: 8,000 × ($47.00 - $42.00) = $40,000. Measuring from the $310,000 original cost ($66,000) would count again gains already reported in earlier years. The February, Year 3, price does not affect Year 2.",
        ),
      ],
      [
        cell("Pellbrook Foods Inc."),
        num(
          174000,
          "Harrowgate still holds 5,000 - 2,000 = 3,000 shares, measured at the December 31, Year 2, price: 3,000 × $58.00 = $174,000.",
        ),
        num(
          -16000,
          "The shares sold were carried at $60.00, so the sale produced a loss of 2,000 × ($60.00 - $55.00) = $10,000. The shares still held lost 3,000 × ($60.00 - $58.00) = $6,000 of fair value. Together, income decreases by $16,000. The $52.00 original cost is not used, because fair value changes through December 31, Year 1, were already in net income.",
        ),
      ],
      [
        cell("Tarnwell Robotics Inc."),
        num(
          300000,
          "Under the measurement alternative, a security without a readily determinable fair value is carried at cost, adjusted for observable price changes in orderly transactions for the identical or a similar security of the same issuer, less impairment. The September sale of the same class at $15.00 is such a transaction: 20,000 × $15.00 = $300,000. Harrowgate's own model ($17.00) is not an observable price.",
        ),
        num(
          50000,
          "Remeasuring to the observable price raises the carrying amount from $250,000 to $300,000, and the $50,000 increase is recognized in net income. The $10,000 dividend is dividend income, not an adjustment of the carrying amount.",
        ),
      ],
      [
        cell("Quillfeather Analytics Inc."),
        num(
          110000,
          "When the qualitative assessment indicates impairment, a security measured under the measurement alternative is written down to its fair value: $110,000.",
        ),
        num(
          -70000,
          "The impairment loss, recognized in net income, is the excess of the carrying amount over fair value: $180,000 - $110,000 = $70,000, a decrease in income.",
        ),
      ],
    ]),
    p("Enter the dividend income that Harrowgate should report for Year 2. Enter a whole number."),
    grid("dividends", [555, 255], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Dividend income, Year 2"),
        num(
          24400,
          "Dividends on equity securities are dividend income, whether the security is measured at fair value or under the measurement alternative: $12,000 from Corvane (8,000 × $1.50) + $2,400 from Pellbrook (3,000 × $0.80) + $10,000 from Tarnwell (20,000 × $0.50) = $24,400.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-FAR-00032: equity method ---------------------------------------- */

const equityMethod: TbsQuestion = {
  kind: "tbs",
  id: "TBS-FAR-00032",
  title: "Equity method investment: correcting the investment schedule",
  blueprint: "II-E-3",
  skill: "Application",
  reference: "/far/assets/investments",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "acquisition",
      "Acquisition Memo",
      fields(
        ["To:", "File"],
        ["From:", "Corporate development"],
        ["Date:", "January 15, Year 1"],
        ["Subject:", "Purchase of Wexcombe Logistics Inc. shares"],
      ),
      p(
        "On January 1, Year 1, Ostrander paid $2,400,000 in cash for 30% of the outstanding common stock of Wexcombe Logistics Inc. and appointed two of Wexcombe's seven directors. Ostrander has significant influence over Wexcombe but not control, and it has not elected the fair value option for the investment. Wexcombe has no preferred stock.",
      ),
      p(
        "At January 1, Year 1, Wexcombe's net assets had a carrying amount of $6,000,000. Their fair values equaled their carrying amounts except for the following:",
      ),
      table(
        ["Asset", "Carrying amount ($)", "Fair value ($)", "Remaining useful life"],
        [
          ["Warehouse buildings", "3,200,000", "4,000,000", "20 years"],
          ["Inventory", "1,100,000", "1,250,000", "All sold during Year 1"],
          ["Land", "900,000", "1,200,000", "Not depreciated"],
        ],
        { widths: [null, 150, 130, 190], align: ["left", "right", "right", "left"] },
      ),
      p(
        "Any excess of cost over Ostrander's share of the fair value of Wexcombe's identifiable net assets is goodwill. Wexcombe depreciates its buildings straight-line with no salvage value.",
      ),
    ),
    exhibit(
      "investee",
      "Wexcombe Financial Data",
      p("**Wexcombe Logistics Inc.**\n**Selected financial data**"),
      table(
        ["Item", "Year 1 ($)", "Year 2 ($)"],
        [
          ["Net income", "900,000", "1,100,000"],
          ["Other comprehensive income: unrealized gains on available-for-sale debt securities", "0", "50,000"],
          ["Cash dividends on common stock, declared and paid in the same quarter", "300,000", "400,000"],
          ["Fair value of Ostrander's 30% interest at December 31 (independent valuation)", "2,700,000", "2,950,000"],
        ],
        { widths: [null, 130, 130], align: ["left", "right", "right"] },
      ),
      p(
        "During Year 2, Wexcombe sold Ostrander packaging materials for $200,000 that had cost Wexcombe $140,000. At December 31, Year 2, 40% of these materials, measured at the price Ostrander paid, remained in Ostrander's inventory. The two companies had no transactions with each other in Year 1.",
      ),
    ),
    exhibit(
      "draft",
      "Draft Investment Schedule",
      p("**Ostrander Freight Corp.**\n**Investment in Wexcombe Logistics Inc.: draft prepared by staff accountant**"),
      table(
        ["", "Year 1 ($)", "Year 2 ($)"],
        [
          ["Balance, January 1", "2,400,000", "2,635,500"],
          ["Share of Wexcombe net income (30%)", "270,000", "330,000"],
          ["Amortization of excess: buildings ($240,000 ÷ 20)", "(12,000)", "(12,000)"],
          ["Amortization of excess: goodwill ($225,000 ÷ 10)", "(22,500)", "(22,500)"],
          ["**Balance, December 31**", "**2,635,500**", "**2,931,000**"],
        ],
        { widths: [null, 130, 130], align: ["left", "right", "right"] },
      ),
      p(
        "Equity in earnings of Wexcombe as drafted: Year 1, $235,500; Year 2, $295,500. Dividends received from Wexcombe were recorded as dividend income: Year 1, $90,000; Year 2, $120,000.",
      ),
    ),
  ],
  body: [
    p(
      "Ostrander Freight Corp., a public business entity, owns 30% of the common stock of Wexcombe Logistics Inc. and accounts for the investment by the equity method. Both companies' fiscal years end December 31. A staff accountant has drafted the schedule of the investment for Years 1 and 2, and you have been asked to review it before Ostrander issues its Year 2 financial statements.",
    ),
    p(
      "Using the information in the exhibits, enter in column B the amount that Ostrander should report for each item in column A. Enter whole numbers. If an amount is zero, enter a zero.",
    ),
    grid("corrected", [530, 280], [
      [head("Item"), head("Corrected amount ($)")],
      [
        cell("Equity method goodwill included in the investment at January 1, Year 1"),
        num(
          225000,
          "Ostrander's share of Wexcombe's book value is 30% × $6,000,000 = $1,800,000, so the excess of cost is $600,000. Of that, 30% of each fair value excess goes to the assets: buildings $240,000, inventory $45,000 and land $90,000. The remaining $225,000 is goodwill, which stays inside the single investment account. The draft has this amount right.",
        ),
      ],
      [
        cell("Equity in earnings of Wexcombe, Year 1"),
        num(
          213000,
          "30% × $900,000 = $270,000, less the building excess amortized over 20 years ($240,000 ÷ 20 = $12,000) and the inventory excess, expensed in full because Wexcombe sold the inventory in Year 1 ($45,000): $213,000. A public business entity does not amortize equity method goodwill, and the land excess is not amortized.",
        ),
      ],
      [
        cell("Carrying amount of the investment, December 31, Year 1"),
        num(
          2523000,
          "$2,400,000 + $213,000 of equity in earnings - $90,000 of dividends (30% × $300,000) = $2,523,000. Dividends from an equity method investee are a return of the investment, so they reduce the carrying amount.",
        ),
      ],
      [
        cell("Equity in earnings of Wexcombe, Year 2"),
        num(
          310800,
          "30% × $1,100,000 = $330,000, less $12,000 of building amortization, less Ostrander's share of the profit on intra-entity sales still in its inventory: ($200,000 - $140,000) × 40% = $24,000 of unrealized profit, × 30% = $7,200. $330,000 - $12,000 - $7,200 = $310,800.",
        ),
      ],
      [
        cell("Ostrander's share of Wexcombe's other comprehensive income, Year 2"),
        num(
          15000,
          "The investor records its share of the investee's other comprehensive income in its own OCI, and the investment increases by the same amount: 30% × $50,000 = $15,000. It is not part of equity in earnings.",
        ),
      ],
      [
        cell("Dividend income from Wexcombe, Year 2"),
        num(
          0,
          "Under the equity method, the $120,000 of dividends received (30% × $400,000) reduces the carrying amount of the investment, and no dividend income is reported. Reporting them as income, as the draft does, counts Wexcombe's earnings twice.",
        ),
      ],
      [
        cell("Carrying amount of the investment, December 31, Year 2"),
        num(
          2728800,
          "$2,523,000 + $310,800 of equity in earnings + $15,000 share of OCI - $120,000 of dividends = $2,728,800. The $2,950,000 independent valuation is not used, because an equity method investment is not remeasured to fair value.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-FAR-00033: held-to-maturity schedule ---------------------------- */

const heldToMaturity: TbsQuestion = {
  kind: "tbs",
  id: "TBS-FAR-00033",
  title: "Held-to-maturity bonds: effective interest schedule and credit losses",
  blueprint: "II-E-2",
  skill: "Application",
  reference: "/far/assets/investments",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "trade",
      "Trade Confirmation",
      p("**Kittering Securities LLC**\n**Confirmation of purchase**"),
      table(
        null,
        [
          ["Customer", "Brantley Medical Supply Co."],
          ["Trade and settlement date", "January 1, Year 1"],
          ["Security", "Holloway Basin Power Corp. 7% senior notes due December 31, Year 4"],
          ["Interest", "7% a year, paid semiannually on June 30 and December 31"],
          ["Face amount", "$500,000"],
          ["Yield to maturity", "6.00% a year (3.00% each half-year)"],
          ["Principal amount", "$517,549"],
          ["Accrued interest", "$0"],
          ["Commission", "$0"],
          ["**Net amount due**", "**$517,549**"],
        ],
        { widths: [220, null] },
      ),
    ),
    exhibit(
      "committee",
      "Investment Committee Minutes",
      p("**Brantley Medical Supply Co.**\n**Minutes of the investment committee (excerpts)**"),
      p(
        "**January 4, Year 1.** The committee confirmed that Brantley has the positive intent and ability to hold the Holloway Basin Power notes until they mature, and directed that they be classified as held-to-maturity.",
      ),
      p(
        "**December 30, Year 2.** Holloway Basin's credit rating was lowered one notch in November, Year 2. Holloway has made every interest payment when due. The committee approved the following estimates for the year-end financial statements:",
      ),
      table(
        ["Date", "Lifetime expected credit losses on the notes ($)", "Fair value of the notes ($)"],
        [
          ["December 31, Year 1", "3,000", "514,000"],
          ["December 31, Year 2", "4,800", "512,000"],
        ],
        { widths: [190, null, 200], align: ["left", "right", "right"] },
      ),
      p("The $3,000 allowance for credit losses was recorded at December 31, Year 1."),
    ),
  ],
  body: [
    p(
      "Brantley Medical Supply Co., a nonissuer, invests surplus cash in corporate bonds, and its fiscal year ends December 31. On January 1, Year 1, Brantley bought notes issued by Holloway Basin Power Corp. You are preparing the schedule that supports the notes' carrying amount for Years 1 and 2.",
    ),
    p(
      "Using the information in the exhibits, complete the schedule below by the effective interest method. Round each amount to the nearest dollar, and compute each period's interest income on the amortized cost at the start of the period, as rounded.",
    ),
    grid("schedule", [190, 190, 190, 250], [
      [
        head("Interest date"),
        head("Cash interest received ($)"),
        head("Interest income ($)"),
        head("Amortized cost after the interest date ($)"),
      ],
      [cell("January 1, Year 1 (purchase)"), cell(""), cell(""), cell("517,549", "right")],
      [
        cell("June 30, Year 1"),
        cell("17,500", "right"),
        num(
          15526,
          "Interest income is amortized cost at the start of the period times the 3% semiannual yield: $517,549 × 3% = $15,526. It is less than the $17,500 of cash interest ($500,000 × 7% × 6/12) because Brantley paid a premium that it will not get back at maturity.",
        ),
        num(
          515575,
          "The $1,974 excess of cash over income ($17,500 - $15,526) amortizes the premium: $517,549 - $1,974 = $515,575.",
        ),
      ],
      [
        cell("December 31, Year 1"),
        cell("17,500", "right"),
        num(15467, "$515,575 × 3% = $15,467."),
        num(
          513542,
          "$515,575 - ($17,500 - $15,467) = $515,575 - $2,033 = $513,542. The $514,000 fair value is not recorded, because held-to-maturity securities are carried at amortized cost.",
        ),
      ],
      [
        cell("June 30, Year 2"),
        cell("17,500", "right"),
        num(15406, "$513,542 × 3% = $15,406."),
        num(511448, "$513,542 - ($17,500 - $15,406) = $513,542 - $2,094 = $511,448."),
      ],
      [
        cell("December 31, Year 2"),
        cell("17,500", "right"),
        num(
          15343,
          "$511,448 × 3% = $15,343. Income falls each period, because the amortized cost of a bond bought at a premium falls toward its face amount.",
        ),
        num(
          509291,
          "$511,448 - ($17,500 - $15,343) = $511,448 - $2,157 = $509,291. Amortized cost will reach the $500,000 face amount when the notes mature on December 31, Year 4.",
        ),
      ],
    ]),
    p("Complete the table below for Year 2. Enter whole numbers."),
    grid("year-two", [560, 260], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Credit loss expense on the notes, Year 2"),
        num(
          1800,
          "Held-to-maturity securities carry an allowance for lifetime expected credit losses, adjusted to the current estimate through net income at each reporting date: $4,800 - $3,000 already recorded = $1,800.",
        ),
      ],
      [
        cell("Amount reported for the notes in Brantley's December 31, Year 2, balance sheet"),
        num(
          504491,
          "Held-to-maturity securities are reported at amortized cost less the allowance for credit losses: $509,291 - $4,800 = $504,491. The $512,000 fair value is not used, because held-to-maturity securities are not remeasured to fair value.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-FAR-00034: intangible assets memo ------------------------------- */

const intangiblesMemo: TbsQuestion = {
  kind: "tbs",
  id: "TBS-FAR-00034",
  title: "Intangible assets: patents, purchased software and cloud computing implementation costs",
  blueprint: "II-F",
  skill: "Application",
  reference: "/far/assets/intangible-assets",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "register",
      "Intangible Asset Register",
      p("**Fennimore Optics Inc.**\n**Intangible asset register, December 31, Year 1**"),
      table(
        [
          "Asset",
          "Acquired",
          "Cost ($)",
          "Remaining legal life when acquired",
          "Expected useful life",
          "Accumulated amortization ($)",
        ],
        [
          ["Patent A: lens coating process", "January 1, Year 1", "360,000", "15 years", "10 years", "36,000"],
          ["Patent B: image sensor design", "January 1, Year 1", "240,000", "12 years", "8 years", "30,000"],
        ],
        { widths: [null, 120, 90, 120, 100, 120], align: ["left", "left", "right", "left", "left", "right"] },
      ),
      p(
        "Fennimore amortizes intangible assets and software straight-line by month, beginning with the month in which an asset is acquired or ready for its intended use, with no residual value.",
      ),
      p("**Year 2 notes**"),
      ul(
        "Patent A: A competitor's claim that the patent is invalid, filed in Year 1, was dismissed by the court on January 6, Year 2. Fennimore paid $45,000 of legal fees for the defense on January 12, Year 2. Nothing in Year 2 suggested that the patent's carrying amount might not be recoverable. Its estimated fair value is $510,000.",
        "Patent B: A competitor launched a lower-cost sensor in November, Year 2. At December 31, Year 2, after Year 2 amortization was recorded, the patent's estimated undiscounted future cash flows were $150,000, and its fair value, from an independent valuation, was $120,000. Its remaining useful life is 6 years.",
      ),
    ),
    exhibit(
      "costs",
      "Software and Hosting Costs",
      p("**Fennimore Optics Inc.**\n**Costs of new systems, Year 2, from the accounts payable detail**"),
      p("**ERP system**"),
      table(
        ["Date", "Vendor", "Description", "Amount ($)"],
        [
          ["Mar. 15", "Kelso Systems Inc.", "Perpetual license for enterprise resource planning (ERP) software", "210,000"],
          ["Jun. 30", "Kelso Systems Inc.", "Installation and configuration", "48,000"],
          ["Sep. 12", "Brightline Consulting", "Testing before go-live", "12,000"],
          ["Sep. 26", "Kelso Systems Inc.", "Training of Fennimore staff", "15,000"],
          ["Sep. 29", "Brightline Consulting", "Converting data from the old system", "9,000"],
          [
            "Oct. 1",
            "Kelso Systems Inc.",
            "Maintenance and support, October 1, Year 2, through September 30, Year 3, at Kelso's price when sold separately",
            "20,000",
          ],
        ],
        { widths: [70, 160, null, 100], align: ["left", "left", "left", "right"] },
      ),
      p("**Hosted customer relationship management (CRM) system**"),
      table(
        ["Date", "Vendor", "Description", "Amount ($)"],
        [
          ["Jan. 20", "Marlow Advisory", "Evaluating competing CRM vendors before choosing Cirrus Ledger", "18,000"],
          ["May 31", "Cirrus Ledger Inc.", "Configuring the hosted software and integrating it with Fennimore's systems", "90,000"],
          ["Jun. 24", "Cirrus Ledger Inc.", "Testing before go-live", "30,000"],
          ["Jun. 28", "Cirrus Ledger Inc.", "Training of Fennimore staff", "12,000"],
          ["Jul. 1 to Dec. 1", "Cirrus Ledger Inc.", "Hosting fees, $5,000 a month", "30,000"],
        ],
        { widths: [70, 160, null, 100], align: ["left", "left", "left", "right"] },
      ),
    ),
    exhibit(
      "email",
      "Email from IT Director",
      fields(
        ["From:", "Malcolm Pryor, IT Director"],
        ["To:", "Rachel Ostrowski, Controller"],
        ["Sent:", "January 9, Year 3"],
        ["Subject:", "ERP and CRM go-live dates"],
      ),
      p(
        "The ERP software runs on our own servers. It went live on October 1, Year 2, the day it was ready for its intended use, and we expect to use it for five years before replacing it.",
      ),
      p(
        "The CRM system went live on July 1, Year 2. We signed the agreement with Cirrus Ledger on February 10, Year 2. It runs for three years from July 1, Year 2, and we may renew it once, for two more years, at the same monthly fee. The software stays on Cirrus Ledger's servers, and we have no right to take possession of it. Moving our customer records to another system would be costly and disruptive, so management is reasonably certain to renew.",
      ),
      p("Malcolm"),
    ),
  ],
  body: [
    p(
      "Fennimore Optics Inc., a nonissuer, makes lenses and image sensors, and its fiscal year ends December 31. A staff accountant has drafted the memo below on the accounting for Fennimore's patents and software in Year 2. The controller has asked you to review it against the exhibits before the Year 2 financial statements are prepared.",
    ),
    p(
      "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].",
    ),
    review(
      "memo",
      rfields(
        ["To:", "Rachel Ostrowski, Controller"],
        ["From:", "Staff accountant"],
        ["Date:", "January 16, Year 3"],
        ["Subject:", "Patents and software, Year 2 (DRAFT)"],
      ),
      rp("This memo summarizes how we accounted for our two patents and our two new systems in Year 2."),
      rp(
        "**Patent A (lens coating).** We bought the patent on January 1, Year 1, for $360,000. ",
        segment(
          "patent-a-life",
          "We amortize it over its remaining legal life of 15 years.",
          [
            "We amortize it over its expected useful life of 10 years, which is shorter than its remaining legal life.",
            "We amortize it over 40 years, the longest period allowed for an intangible asset.",
            "We amortize it over 20 years, the legal life of a newly granted patent.",
          ],
          "We amortize it over its expected useful life of 10 years, which is shorter than its remaining legal life.",
          "A finite-lived intangible is amortized over the shorter of its useful life and its legal life. The register shows a 10-year expected useful life and 15 years of remaining legal life, so Patent A is amortized over 10 years, $36,000 a year, which is the Year 1 amortization in the register. The 40-year maximum is an old rule that no longer applies.",
        ),
        " In January, Year 2, the court dismissed a competitor's claim that the patent is invalid. ",
        segment(
          "defense-costs",
          "The $45,000 of legal fees paid for the defense were expensed as incurred in Year 2.",
          [
            "The $45,000 of legal fees paid for the successful defense were added to the patent's carrying amount and are amortized over its remaining useful life of 9 years.",
            "The $45,000 of legal fees paid for the successful defense were added to the patent's carrying amount and are amortized over its remaining legal life of 14 years.",
            "The $45,000 of legal fees paid for the defense were deferred and will be expensed when the patent expires.",
          ],
          "The $45,000 of legal fees paid for the successful defense were added to the patent's carrying amount and are amortized over its remaining useful life of 9 years.",
          "The legal costs of successfully defending a patent are capitalized, because they protect a right that still has value. They are amortized with the rest of the patent's carrying amount over the 9 years of useful life that remain, not over the longer legal life. Had the defense failed, the fees would have been expensed and the patent written off.",
        ),
        " ",
        segment(
          "patent-a-amortization",
          "Amortization of Patent A for Year 2 is $41,000.",
          ["Amortization of Patent A for Year 2 is $36,000.", "Amortization of Patent A for Year 2 is $40,500."],
          "original",
          "With the fees capitalized, the carrying amount at the start of Year 2 is $360,000 - $36,000 + $45,000 = $369,000, amortized over the 9 remaining years: $369,000 ÷ 9 = $41,000. $36,000 leaves out the capitalized fees, and $40,500 spreads cost plus fees over the original 10 years.",
        ),
      ),
      rp(
        "**Patent B (image sensor).** After a competitor launched a lower-cost sensor in November, Year 2, we tested the patent for recoverability at December 31, Year 2, after recording Year 2 amortization. Its carrying amount at that date was $180,000. ",
        segment(
          "patent-b-test",
          "Because its undiscounted future cash flows of $150,000 exceed its fair value of $120,000, the patent is not impaired.",
          [
            "Because its undiscounted future cash flows of $150,000 are less than its carrying amount, the patent is impaired, and we recognized a loss of $60,000 to reduce it to its fair value.",
            "Because its undiscounted future cash flows of $150,000 are less than its carrying amount, the patent is impaired, and we recognized a loss of $30,000 to reduce it to its undiscounted cash flows.",
            "Because its fair value of $120,000 is less than its carrying amount, the patent is impaired, and we recognized a loss of $60,000 in other comprehensive income.",
          ],
          "Because its undiscounted future cash flows of $150,000 are less than its carrying amount, the patent is impaired, and we recognized a loss of $60,000 to reduce it to its fair value.",
          "The recoverability test compares the carrying amount with the undiscounted future cash flows: $150,000 is less than $180,000, so the patent is impaired. The loss is the excess of the carrying amount over fair value, $180,000 - $120,000 = $60,000, recognized in net income. Comparing cash flows with fair value is not the test, and the loss is not measured to the undiscounted cash flows.",
        ),
        " ",
        segment(
          "reversal",
          "If the patent's fair value recovers in a later year, the impairment loss will be reversed.",
          [
            "If the patent's fair value recovers in a later year, the impairment loss will be reversed, but only up to the patent's carrying amount before the impairment.",
            "If the patent's fair value recovers in a later year, the recovery will be recognized in other comprehensive income.",
          ],
          "delete",
          "An impairment loss on an intangible asset held and used is never reversed under U.S. GAAP. The $120,000 becomes the patent's new cost basis, amortized over its remaining 6 years. Each alternative describes a reversal of some kind, so the sentence should be removed.",
        ),
      ),
      rp(
        "**ERP system.** On March 15, Year 2, we bought a perpetual license for ERP software that runs on our own servers. ",
        segment(
          "erp-cost",
          "We capitalized $294,000 as software: the license fee, installation and configuration, testing, staff training, and data conversion.",
          [
            "We capitalized $270,000 as software: the license fee, installation and configuration, and testing.",
            "We capitalized $290,000 as software: the license fee, installation and configuration, testing, and the maintenance contract.",
            "We capitalized $210,000 as software: the license fee only, with the vendor's and the consultant's services expensed.",
          ],
          "We capitalized $270,000 as software: the license fee, installation and configuration, and testing.",
          "Purchased internal-use software is capitalized at the license price plus the external costs of getting it ready for use: $210,000 + $48,000 + $12,000 = $270,000. Training ($15,000) and data conversion ($9,000) are expensed as incurred, and the $20,000 maintenance contract is a prepaid expense recognized over the year it covers.",
        ),
        " The maintenance contract is a prepaid expense recognized over the year it covers. ",
        segment(
          "erp-amortization",
          "Amortization began in October, Year 2, when the system was ready for its intended use, and amortization for Year 2 is $13,500.",
          [
            "Amortization began in March, Year 2, when the license agreement was signed, and amortization for Year 2 is $45,000.",
            "Amortization will begin in January, Year 3, the first full year of use, so there is no amortization for Year 2.",
          ],
          "original",
          "Amortization of purchased software begins when it is ready for its intended use, October 1, Year 2, not when the license was signed: $270,000 ÷ 5 years × 3/12 = $13,500.",
        ),
      ),
      rp(
        "**Hosted CRM system.** Our customer relationship management system is hosted by Cirrus Ledger Inc. under a three-year agreement that we may renew for two more years. We cannot take possession of the software, so the agreement is a service contract. ",
        segment(
          "crm-presentation",
          "We reported the $120,000 of implementation costs as an intangible asset, software, and recognized their amortization as amortization expense.",
          [
            "We reported the $120,000 of implementation costs with prepaid hosting fees and recognized their amortization in the same expense line as the hosting fees.",
            "We reported the $132,000 of implementation costs, including training, with prepaid hosting fees and recognized their amortization in the same expense line as the hosting fees.",
            "We expensed the $120,000 of implementation costs as incurred, because the agreement is a service contract.",
          ],
          "We reported the $120,000 of implementation costs with prepaid hosting fees and recognized their amortization in the same expense line as the hosting fees.",
          "In a hosting arrangement that is a service contract, implementation costs of the application development stage are capitalized: configuration and integration, $90,000, and testing, $30,000. They are not an intangible asset: they are presented with prepaid hosting fees, and their amortization in the same line as the hosting fees. Training is expensed, so $132,000 is wrong.",
        ),
        " ",
        segment(
          "crm-term",
          "They are amortized over the three-year noncancelable term, $20,000 for Year 2.",
          [
            "They are amortized over five years, the noncancelable term plus the renewal that management is reasonably certain to exercise, $12,000 for Year 2.",
            "They are amortized over five years from February, Year 2, when the agreement was signed, $22,000 for Year 2.",
            "They are amortized over the one year in which they are expected to benefit operations most, $60,000 for Year 2.",
          ],
          "They are amortized over five years, the noncancelable term plus the renewal that management is reasonably certain to exercise, $12,000 for Year 2.",
          "Capitalized implementation costs are amortized straight-line over the term of the hosting arrangement, including renewals the customer is reasonably certain to exercise, beginning when the software is ready for its intended use: 3 + 2 = 5 years from July 1, Year 2. $120,000 ÷ 60 months × 6 months = $12,000.",
        ),
      ),
      rp("The fee for evaluating CRM vendors and the CRM training costs were expensed as incurred."),
    ),
  ],
};

/* ---- TBS-FAR-00035: asset retirement obligation -------------------------- */

const ARO_ACCOUNTS = [
  "Accretion expense",
  "Accrued liabilities",
  "Accumulated depreciation",
  "Asset retirement obligation",
  "Cash",
  "Compression station",
  "Depreciation expense",
  "Environmental remediation expense",
  "Gain on settlement of asset retirement obligation",
  "Interest expense",
  "Loss on settlement of asset retirement obligation",
  "Retained earnings",
];

const assetRetirement: TbsQuestion = {
  kind: "tbs",
  id: "TBS-FAR-00035",
  title: "Asset retirement obligation: initial measurement, accretion, revision and settlement",
  blueprint: "II-G",
  skill: "Application",
  reference: "/far/liabilities/current-liabilities-and-contingencies",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "estimate",
      "Engineering Estimate",
      p("**Saltmarsh Midstream Corp.**\n**Estimated cost to dismantle the Ferris Creek compression station and restore the site**"),
      p(
        "Prepared in December, before the station was placed in service, for its planned retirement on December 31, Year 10. Amounts are in Year 10 dollars and include the compensation a contractor would require for bearing the uncertainty of the work.",
      ),
      table(
        ["Scenario", "Estimated cost at December 31, Year 10 ($)", "Probability"],
        [
          ["Low", "1,000,000", "25%"],
          ["Most likely", "1,200,000", "50%"],
          ["High", "1,600,000", "25%"],
        ],
        { widths: [null, 300, 140], align: ["left", "right", "right"] },
      ),
      p(
        "The station cost $8,400,000 to build. Saltmarsh depreciates it, including any asset retirement cost, straight-line over its 10-year useful life with no salvage value.",
      ),
    ),
    exhibit(
      "rates",
      "Discount Rates and Factors",
      p("**Saltmarsh Midstream Corp.**\n**Treasury department: rates for asset retirement obligations**"),
      table(
        ["Date", "Credit-adjusted risk-free rate", "Risk-free rate"],
        [
          ["January 1, Year 1", "7%", "4%"],
          ["January 1, Year 3", "8%", "5%"],
        ],
        { widths: [null, 220, 160], align: ["left", "right", "right"] },
      ),
      p("**Present value of $1**"),
      table(
        ["Periods", "7%", "8%"],
        [
          ["8", "0.582009", "0.540269"],
          ["10", "0.508349", "0.463193"],
        ],
        { widths: [null, 140, 140], align: ["left", "right", "right"] },
      ),
    ),
    exhibit(
      "regulatory",
      "Email from Regulatory Affairs",
      fields(
        ["From:", "Imogen Strand, Director of Regulatory Affairs"],
        ["To:", "Controller"],
        ["Sent:", "January 1, Year 3"],
        ["Subject:", "New site restoration rule"],
      ),
      p(
        "The state's new pipeline restoration rule, effective today, requires us to remove the buried piping at Ferris Creek when the station is retired, which our original plan left in place. Engineering estimates that this adds $200,000 to the cost of the work at December 31, Year 10. Nothing else in the estimate has changed.",
      ),
    ),
  ],
  body: [
    p(
      "Saltmarsh Midstream Corp., a nonissuer, operates natural gas pipelines, and its fiscal year ends December 31. On January 1, Year 1, Saltmarsh placed the Ferris Creek compression station in service on land it leases from the state. The lease requires Saltmarsh to dismantle the station and restore the site when the station is retired at the end of its 10-year useful life. You are preparing the entries for the asset retirement obligation.",
    ),
    p("Using the information in the exhibits, prepare the journal entries described below. Round amounts to the nearest dollar."),
    ul(
      "To prepare an entry, select an account in the Account Name column and enter an amount in the Debit or the Credit column of the same line. Use each account no more than once in an entry, and use only as many lines as the entry needs.",
      "Enter whole numbers.",
      "If no entry is required, check the No Entry Required box above the table.",
    ),
    p("**1.** Record the asset retirement obligation on January 1, Year 1."),
    journal(
      "initial",
      ARO_ACCOUNTS,
      [dr("Compression station", 635436), cr("Asset retirement obligation", 635436)],
      [
        "An asset retirement obligation is recognized at fair value when it is incurred, here when the station is placed in service. Fair value is the expected present value of the retirement cost. The probability-weighted cost is 25% × $1,000,000 + 50% × $1,200,000 + 25% × $1,600,000 = $1,250,000, not the $1,200,000 most likely amount.",
        "Discounted at the 7% credit-adjusted risk-free rate for 10 periods: $1,250,000 × 0.508349 = $635,436. The same amount is added to the station's carrying amount as the asset retirement cost. The risk-free rate is not used.",
      ],
    ),
    p(
      "**2.** Record the December 31, Year 1, accretion of the obligation and depreciation of the asset retirement cost. Depreciation of the station's $8,400,000 construction cost has already been recorded.",
    ),
    journal(
      "year-one",
      ARO_ACCOUNTS,
      [
        dr("Accretion expense", 44481),
        dr("Depreciation expense", 63544),
        cr("Asset retirement obligation", 44481),
        cr("Accumulated depreciation", 63544),
      ],
      [
        "Accretion is the obligation times the credit-adjusted risk-free rate used to measure it: $635,436 × 7% = $44,481. It is an operating expense, not interest expense.",
        "The asset retirement cost is depreciated with the station over its 10-year life: $635,436 ÷ 10 = $63,544.",
      ],
    ),
    p("**3.** Record the change in the estimate described in the email from regulatory affairs, on January 1, Year 3."),
    journal(
      "revision",
      ARO_ACCOUNTS,
      [dr("Compression station", 108054), cr("Asset retirement obligation", 108054)],
      [
        "An upward revision of the estimated cash flows is a new layer of the obligation, discounted at the current credit-adjusted risk-free rate. Eight years remain, Years 3 through 10: $200,000 × 0.540269 = $108,054.",
        "The obligation and the asset retirement cost increase together, and the added cost is depreciated over the 8 remaining years. Discounting at the original 7% rate ($116,402) is the rule for a decrease in the estimate, not an increase.",
      ],
    ),
    p("**4.** Complete the table below. Enter whole numbers, rounded to the nearest dollar."),
    grid("balances", [560, 260], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Asset retirement obligation, December 31, Year 2"),
        num(
          727511,
          "Year 1 accretion of $44,481 brings the obligation to $635,436 + $44,481 = $679,917. Year 2 accretion is $679,917 × 7% = $47,594, so the obligation is $727,511 at December 31, Year 2, before the Year 3 revision.",
        ),
      ],
      [
        cell("Accretion expense, Year 3"),
        num(
          59570,
          "Each layer accretes at the rate used to measure it: the original layer at 7%, $727,511 × 7% = $50,926, and the new layer at 8%, $108,054 × 8% = $8,644. Total $59,570. Applying one rate to the whole balance mixes the layers.",
        ),
      ],
      [
        cell("Asset retirement obligation, December 31, Year 3"),
        num(895135, "$727,511 + $108,054 revision + $59,570 accretion = $895,135."),
      ],
    ]),
    p(
      "**5.** On December 31, Year 10, the station was dismantled and the site restored, and Saltmarsh paid the contractor $1,410,000 in cash. By that date, the obligation had been accreted to $1,450,000 and the asset retirement cost had been fully depreciated. Record the settlement of the obligation.",
    ),
    journal(
      "settlement",
      ARO_ACCOUNTS,
      [
        dr("Asset retirement obligation", 1450000),
        cr("Cash", 1410000),
        cr("Gain on settlement of asset retirement obligation", 40000),
      ],
      [
        "At settlement, the obligation is removed, and any difference between it and the cost actually paid is a gain or loss on settlement: $1,450,000 - $1,410,000 = $40,000 gain.",
        "The asset retirement cost is already fully depreciated, so the settlement entry affects only the obligation, cash and the gain.",
      ],
    ),
  ],
};

/* ---- TBS-FAR-00036: accrued liabilities ---------------------------------- */

const accruedLiabilities: TbsQuestion = {
  kind: "tbs",
  id: "TBS-FAR-00036",
  title: "Accrued liabilities: wages, compensated absences, bonus, self-insurance and exit costs",
  blueprint: "II-G",
  skill: "Analysis",
  reference: "/far/liabilities/current-liabilities-and-contingencies",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "draft",
      "Draft Accrued Liabilities",
      p("**Hollins Creek Textile Mills Inc.**\n**Accrued liabilities, December 31, Year 2: draft prepared by the assistant controller**"),
      table(
        ["Account", "Draft balance ($)", "Basis"],
        [
          ["Accrued wages", "180,000", "Payroll for the 10 working days ending January 8, Year 3, paid that day"],
          ["Vacation pay", "504,000", "2,400 vested, unused vacation days × average daily pay of $210"],
          ["Sick pay", "96,600", "460 accumulated, unused sick days × $210"],
          ["Management bonus", "242,000", "10% of income before the bonus and income taxes, $2,420,000"],
          ["Self-insured medical claims", "85,000", "Claims submitted by employees and not yet paid"],
          ["Reserve for storm losses", "150,000", "Expected storm damage to uninsured warehouses, based on 10 years of experience"],
          ["Termination benefits, Dalton plant", "360,000", "One-time benefits communicated to employees on November 1, Year 2"],
          ["Supply contract termination, Dalton plant", "0", "Not accrued, because the penalty is payable in Year 3"],
          ["**Total**", "**1,617,600**", ""],
        ],
        { widths: [250, 130, null], align: ["left", "right", "left"] },
      ),
    ),
    exhibit(
      "benefits",
      "Payroll and Benefits Summary",
      p("**Hollins Creek Textile Mills Inc.**\n**Payroll and benefits summary for the year-end close**"),
      ul(
        "**Payroll.** Employees are paid every other Friday for the 10 working days ending that day. The payroll paid on Friday, January 8, Year 3, was $180,000; 6 of its 10 working days fell in Year 2.",
        "**Vacation.** Unused vacation days vest: they are paid in cash when an employee leaves.",
        "**Sick days.** Unused sick days accumulate, up to 30 days, but are not paid when an employee leaves. Hollins Creek's policy is not to accrue sick pay that does not vest.",
        "**Management bonus.** The bonus is 10% of income after deducting the bonus but before deducting income taxes. Income before the bonus and income taxes for Year 2 is $2,420,000. The bonus is paid in February, Year 3.",
        "**Medical claims.** Hollins Creek self-insures its employees' medical costs. Based on claims history, the benefits manager estimates that employees received $40,000 of care in Year 2 for which they had not submitted claims by December 31, Year 2, in addition to the $85,000 of submitted claims not yet paid.",
        "**Property.** Hollins Creek does not insure its warehouses against storm damage. No storm damage occurred in Year 2.",
      ),
    ),
    exhibit(
      "closure",
      "Memo on Dalton Plant Closure",
      fields(
        ["To:", "Controller"],
        ["From:", "Vice President, Operations"],
        ["Date:", "December 28, Year 2"],
        ["Subject:", "Dalton plant closure"],
      ),
      p(
        "On November 1, Year 2, we told the Dalton plant's employees that the plant will close on April 30, Year 3, and that each employee who stays until then will receive a one-time termination payment. The payments total $360,000 and will be made on April 30, Year 3. There is no legal notification period for this closure, so the minimum retention period is 60 days. Hollins Creek has no ongoing severance plan or practice.",
      ),
      p(
        "On December 15, Year 2, we gave the plant's raw materials supplier written notice terminating its supply contract. We will pay the supplier a cancellation penalty of $45,000 on January 20, Year 3.",
      ),
      p("We expect to spend about $70,000 in May, Year 3, to move the plant's equipment to our Greer facility."),
      p("The effect of discounting any of these amounts is immaterial."),
    ),
  ],
  body: [
    p(
      "Hollins Creek Textile Mills Inc., a nonissuer, makes cotton and blended fabrics, and its fiscal year ends December 31. The assistant controller has prepared a draft schedule of accrued liabilities at December 31, Year 2, and you have been asked to review it against the supporting documents in the exhibits.",
    ),
    p(
      "For each liability in column A, enter in column C the balance that Hollins Creek should report at December 31, Year 2. Enter whole numbers. If no liability should be reported, enter a zero.",
    ),
    grid("accruals", [330, 200, 280], [
      [head("Liability"), head("Draft balance ($)"), head("Correct balance ($)")],
      [
        cell("Accrued wages"),
        cell("180,000", "right"),
        num(
          108000,
          "Accrued wages are wages earned but not yet paid at year-end. Six of the 10 working days fell in Year 2: $180,000 × 6/10 = $108,000. The other $72,000 is Year 3 expense.",
        ),
      ],
      [
        cell("Vacation pay"),
        cell("504,000", "right"),
        num(
          504000,
          "Vacation pay for services already rendered that vests must be accrued when payment is probable and the amount can be reasonably estimated: 2,400 days × $210 = $504,000. The draft is right.",
        ),
      ],
      [
        cell("Sick pay"),
        cell("96,600", "right"),
        num(
          0,
          "Sick pay that accumulates but does not vest need not be accrued, and Hollins Creek's policy is not to accrue it. The $96,600 should be removed.",
        ),
      ],
      [
        cell("Management bonus"),
        cell("242,000", "right"),
        num(
          220000,
          "The bonus is computed on income after the bonus: B = 10% × ($2,420,000 - B), so 1.10B = $242,000 and B = $220,000. Check: 10% × ($2,420,000 - $220,000) = $220,000. The draft computes it on income before the bonus.",
        ),
      ],
      [
        cell("Self-insured medical claims"),
        cell("85,000", "right"),
        num(
          125000,
          "A self-insurer accrues claims for loss events that occurred before the balance sheet date when the loss is probable and reasonably estimable, including claims incurred but not yet reported: $85,000 + $40,000 = $125,000.",
        ),
      ],
      [
        cell("Reserve for storm losses"),
        cell("150,000", "right"),
        num(
          0,
          "Choosing not to insure creates no obligation. No storm damage occurred before year-end, so there is no past event and no liability, however predictable future losses may be.",
        ),
      ],
      [
        cell("Termination benefits, Dalton plant"),
        cell("360,000", "right"),
        num(
          120000,
          "One-time termination benefits are measured when they are communicated. Employees must work past the 60-day minimum retention period to receive them, so the $360,000 is recognized ratably over the service period from November 1, Year 2, to April 30, Year 3: $360,000 × 2/6 = $120,000.",
        ),
      ],
      [
        cell("Supply contract termination, Dalton plant"),
        cell("0", "right"),
        num(
          45000,
          "A cost to terminate a contract is recognized when the contract is terminated. Notice was given on December 15, Year 2, so the $45,000 penalty is a liability at year-end, whenever it is paid. The $70,000 of relocation costs, by contrast, is recognized when incurred in Year 3.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-FAR-00037: bonds payable at a discount -------------------------- */

const BOND_ACCOUNTS = [
  "Bonds payable",
  "Cash",
  "Debt issue costs",
  "Discount on bonds payable",
  "Interest expense",
  "Interest payable",
  "Loss on extinguishment of debt",
  "Premium on bonds payable",
  "Retained earnings",
];

const bondsPayable: TbsQuestion = {
  kind: "tbs",
  id: "TBS-FAR-00037",
  title: "Bonds payable at a discount: effective interest amortization and carrying amount",
  blueprint: "II-H-1",
  skill: "Application",
  reference: "/far/liabilities/long-term-liabilities-and-bonds",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "terms",
      "Bond Terms and Closing Statement",
      p("**Whitcombe Industrial Corp.**\n**6% bonds due December 31, Year 8: summary of terms and closing statement**"),
      table(
        null,
        [
          ["Face amount", "$3,000,000"],
          ["Stated interest rate", "6% a year, paid semiannually on June 30 and December 31"],
          ["Issue date", "January 1, Year 1"],
          ["Maturity", "December 31, Year 8"],
          ["Market yield at issue", "8% a year (4% each half-year)"],
          ["Proceeds received", "$2,650,431"],
          ["Debt issue costs", "None"],
          ["Optional redemption", "At Whitcombe's option after December 31, Year 5, at 102% of face amount"],
        ],
        { widths: [220, null] },
      ),
    ),
    exhibit(
      "draft",
      "Draft Amortization Schedule",
      p("**Whitcombe Industrial Corp.**\n**Bond discount amortization, Year 1: prepared by the assistant controller and posted to the ledger**"),
      table(
        ["Date", "Cash interest ($)", "Discount amortization ($)", "Interest expense ($)", "Carrying amount ($)"],
        [
          ["Jan. 1, Year 1", "", "", "", "2,650,431"],
          ["Jun. 30, Year 1", "90,000", "21,848", "111,848", "2,672,279"],
          ["Dec. 31, Year 1", "90,000", "21,848", "111,848", "2,694,127"],
          ["**Year 1 total**", "**180,000**", "**43,696**", "**223,696**", ""],
        ],
        { widths: [130, 130, 160, 140, 150], align: ["left", "right", "right", "right", "right"] },
      ),
      p("Discount of $3,000,000 - $2,650,431 = $349,569, amortized straight-line over 16 half-years: $21,848 a period, rounded."),
    ),
    exhibit(
      "email",
      "Email from Engagement Senior",
      fields(
        ["From:", "Theo Marsh, Senior, Pruett & Lyle LLP"],
        ["To:", "Controller, Whitcombe Industrial Corp."],
        ["Sent:", "February 3, Year 2"],
        ["Subject:", "Bond discount amortization"],
      ),
      p(
        "We compared the straight-line discount amortization with the effective interest method and concluded that the difference is material to Year 1 interest expense. Please record Year 1 interest by the effective interest method before you close the books, and use that method from now on. When you send the corrected schedule, please include the Year 2 amounts, so that we can agree them to the monthly accruals during the year.",
      ),
      p("Theo"),
    ),
  ],
  body: [
    p(
      "Whitcombe Industrial Corp., a nonissuer, makes industrial pumps, and its fiscal year ends December 31. On January 1, Year 1, it issued bonds to finance a new plant. The assistant controller recorded Year 1 interest using a straight-line amortization schedule. It is now February, Year 2, and Whitcombe has not yet closed its books for Year 1 or issued its Year 1 financial statements.",
    ),
    p(
      "Using the information in the exhibits, complete the table below by the effective interest method. Round each amount to the nearest dollar, and compute each period's interest expense on the carrying amount at the start of the period, as rounded. Enter whole numbers. Amounts for Year 2 assume that Whitcombe makes every payment when due.",
    ),
    grid("effective", [560, 260], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Interest expense, six months ended June 30, Year 1"),
        num(
          106017,
          "Interest expense is the carrying amount at the start of the period times the market rate at issue: $2,650,431 × 4% = $106,017. Its $16,017 excess over the $90,000 coupon ($3,000,000 × 6% × 6/12) amortizes the discount.",
        ),
      ],
      [
        cell("Interest expense, six months ended December 31, Year 1"),
        num(
          106658,
          "The carrying amount rises to $2,650,431 + $16,017 = $2,666,448, so interest expense is $2,666,448 × 4% = $106,658.",
        ),
      ],
      [
        cell("Carrying amount of the bonds, December 31, Year 1"),
        num(
          2683106,
          "$2,666,448 + ($106,658 - $90,000) = $2,683,106. The draft's $2,694,127 is too high, because straight-line amortization of a discount amortizes more in the early periods than the effective interest method does.",
        ),
      ],
      [
        cell("Interest expense, Year 2"),
        num(
          215341,
          "$2,683,106 × 4% = $107,324 for the first half, which raises the carrying amount to $2,700,430; $2,700,430 × 4% = $108,017 for the second half. $107,324 + $108,017 = $215,341. Expense rises each period, because the carrying amount of a discount bond grows toward face value.",
        ),
      ],
      [
        cell("Carrying amount of the bonds, December 31, Year 2"),
        num(2718447, "$2,700,430 + ($108,017 - $90,000) = $2,718,447."),
      ],
    ]),
    p("Prepare the journal entries described below."),
    ul(
      "To prepare an entry, select an account in the Account Name column and enter an amount in the Debit or the Credit column of the same line. Use only as many lines as the entry needs.",
      "Enter whole numbers.",
      "If no entry is required, check the No Entry Required box above the table.",
    ),
    p(
      "**1.** Prepare the entry, dated December 31, Year 1, that corrects Whitcombe's Year 1 accounts to the effective interest method. The entries in the draft schedule have been posted.",
    ),
    journal(
      "correction",
      BOND_ACCOUNTS,
      [dr("Discount on bonds payable", 11021), cr("Interest expense", 11021)],
      [
        "Year 1 interest expense by the effective interest method is $106,017 + $106,658 = $212,675. The draft recorded $223,696, which is $11,021 too much.",
        "The draft also amortized $43,696 of discount instead of $32,675 ($16,017 + $16,658), so $11,021 is restored to the discount account, and the carrying amount becomes $2,694,127 - $11,021 = $2,683,106. The books for Year 1 are still open, so the correction goes to interest expense, not to retained earnings.",
      ],
    ),
    p("**2.** Prepare the entry to record the interest payment on June 30, Year 2."),
    journal(
      "june-payment",
      BOND_ACCOUNTS,
      [dr("Interest expense", 107324), cr("Discount on bonds payable", 17324), cr("Cash", 90000)],
      [
        "Interest expense is the December 31, Year 1, carrying amount times 4%: $2,683,106 × 4% = $107,324.",
        "The cash paid is the coupon, $3,000,000 × 6% × 6/12 = $90,000, and the $17,324 difference amortizes the discount. Nothing is accrued, because the payment date is the end of the interest period.",
      ],
    ),
  ],
};

/* ---- TBS-FAR-00038: changes in the terms of debt ------------------------- */

const TREATMENTS = [
  "Extinguishment: remove the old debt and recognize a gain or loss",
  "Modification: keep the debt and apply a new effective interest rate",
  "Troubled debt restructuring by the debtor",
  "Not extinguished: the debt stays on the balance sheet unchanged",
];
const treatment = picker(TREATMENTS);

const debtChanges: TbsQuestion = {
  kind: "tbs",
  id: "TBS-FAR-00038",
  title: "Debt: extinguishment, modification against extinguishment, and troubled debt restructuring",
  blueprint: "II-H-1",
  skill: "Application",
  reference: "/far/liabilities/long-term-liabilities-and-bonds",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "ashcombe",
      "Ashcombe Debt Activity",
      fields(
        ["To:", "Fairlie & Voss LLP"],
        ["From:", "Controller, Ashcombe Manufacturing Co."],
        ["Date:", "October 15, Year 3"],
        ["Subject:", "Debt transactions in Year 3"],
      ),
      p(
        "Ashcombe is profitable, is in compliance with all of its debt covenants, and could borrow from other lenders at market rates. In Year 3 we entered into the following transactions:",
      ),
      ul(
        "**6% bonds.** $1,000,000 face amount was outstanding. On July 1, Year 3, immediately after paying interest and recording amortization, the unamortized premium on the bonds was $25,000 and the unamortized debt issue costs were $10,000. That day we bought $400,000 face amount of the bonds on the open market at 97 and retired them.",
        "**Series B debentures.** $500,000 face amount, with a carrying amount of $495,000. On September 30, Year 3, we placed $520,000 of U.S. Treasury securities in an irrevocable trust that will pay all remaining interest and principal on the debentures. The debenture holders have not released Ashcombe, which remains the primary obligor.",
        "**Term loans.** On January 1, Year 3, we amended our loans from Calder Point Bank and Ellery Trust Co. The terms are in the attached summary.",
      ),
    ),
    exhibit(
      "amendments",
      "Loan Amendment Summary",
      p("**Ashcombe Manufacturing Co.**\n**Term loans amended January 1, Year 3**"),
      table(
        ["Term", "Calder Point Bank", "Ellery Trust Co."],
        [
          ["Principal", "$2,000,000", "$1,500,000"],
          ["Issued", "At par, January 1, Year 1", "At par, January 1, Year 1"],
          ["Maturity (unchanged by the amendment)", "December 31, Year 7", "December 31, Year 6"],
          ["Interest, paid each December 31: before the amendment", "8%", "9%"],
          ["Interest, paid each December 31: after the amendment", "7%", "5%"],
          ["Fee paid by Ashcombe to the lender on January 1, Year 3", "$40,000", "$30,000"],
          ["Market rate on January 1, Year 3, for similar loans to borrowers like Ashcombe", "5%", "5%"],
        ],
        { widths: [null, 190, 190], align: ["left", "right", "right"] },
      ),
      p(
        "Both loans' carrying amounts equaled their principal on January 1, Year 3, after the Year 2 interest payments. Ashcombe paid no third-party costs for either amendment.",
      ),
    ),
    exhibit(
      "thistledown",
      "Thistledown Restructuring Agreement",
      p("**Thistledown Furniture Co. and Lakemoor Savings Bank**\n**Restructuring agreement dated December 31, Year 3 (summary)**"),
      p(
        "Thistledown has defaulted on its note payable to Lakemoor Savings Bank, and its auditors have expressed substantial doubt about its ability to continue as a going concern. At December 31, Year 3, the note's principal is $1,200,000, and accrued interest of $96,000 is unpaid. In the agreement, Lakemoor:",
      ),
      ul(
        "accepts delivery equipment, which Thistledown carries at $300,000 and whose fair value is $250,000, in partial settlement of the debt;",
        "forgives the $96,000 of accrued interest; and",
        "reduces the remaining principal to $800,000, due December 31, Year 6, with interest at 3% paid each December 31.",
      ),
      p("The market rate on December 31, Year 3, for loans to borrowers like Thistledown is 10%."),
    ),
    exhibit(
      "factors",
      "Present Value Factors",
      table(
        ["Rate and periods", "Present value of $1", "Present value of an ordinary annuity of $1"],
        [
          ["5%, 4 periods", "0.822702", "3.545951"],
          ["7%, 5 periods", "0.712986", "4.100197"],
          ["8%, 5 periods", "0.680583", "3.992710"],
          ["9%, 4 periods", "0.708425", "3.239720"],
          ["10%, 3 periods", "0.751315", "2.486852"],
        ],
        { widths: [null, 200, 300], align: ["left", "right", "right"] },
      ),
    ),
  ],
  body: [
    p(
      "You are a senior accountant at Fairlie & Voss LLP, which provides accounting advisory services to two nonissuers, Ashcombe Manufacturing Co. and Thistledown Furniture Co. Both have fiscal years ending December 31. During Year 3, each changed or settled debt as described in the exhibits, and each has asked how to account for what it did.",
    ),
    p(
      "**Part 1.** For each transaction in column A, select in column B how the client should account for it. " + ANY_TIMES,
    ),
    grid("treatment", [380, 440], [
      [head("Transaction"), head("Accounting")],
      [
        cell("Ashcombe: repurchase and retirement of $400,000 of its 6% bonds"),
        treatment(
          "Extinguishment: remove the old debt and recognize a gain or loss",
          "Buying back bonds pays the creditor, which extinguishes the liability. The bonds retired are removed with their share of the premium and issue costs, and the difference from the price paid is a gain or loss.",
        ),
      ],
      [
        cell("Ashcombe: amendment of the Calder Point Bank loan"),
        treatment(
          "Modification: keep the debt and apply a new effective interest rate",
          "Ashcombe is not in financial difficulty, so this is not a troubled debt restructuring. At the original 8% rate, the new cash flows, including the $40,000 fee paid to the lender, are worth $140,000 × 3.992710 + $2,000,000 × 0.680583 + $40,000 = $1,960,145, 2.0% less than the $2,000,000 present value of the old cash flows. The difference is under 10%, so the terms are not substantially different.",
        ),
      ],
      [
        cell("Ashcombe: amendment of the Ellery Trust Co. loan"),
        treatment(
          "Extinguishment: remove the old debt and recognize a gain or loss",
          "Not a troubled debt restructuring, because Ashcombe is not in financial difficulty. At the original 9% rate, the new cash flows with the $30,000 fee are worth $75,000 × 3.239720 + $1,500,000 × 0.708425 + $30,000 = $1,335,617, 11.0% less than the $1,500,000 present value of the old cash flows. A difference of 10% or more means the terms are substantially different, so the old note is extinguished.",
        ),
      ],
      [
        cell("Ashcombe: trust for the Series B debentures"),
        treatment(
          "Not extinguished: the debt stays on the balance sheet unchanged",
          "A liability is extinguished only when the debtor pays the creditor or is legally released as the primary obligor. In this in-substance defeasance neither happened, so the debentures stay at $495,000, the Treasury securities stay among Ashcombe's assets, and no gain or loss is recognized.",
        ),
      ],
      [
        cell("Thistledown: agreement with Lakemoor Savings Bank"),
        treatment(
          "Troubled debt restructuring by the debtor",
          "Thistledown is in default and faces substantial doubt about its ability to continue as a going concern, and the bank grants concessions it would not otherwise grant: it forgives interest and principal and cuts the rate to 3%. Financial difficulty and a concession together make a troubled debt restructuring.",
        ),
      ],
    ]),
    p(
      "**Part 2.** Complete the table below. Enter whole numbers. Enter a loss as a negative number, using a leading minus sign. If an amount is zero, enter a zero. Do not include any gain or loss on remeasuring an asset transferred to a creditor.",
    ),
    grid("amounts", [560, 260], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Gain or (loss) on Ashcombe's repurchase of its 6% bonds"),
        num(
          18000,
          "The issue's net carrying amount is $1,000,000 + $25,000 premium - $10,000 issue costs = $1,015,000. The bonds retired are 40% of the issue, so they carry $406,000. Ashcombe paid $400,000 × 97% = $388,000, a gain of $406,000 - $388,000 = $18,000.",
        ),
      ],
      [
        cell("Carrying amount of the Calder Point Bank loan immediately after the amendment"),
        num(
          1960000,
          "In a modification, the old carrying amount continues, and a fee paid to the lender is treated like a discount, amortized as an adjustment of interest expense by the interest method: $2,000,000 - $40,000 = $1,960,000. No gain or loss is recognized.",
        ),
      ],
      [
        cell("Gain or (loss) on the amendment of the Ellery Trust Co. loan"),
        num(
          -30000,
          "In an extinguishment, the old note is removed at its $1,500,000 carrying amount, and the new note is recorded at fair value. A note whose stated rate equals the 5% market rate is worth its $1,500,000 face amount. Fees paid to the lender are part of the gain or loss: $1,500,000 - ($1,500,000 + $30,000) = a $30,000 loss.",
        ),
      ],
      [
        cell("Gain on restructuring recognized by Thistledown"),
        num(
          174000,
          "The debt's carrying amount, with accrued interest, is $1,200,000 + $96,000 = $1,296,000. The equipment's $250,000 fair value reduces it to $1,046,000; the $50,000 loss on the equipment is a separate item. Undiscounted payments under the new terms are $800,000 + 3 × $24,000 = $872,000, less than $1,046,000, so the gain on restructuring is $174,000.",
        ),
      ],
      [
        cell("Carrying amount of Thistledown's restructured note, December 31, Year 3"),
        num(
          872000,
          "When the undiscounted future payments are less than the carrying amount, the debt is reduced to the total of those payments, $872,000. Every later payment reduces it, so no interest expense is recognized for the rest of the term. The 10% market rate is not used.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-FAR-00039: debt covenant compliance ----------------------------- */

const COMPLIANCE = ["In compliance", "Not in compliance", "Not tested at December 31, Year 2"];
const complies = picker(COMPLIANCE);

const covenantCompliance: TbsQuestion = {
  kind: "tbs",
  id: "TBS-FAR-00039",
  title: "Debt covenant compliance: ratios under the credit agreement's definitions",
  blueprint: "II-H-2",
  skill: "Application",
  reference: "/far/liabilities/long-term-liabilities-and-bonds",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "agreement",
      "Credit Agreement Excerpt",
      p(
        "**Credit Agreement between Prairie Ridge Bank and Garland Outdoor Equipment Inc., dated March 1, Year 1**\n**Section 7. Financial covenants**",
      ),
      p("The Borrower shall comply with each of the following, tested as of the last day of each fiscal year unless stated otherwise:"),
      ul(
        "**7.1 Current ratio.** A ratio of Current Assets to Current Liabilities of not less than 1.55 to 1.00. Current Assets excludes amounts due from officers, employees and affiliates. Current Liabilities includes all amounts outstanding under the Revolving Loan and the current portion of long-term debt.",
        "**7.2 Leverage.** A ratio of Total Liabilities to Tangible Net Worth of not more than 2.50 to 1.00. Tangible Net Worth means total stockholders' equity less goodwill, other intangible assets, and amounts due from officers, employees and affiliates.",
        "**7.3 Debt service coverage.** A ratio of EBITDA to Debt Service of not less than 2.00 to 1.00. EBITDA means net income plus interest expense, income tax expense, depreciation, amortization and noncash impairment losses, less gains on sales of property and equipment. Debt Service means interest expense plus scheduled principal payments of long-term debt made during the fiscal year; it excludes repayments of the Revolving Loan.",
        "**7.4 Minimum tangible net worth.** Tangible Net Worth of not less than $3,000,000, first tested as of December 31, Year 3.",
        "**7.5 Distributions.** Dividends declared in any fiscal year shall not exceed 50% of net income for that fiscal year.",
      ),
    ),
    exhibit(
      "statements",
      "Draft Financial Statements",
      p("**Garland Outdoor Equipment Inc.**\n**Balance sheet, December 31, Year 2**"),
      table(
        ["", "$"],
        [
          ["Cash", "410,000"],
          ["Accounts receivable, net", "1,260,000"],
          ["Inventories", "1,880,000"],
          ["Prepaid expenses", "90,000"],
          ["Due from officers", "160,000"],
          ["**Total current assets**", "**3,800,000**"],
          ["Property and equipment, net", "4,200,000"],
          ["Goodwill", "650,000"],
          ["Patents and trademarks, net", "350,000"],
          ["**Total assets**", "**9,000,000**"],
          ["Accounts payable", "980,000"],
          ["Accrued liabilities", "420,000"],
          ["Revolving loan", "600,000"],
          ["Current portion of long-term debt", "400,000"],
          ["**Total current liabilities**", "**2,400,000**"],
          ["Long-term debt, less current portion", "2,800,000"],
          ["Deferred income taxes", "300,000"],
          ["**Total liabilities**", "**5,500,000**"],
          ["Common stock", "500,000"],
          ["Additional paid-in capital", "1,200,000"],
          ["Retained earnings", "1,800,000"],
          ["**Total stockholders' equity**", "**3,500,000**"],
          ["**Total liabilities and stockholders' equity**", "**9,000,000**"],
        ],
        { widths: [null, 160], align: ["left", "right"] },
      ),
      p("**Income statement and retained earnings, year ended December 31, Year 2**"),
      table(
        ["", "$"],
        [
          ["Net sales", "14,200,000"],
          ["Cost of goods sold", "(10,100,000)"],
          ["**Gross profit**", "**4,100,000**"],
          ["Selling, general and administrative expenses", "(2,980,000)"],
          ["Impairment loss on equipment", "(150,000)"],
          ["Gain on sale of equipment", "80,000"],
          ["**Operating income**", "**1,050,000**"],
          ["Interest expense", "(250,000)"],
          ["**Income before income taxes**", "**800,000**"],
          ["Income tax expense", "(200,000)"],
          ["**Net income**", "**600,000**"],
          ["Retained earnings, January 1, Year 2", "1,520,000"],
          ["Dividends declared", "(320,000)"],
          ["**Retained earnings, December 31, Year 2**", "**1,800,000**"],
        ],
        { widths: [null, 160], align: ["left", "right"] },
      ),
    ),
    exhibit(
      "email",
      "Email from Chief Financial Officer",
      fields(
        ["From:", "Lena Okafor, Chief Financial Officer"],
        ["To:", "Financial reporting staff"],
        ["Sent:", "February 9, Year 3"],
        ["Subject:", "Year 2 compliance certificate for Prairie Ridge Bank"],
      ),
      p("The auditors have accepted the draft statements without adjustment. A few details the certificate needs:"),
      ul(
        "Depreciation for Year 2 was $540,000 and amortization of patents and trademarks was $60,000. Both are included in selling, general and administrative expenses.",
        "The impairment loss is a noncash write-down of idle equipment.",
        "We made the four scheduled principal payments on the term loan in Year 2, $100,000 each. We also repaid $300,000 of the revolving loan and drew $500,000 on it.",
        "The board declared dividends of $160,000 in June and $160,000 in December.",
        "The amount due from officers is a loan to our CEO, repayable in Year 3.",
        "Sales grew 8% over Year 1, and the bank's prime rate is now 7.5%.",
      ),
      p("Lena"),
    ),
  ],
  body: [
    p(
      "Garland Outdoor Equipment Inc., a nonissuer, has a term loan and a revolving loan from Prairie Ridge Bank, and its fiscal year ends December 31. With its Year 2 financial statements, Garland must deliver a certificate showing whether it complied with the financial covenants in its credit agreement. The chief financial officer has asked you to compute the covenant measures.",
    ),
    p("Using the information in the exhibits, enter EBITDA as the credit agreement defines it. Enter a whole number."),
    grid("ebitda", [560, 260], [
      [head("Item"), head("Amount ($)")],
      [
        cell("EBITDA for Year 2, as defined in Section 7.3"),
        num(
          1720000,
          "$600,000 net income + $250,000 interest expense + $200,000 income tax expense + $540,000 depreciation + $60,000 amortization + $150,000 noncash impairment loss - $80,000 gain on sale of equipment = $1,720,000. Leaving out the agreement's two adjustments gives $1,650,000.",
        ),
      ],
    ]),
    p("Complete the table below for each covenant in column A."),
    ul(
      "In column B, enter the measure the covenant tests, computed as the credit agreement defines it. Round ratios to two decimal places, such as 1.73. Enter dollar amounts as whole numbers.",
      "In column C, select whether Garland complies with the covenant at December 31, Year 2. " + ANY_TIMES,
    ),
    grid("covenants", [300, 250, 270], [
      [head("Covenant"), head("Measure (ratio or $)"), head("Compliance")],
      [
        cell("7.1 Current ratio (ratio)"),
        num(
          1.52,
          "Current Assets as defined exclude the $160,000 due from officers: ($3,800,000 - $160,000) ÷ $2,400,000 = 1.52. Current liabilities already include the revolving loan and the current portion of long-term debt. The ratio from the balance sheet as presented, 1.58, is not the agreement's measure.",
          decimals(2),
        ),
        complies(
          "Not in compliance",
          "1.52 is below the required 1.55. Using total current assets (1.58) would hide the violation, which is why compliance is measured with the agreement's definitions.",
        ),
      ],
      [
        cell("7.2 Total liabilities to tangible net worth (ratio)"),
        num(
          2.35,
          "Tangible Net Worth = $3,500,000 - $650,000 goodwill - $350,000 patents and trademarks - $160,000 due from officers = $2,340,000. $5,500,000 ÷ $2,340,000 = 2.35.",
          decimals(2),
        ),
        complies("In compliance", "2.35 does not exceed the 2.50 maximum."),
      ],
      [
        cell("7.3 Debt service coverage (ratio)"),
        num(
          2.65,
          "Debt Service is interest expense plus scheduled principal payments, without revolving loan repayments: $250,000 + 4 × $100,000 = $650,000. $1,720,000 ÷ $650,000 = 2.65. Adding the $300,000 of revolver repayments would give 1.81.",
          decimals(2),
        ),
        complies(
          "In compliance",
          "2.65 is above the 2.00 minimum. Including the revolving loan repayments, which the agreement excludes, would wrongly show a violation (1.81).",
        ),
      ],
      [
        cell("7.4 Minimum tangible net worth ($)"),
        num(
          2340000,
          "Tangible Net Worth, as defined in Section 7.2: $3,500,000 - $650,000 - $350,000 - $160,000 = $2,340,000.",
        ),
        complies(
          "Not tested at December 31, Year 2",
          "The $3,000,000 minimum is first tested as of December 31, Year 3. Although tangible net worth is below it now, the covenant does not apply at December 31, Year 2.",
        ),
      ],
      [
        cell("7.5 Distributions: largest dividend permitted for Year 2 ($)"),
        num(300000, "Dividends may not exceed 50% of net income for the year: 50% × $600,000 = $300,000."),
        complies(
          "Not in compliance",
          "Garland declared $160,000 + $160,000 = $320,000 of dividends in Year 2, $20,000 more than the $300,000 the covenant permits.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-FAR-00040: equity transactions ---------------------------------- */

const EQUITY_ACCOUNTS = [
  "Additional paid-in capital, common stock",
  "Additional paid-in capital, treasury stock",
  "Cash",
  "Common stock",
  "Common stock dividend distributable",
  "Dividends payable",
  "Gain on reissuance of treasury stock",
  "Land",
  "Loss on reissuance of treasury stock",
  "Retained earnings",
  "Stock issuance expense",
  "Treasury stock",
];

const equityTransactions: TbsQuestion = {
  kind: "tbs",
  id: "TBS-FAR-00040",
  title: "Equity transactions: issuance, treasury stock, stock dividend and stock split",
  blueprint: "II-I",
  skill: "Application",
  reference: "/far/equity/stockholders-equity",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "equity",
      "Stockholders' Equity, January 1, Year 2",
      p("**Larkfield Ceramics Corp.**\n**Stockholders' equity, January 1, Year 2**"),
      table(
        ["", "$"],
        [
          ["Common stock, $1 par; 3,000,000 shares authorized; 400,000 shares issued and outstanding", "400,000"],
          ["Additional paid-in capital, common stock", "5,600,000"],
          ["Retained earnings", "3,850,000"],
          ["**Total stockholders' equity**", "**9,850,000**"],
        ],
        { widths: [null, 160], align: ["left", "right"] },
      ),
      p("Larkfield had no treasury stock and no additional paid-in capital from treasury stock transactions at January 1, Year 2."),
    ),
    exhibit(
      "transfer-agent",
      "Transfer Agent Report",
      p("**Larkfield Ceramics Corp.**\n**Common stock transactions, Year 2, from the transfer agent's records**"),
      table(
        ["Date", "Transaction", "Shares", "Price and other information"],
        [
          [
            "Feb. 1",
            "Issued to the public through an underwriter",
            "50,000",
            "$18.00 per share. Larkfield paid $24,000 of underwriting and legal fees directly related to the issuance.",
          ],
          [
            "Mar. 15",
            "Issued to Belden Farms for a parcel of land next to the plant",
            "10,000",
            "Closing price that day $20.00, in an active market. An appraiser valued the land at $185,000.",
          ],
          ["May 1", "Reacquired from shareholders, held in treasury", "8,000", "$22.00 per share. Recorded correctly."],
          ["Jul. 10", "Reissued from treasury", "3,000", "$26.00 per share"],
          ["Sep. 5", "Reissued from treasury", "4,000", "$17.00 per share"],
          ["Dec. 1", "Stock dividend shares distributed", "See minutes", "Closing price that day $22.00"],
        ],
        { widths: [70, 230, 90, null], align: ["left", "left", "right", "left"] },
      ),
    ),
    exhibit(
      "minutes",
      "Board Minutes",
      p("**Larkfield Ceramics Corp.**\n**Minutes of the board of directors (excerpts), Year 2**"),
      p(
        "**November 1.** The board declared a 10% stock dividend on the common shares outstanding today, to be distributed on December 1 to shareholders of record on November 15. Treasury shares do not participate. The closing price of the common stock today was $24.00.",
      ),
      p(
        "**December 20.** The board approved a 2-for-1 split of the common stock, effective today, and an amendment to the charter that reduces the par value from $1.00 to $0.50 per share and doubles the authorized shares. The closing price before the split was $23.00.",
      ),
    ),
  ],
  body: [
    p(
      "Larkfield Ceramics Corp., a nonissuer, makes tile and tableware, and its fiscal year ends December 31. It accounts for treasury stock by the cost method. You are preparing the journal entries for Larkfield's Year 2 equity transactions.",
    ),
    p("Using the information in the exhibits, prepare the journal entries described below."),
    ul(
      "To prepare an entry, select an account in the Account Name column and enter an amount in the Debit or the Credit column of the same line. Use each account no more than once in an entry, and use only as many lines as the entry needs.",
      "Enter whole numbers.",
      "If no entry is required, check the No Entry Required box above the table.",
    ),
    p("**1.** Record the issuance of common stock to the public on February 1, Year 2."),
    journal(
      "public-issue",
      EQUITY_ACCOUNTS,
      [
        dr("Cash", 876000),
        cr("Common stock", 50000),
        cr("Additional paid-in capital, common stock", 826000),
      ],
      [
        "Common stock is credited for par, 50,000 × $1 = $50,000, and the rest of the net proceeds goes to additional paid-in capital.",
        "Direct costs of issuing stock reduce the proceeds rather than being expensed: $900,000 - $24,000 = $876,000 of cash, and $876,000 - $50,000 = $826,000 of additional paid-in capital.",
      ],
    ),
    p("**2.** Record the issuance of common stock to Belden Farms on March 15, Year 2."),
    journal(
      "land",
      EQUITY_ACCOUNTS,
      [dr("Land", 200000), cr("Common stock", 10000), cr("Additional paid-in capital, common stock", 190000)],
      [
        "Stock issued for property is recorded at the fair value of the stock issued or of the property received, whichever is more readily determinable. A price quoted in an active market is more reliable than an appraisal: 10,000 × $20 = $200,000.",
        "Common stock is credited for par, $10,000, and additional paid-in capital for the $190,000 excess. The $185,000 appraisal is not used.",
      ],
    ),
    p("**3.** Record the reissuance of treasury stock on July 10, Year 2."),
    journal(
      "reissue-above",
      EQUITY_ACCOUNTS,
      [
        dr("Cash", 78000),
        cr("Treasury stock", 66000),
        cr("Additional paid-in capital, treasury stock", 12000),
      ],
      [
        "Under the cost method, treasury stock is carried at its $22 reacquisition cost, so reissuing 3,000 shares removes 3,000 × $22 = $66,000 and brings in 3,000 × $26 = $78,000.",
        "The $12,000 excess of the price over cost is credited to additional paid-in capital from treasury stock. No gain is recognized on transactions in a company's own shares.",
      ],
    ),
    p("**4.** Record the reissuance of treasury stock on September 5, Year 2."),
    journal(
      "reissue-below",
      EQUITY_ACCOUNTS,
      [
        dr("Cash", 68000),
        dr("Additional paid-in capital, treasury stock", 12000),
        dr("Retained earnings", 8000),
        cr("Treasury stock", 88000),
      ],
      [
        "The 4,000 shares cost 4,000 × $22 = $88,000 and were reissued for 4,000 × $17 = $68,000, a $20,000 shortfall.",
        "The shortfall is charged first to additional paid-in capital from treasury stock, but only up to its $12,000 balance from the July reissuance, and the remaining $8,000 to retained earnings. No loss is reported in income.",
      ],
    ),
    p("**5.** Record the declaration of the stock dividend on November 1, Year 2."),
    journal(
      "stock-dividend",
      EQUITY_ACCOUNTS,
      [
        dr("Retained earnings", 1101600),
        cr("Common stock dividend distributable", 45900),
        cr("Additional paid-in capital, common stock", 1055700),
      ],
      [
        "Shares issued on November 1 are 400,000 + 50,000 + 10,000 = 460,000. The 1,000 still in treasury (8,000 - 3,000 - 4,000) do not participate, so 459,000 shares are outstanding, and the dividend is 10% × 459,000 = 45,900 shares.",
        "A stock dividend of less than 20% to 25% of the shares outstanding is recorded at the fair value of the shares on the declaration date: 45,900 × $24 = $1,101,600 from retained earnings. Par, $45,900, is credited to common stock dividend distributable, which is equity, not a liability, and the remaining $1,055,700 to additional paid-in capital.",
      ],
    ),
    p("**6.** Record the stock split on December 20, Year 2."),
    journal(
      "split",
      EQUITY_ACCOUNTS,
      "none",
      [
        "A stock split that reduces par value in proportion to the increase in the number of shares leaves total par value, and every account balance, unchanged. Only a memo entry is made, so no journal entry is required.",
      ],
    ),
    p(
      "**7.** Enter the amounts below as of December 31, Year 2, after all of the transactions above and the distribution of the stock dividend on December 1. Enter whole numbers.",
    ),
    grid("year-end", [560, 260], [
      [head("Item"), head("Amount")],
      [
        cell("Balance of the common stock account ($)"),
        num(
          505900,
          "$400,000 + $50,000 (February) + $10,000 (March) + $45,900 transferred from common stock dividend distributable on December 1 = $505,900. The split halves par and doubles the shares, so it does not change the balance.",
        ),
      ],
      [
        cell("Number of common shares outstanding"),
        num(
          1009800,
          "Before the split, 459,000 + 45,900 = 504,900 shares were outstanding, and the 2-for-1 split doubles them to 1,009,800. Treasury shares are issued but not outstanding, so they are not counted.",
        ),
      ],
    ]),
  ],
};

export const simulations: TbsQuestion[] = [
  equitySecurities,
  equityMethod,
  heldToMaturity,
  intangiblesMemo,
  assetRetirement,
  accruedLiabilities,
  bondsPayable,
  debtChanges,
  covenantCompliance,
  equityTransactions,
];
