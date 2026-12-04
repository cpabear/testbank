import type { McqQuestion } from "~/exam/types";
import { choices, p, table } from "../build";

/**
 * TCP Area II: Entity Tax Compliance (30-40% of the section). Written for
 * this project. Tax law: the Internal Revenue Code as amended by H.R. 1
 * (P.L. 119-21), testable in TCP since July 1, 2026.
 */
const ccorp = "/tcp/entity-tax-compliance/c-corporations";
const consolidated = "/tcp/entity-tax-compliance/consolidated-returns";
const scorp = "/tcp/entity-tax-compliance/s-corporations";
const pship = "/tcp/entity-tax-compliance/partnerships";
const basisReview = "/tcp/entity-tax-compliance/reviewing-basis-schedules";
const trusts = "/tcp/entity-tax-compliance/trusts";
const exempt = "/tcp/entity-tax-compliance/tax-exempt-organizations";

export const tcpArea2: McqQuestion[] = [
  // A.1 C corporations: net operating losses and capital losses
  {
    id: "tcp-nol-computation-drd",
    blueprint: "II-A-1",
    skill: "Application",
    reference: ccorp,
    stem: [
      p("Ridgeline Tooling Corp., a calendar-year C corporation, reports the following for 2026:"),
      table(
        ["Gross income from operations", "$500,000"],
        ["Dividends from a domestic corporation in which Ridgeline owns 25% of the stock", "$80,000"],
        ["Operating expenses", "$600,000"],
        ["Cash contributions to public charities", "$10,000"],
      ),
      p("What is Ridgeline's net operating loss for 2026?"),
    ],
    choices: choices("$20,000", "$30,000", "$72,000", "$82,000"),
    answer: "C",
    explanation:
      "Taxable income before special deductions is $500,000 + $80,000 - $600,000 = $(20,000). The charitable deduction is limited to 10% of taxable income figured before it, so none is allowed and the $10,000 carries forward (IRC §170(b)(2), (d)(2)). The 65% dividends-received deduction ($52,000) is not limited to taxable income when it creates or increases an NOL (§246(b)(2)), so the NOL is $72,000. $20,000 omits the DRD, $30,000 deducts the gifts instead, and $82,000 deducts both.",
  },
  {
    id: "tcp-corporate-capital-loss-carryback",
    blueprint: "II-A-1",
    skill: "Application",
    reference: ccorp,
    stem: [
      p("Haverford Instruments Inc., a C corporation, has a $60,000 net capital loss for 2026. It reported net capital gains of $15,000 in 2023, $0 in 2024, and $25,000 in 2025, and no other loss has been carried back to those years."),
      p("What capital loss carryforward does Haverford have to 2027?"),
    ],
    choices: choices("$20,000", "$35,000", "$45,000", "$57,000"),
    answer: "A",
    explanation:
      "A corporation cannot deduct a net capital loss against ordinary income. It carries the loss back three years, earliest year first, and then forward five years as a short-term capital loss (IRC §1211(a), §1212(a)). The loss absorbs the $15,000 of 2023 gains and the $25,000 of 2025 gains, leaving $20,000 to carry forward. $35,000 carries back only to 2025, $45,000 only to 2023, and $57,000 applies the $3,000 deduction allowed to individuals.",
  },
  {
    id: "tcp-section-382-limitation",
    blueprint: "II-A-1",
    skill: "Application",
    reference: ccorp,
    stem: [
      p("On December 31, 2025, an investor group bought 70% of the stock of Brightwater Analytics Corp. from its founders, an ownership change under IRC §382. Brightwater's stock was worth $6,000,000 immediately before the change, and the applicable long-term tax-exempt rate was 3.2%. Brightwater has a $2,500,000 net operating loss carryforward from 2023 and 2024, and it continues its historic business."),
      p("For 2026, Brightwater has $400,000 of taxable income before any NOL deduction and no recognized built-in gains. What is its 2026 NOL deduction?"),
    ],
    choices: choices("$80,000", "$192,000", "$320,000", "$400,000"),
    answer: "B",
    explanation:
      "The annual §382 limitation is the value of the loss corporation's stock immediately before the ownership change times the long-term tax-exempt rate: $6,000,000 × 3.2% = $192,000. That is lower than the 80%-of-taxable-income limit on post-2017 NOLs ($320,000, IRC §172(a)), so the deduction is $192,000 and the rest carries forward. $320,000 ignores §382.",
  },

  // A.2 C corporations: transactions with shareholders
  {
    id: "tcp-section-351-boot",
    blueprint: "II-A-2",
    skill: "Application",
    reference: ccorp,
    stem: [
      p("Marlowe transfers equipment with an adjusted basis of $70,000 and a fair market value of $120,000 to Aldergrove Corp. in exchange for Aldergrove stock worth $95,000 and $25,000 of cash. Immediately afterward, Marlowe owns 85% of Aldergrove's only class of stock. The equipment is not subject to any liability."),
      p("What gain does Marlowe recognize, and what is Aldergrove's basis in the equipment?"),
    ],
    choices: choices(
      "No gain; $70,000.",
      "$25,000 gain; $45,000.",
      "$25,000 gain; $70,000.",
      "$25,000 gain; $95,000.",
    ),
    answer: "D",
    explanation:
      "Marlowe meets the 80% control test (IRC §351(a)), so of his $50,000 realized gain he recognizes only the $25,000 of cash boot (§351(b)). Aldergrove takes the equipment at Marlowe's basis plus the gain he recognized: $70,000 + $25,000 = $95,000 (§362(a)). Marlowe's stock basis is $70,000 - $25,000 cash + $25,000 gain = $70,000 (§358), which is the figure in the third choice.",
  },
  {
    id: "tcp-property-distribution-liability",
    blueprint: "II-A-2",
    skill: "Application",
    reference: ccorp,
    stem: [
      p("Thornbury Corp., which has ample current earnings and profits, distributes land to its sole shareholder, Elsbeth. The land has an adjusted basis of $60,000 and a fair market value of $150,000, and Elsbeth assumes the $40,000 mortgage on it."),
      p("What are Elsbeth's dividend, her basis in the land, and Thornbury's recognized gain?"),
    ],
    choices: choices(
      "Dividend $20,000; basis $60,000; gain $0.",
      "Dividend $110,000; basis $110,000; gain $90,000.",
      "Dividend $110,000; basis $150,000; gain $50,000.",
      "Dividend $110,000; basis $150,000; gain $90,000.",
    ),
    answer: "D",
    explanation:
      "A corporation recognizes gain on distributing appreciated property as if it sold the property at FMV: $150,000 - $60,000 = $90,000 (IRC §311(b)). The liability does not reduce that gain. The shareholder's distribution is the FMV less the liability she assumes, $110,000, a dividend to the extent of E&P (§301(b)(2)), and her basis in the land is its $150,000 FMV (§301(d)).",
  },
  {
    id: "tcp-distribution-in-excess-of-ep",
    blueprint: "II-A-2",
    skill: "Application",
    reference: ccorp,
    stem: [
      p("Stonemere Inc., a calendar-year C corporation, had an accumulated E&P deficit of $50,000 on January 1, 2026, and has current E&P of $30,000 for 2026. On December 31, 2026, it distributes $70,000 of cash to Hollis, its sole shareholder, whose stock basis is $25,000."),
      p("How should Hollis treat the distribution?"),
    ],
    choices: choices(
      "No dividend, a $25,000 return of capital, and a $45,000 capital gain.",
      "A $30,000 dividend, a $25,000 return of capital, and a $15,000 capital gain.",
      "A $30,000 dividend and a $40,000 return of capital, with no gain.",
      "A $70,000 dividend.",
    ),
    answer: "B",
    explanation:
      "Distributions are dividends to the extent of current E&P, even if accumulated E&P is negative (IRC §316(a)(2)), so $30,000 is a dividend. The remaining $40,000 is a tax-free return of capital up to Hollis's $25,000 basis, and the $15,000 excess is capital gain (§301(c)(2), (3)). Netting the current E&P against the deficit produces the first choice, which is wrong.",
  },
  {
    id: "tcp-c-corp-complete-liquidation",
    blueprint: "II-A-2",
    skill: "Application",
    reference: ccorp,
    stem: [
      p("Fairhaven Corp., a C corporation, adopts a plan of complete liquidation in 2026. After paying all its liabilities, including the tax on the liquidation, from its cash, it distributes its remaining assets to its sole shareholder, Odell, whose stock basis is $120,000:"),
      table(
        ["Land", "Adjusted basis $150,000; FMV $400,000"],
        ["Equipment, bought from an unrelated dealer in 2019", "Adjusted basis $90,000; FMV $60,000"],
      ),
      p("What are Fairhaven's net recognized gain and Odell's recognized gain?"),
    ],
    choices: choices(
      "Fairhaven $220,000; Odell $120,000.",
      "Fairhaven $220,000; Odell $340,000.",
      "Fairhaven $250,000; Odell $120,000.",
      "Fairhaven $250,000; Odell $340,000.",
    ),
    answer: "B",
    explanation:
      "In a complete liquidation the corporation recognizes gain and loss as if it sold each asset at FMV (IRC §336(a)): a $250,000 gain on the land and a $30,000 loss on the equipment, net $220,000. The related-party loss limits of §336(d)(1) do not apply because the distribution is pro rata and the equipment was bought from an unrelated party long ago. Odell treats the liquidation as a sale of his stock (§331): $460,000 received less his $120,000 basis is a $340,000 gain. $120,000 uses the corporation's asset bases instead of FMV.",
  },
  {
    id: "tcp-shareholder-loan-imputed-interest",
    blueprint: "II-A-2",
    skill: "Analysis",
    reference: ccorp,
    stem: [
      p("On January 1, 2026, Quarry Hill Corp., which has ample E&P, lent $300,000 interest-free on a demand note to Corin, its sole shareholder. Corin is not an employee, and he used the money for personal expenses; the loan is not secured by his home. The loan was outstanding all year, and the blended annual applicable federal rate for 2026 is 4%."),
      p("Which statement describes the 2026 federal income tax effects of the loan?"),
    ],
    choices: choices(
      "Quarry Hill has $12,000 of interest income and no deduction; Corin has a $12,000 dividend and $12,000 of nondeductible personal interest.",
      "Quarry Hill has $12,000 of interest income and a $12,000 compensation deduction; Corin has $12,000 of wages and a $12,000 interest deduction.",
      "Neither party reports anything, because no interest is actually paid and the loan can be called at any time.",
      "Quarry Hill has $12,000 of interest income and a $12,000 dividends-paid deduction, so its taxable income does not change.",
    ),
    answer: "A",
    explanation:
      "A below-market loan from a corporation to a shareholder is recast under IRC §7872: forgone interest of $300,000 × 4% = $12,000 is treated as a dividend paid to Corin and paid back by him as interest. Quarry Hill reports the interest, and dividends are not deductible. Corin reports the dividend, and his deemed interest payment is nondeductible personal interest (§163(h)). Compensation treatment applies only to loans between employer and employee.",
  },

  // A.3 C corporations: consolidated returns
  {
    id: "tcp-affiliated-group-eligibility",
    blueprint: "II-A-3",
    skill: "Remembering and Understanding",
    reference: consolidated,
    stem: [
      p("Pinecrest Holdings Inc., a domestic C corporation, plans to file a consolidated return. Which of the following corporations can be included in its affiliated group?"),
    ],
    choices: choices(
      "Arden Corp., a domestic corporation in which Pinecrest owns stock with 85% of the voting power but only 78% of the total value.",
      "Pinecrest Ireland Ltd., a wholly owned subsidiary organized under Irish law.",
      "Birch Corp., a domestic corporation wholly owned by the individual who owns 90% of Pinecrest.",
      "Cedar Corp., a domestic corporation owned 55% by Pinecrest and 30% by Pinecrest's wholly owned domestic subsidiary.",
    ),
    answer: "D",
    explanation:
      "An affiliated group needs a common parent that owns stock with at least 80% of the vote and 80% of the value of at least one includible corporation, and members of the group must own that much of each other member (IRC §1504(a)). Pinecrest and its subsidiary together own 85% of Cedar. Arden fails the value test, foreign corporations are not includible corporations (§1504(b)(3)), and corporations owned by a common individual have no common corporate parent.",
  },
  {
    id: "tcp-consolidated-intercompany-inventory",
    blueprint: "II-A-3",
    skill: "Analysis",
    reference: consolidated,
    stem: [
      p("Parent Co. and its wholly owned subsidiary, Sub Co., file a consolidated return for 2026. During 2026, Parent sold inventory that cost $90,000 to Sub for $150,000. By year-end, Sub had resold 70% of that inventory to unrelated customers and still held the rest."),
      p("Parent's separate taxable income is $700,000, including its full $60,000 profit on the sale to Sub, and Sub's separate taxable income is $200,000. A staff accountant's draft eliminates the entire $60,000 intercompany profit. What is the correct 2026 consolidated taxable income?"),
    ],
    choices: choices("$840,000", "$858,000", "$882,000", "$900,000"),
    answer: "C",
    explanation:
      "Under the intercompany transaction rules (Reg. §1.1502-13), Parent's gain is deferred until Sub sells the goods outside the group. Sub has sold 70%, so $42,000 of the profit is taken into account and only the $18,000 on the inventory Sub still holds is deferred: $700,000 + $200,000 - $18,000 = $882,000. The draft's $840,000 defers profit on goods already sold, $858,000 defers 70% instead of 30%, and $900,000 defers nothing.",
  },
  {
    id: "tcp-consolidated-intercompany-land",
    blueprint: "II-A-3",
    skill: "Application",
    reference: consolidated,
    stem: [
      p("Harlow Corp. and its wholly owned subsidiary, Vance Corp., file consolidated returns. In 2025, Harlow sold investment land with a basis of $200,000 to Vance for $260,000. In 2026, Vance sold the land to an unrelated buyer for $240,000."),
      p("What net gain or loss from the land is included in consolidated taxable income for 2026?"),
    ],
    choices: choices("$(20,000)", "$0", "$40,000", "$60,000"),
    answer: "C",
    explanation:
      "Harlow's $60,000 intercompany gain was deferred in 2025. When Vance sells the land outside the group in 2026, Vance recognizes a $20,000 loss ($240,000 - $260,000), and Harlow's deferred $60,000 gain is taken into account in the same year (Reg. §1.1502-13). The net result is a $40,000 gain, the same as if the group had sold land costing $200,000 for $240,000.",
  },

  // A.4 C corporations: international tax
  {
    id: "tcp-income-sourcing-royalty",
    blueprint: "II-A-4",
    skill: "Remembering and Understanding",
    reference: ccorp,
    stem: [
      p("Under the U.S. source rules, which of the following items received by a U.S. corporation is foreign-source income?"),
    ],
    choices: choices(
      "Royalties for the right to use a patent in Germany.",
      "Interest on bonds issued by a U.S. corporation.",
      "Dividends from a U.S. corporation that earns most of its income abroad.",
      "Gain on inventory bought in Canada and sold with title passing to the buyer in the United States.",
    ),
    answer: "A",
    explanation:
      "Royalties are sourced where the property is used (IRC §861(a)(4), §862(a)(4)), so royalties for a patent used in Germany are foreign-source income. Interest and dividends paid by U.S. corporations are U.S.-source (§861(a)(1), (2)), and gain on purchased inventory is sourced where title passes (§861(a)(6)).",
  },
  {
    id: "tcp-foreign-tax-credit-limitation",
    blueprint: "II-A-4",
    skill: "Application",
    reference: ccorp,
    stem: [
      p("Westvale Corp. has 2026 taxable income of $2,000,000: $1,200,000 from U.S. sources and $800,000 of foreign-source general category income, on which it paid $200,000 of foreign income tax. Its U.S. tax before credits is computed at 21%."),
      p("What foreign tax credit may Westvale claim for 2026?"),
    ],
    choices: choices("$32,000", "$168,000", "$200,000", "$252,000"),
    answer: "B",
    explanation:
      "The credit is limited to U.S. tax × foreign-source taxable income / worldwide taxable income (IRC §904(a)): $420,000 × $800,000 / $2,000,000 = $168,000. The $32,000 of excess foreign tax may be carried back 1 year and forward 10 years (§904(c)). $252,000 is the U.S. tax on the U.S.-source income.",
  },
  {
    id: "tcp-ncti-inclusion",
    blueprint: "II-A-4",
    skill: "Application",
    reference: ccorp,
    stem: [
      p("Larkspur Inc., a domestic C corporation, owns 100% of Larkspur BV, a controlled foreign corporation. For 2026, Larkspur BV has $2,000,000 of tested income, pays no foreign income tax, has no subpart F income, and makes no distributions. Larkspur Inc. has ample taxable income from its U.S. operations, and both use the calendar year."),
      p("How much U.S. income tax does Larkspur Inc. owe for 2026 because of Larkspur BV's income?"),
    ],
    choices: choices("$0", "$210,000", "$252,000", "$420,000"),
    answer: "C",
    explanation:
      "Larkspur Inc. includes $2,000,000 of net CFC tested income (NCTI) under IRC §951A. For tax years beginning after 2025, H.R. 1 eliminated the deemed tangible income return and set the §250 deduction for NCTI at 40%, so the tax is 21% × ($2,000,000 - $800,000) = $252,000. $210,000 uses the former 50% deduction, $420,000 omits the deduction, and $0 treats the income as deferred until it is distributed.",
  },

  // B.1 S corporations: basis
  {
    id: "tcp-s-stock-basis-ordering",
    blueprint: "II-B-1",
    skill: "Analysis",
    reference: basisReview,
    stem: [
      p("Imre is the sole shareholder of Thessaly Corp., an S corporation, and has made no loans to it. His stock basis on January 1, 2026, is $18,000. Thessaly's 2026 items are:"),
      table(
        ["Long-term capital gain", "$6,000"],
        ["Tax-exempt interest", "$2,000"],
        ["Cash distribution to Imre", "$12,000"],
        ["Nondeductible fines", "$1,000"],
        ["Ordinary business loss", "$20,000"],
      ),
      p("A draft basis schedule deducts the full $20,000 loss. How much of the loss may Imre deduct for 2026?"),
    ],
    choices: choices("$7,000", "$13,000", "$14,000", "$20,000"),
    answer: "B",
    explanation:
      "Stock basis is adjusted in a set order (IRC §1367; Reg. §1.1367-1(f)): income items first ($18,000 + $6,000 + $2,000 = $26,000), then distributions ($14,000), then nondeductible expenses ($13,000), and losses last. Imre deducts $13,000 and carries $7,000 forward (§1366(d)). $14,000 skips the nondeductible fines, and $20,000 applies the loss before the distribution.",
  },
  {
    id: "tcp-s-debt-basis-guarantee",
    blueprint: "II-B-1",
    skill: "Analysis",
    reference: basisReview,
    stem: [
      p("At the start of 2026, Delacroix owns all the stock of Ferncliff Inc., an S corporation, with a stock basis of $10,000. She has lent Ferncliff $15,000 directly, and she has personally guaranteed a $50,000 bank loan to Ferncliff on which she has made no payments."),
      p("Ferncliff has a $40,000 ordinary loss for 2026 and no other items. Her draft basis schedule adds the guaranteed loan to her debt basis and deducts the full loss. How much of the loss may Delacroix deduct for 2026?"),
    ],
    choices: choices("$10,000", "$15,000", "$25,000", "$40,000"),
    answer: "C",
    explanation:
      "An S shareholder may deduct losses up to her stock basis plus her basis in debt the corporation owes directly to her (IRC §1366(d)(1)): $10,000 + $15,000 = $25,000. Guaranteeing a third-party loan creates no debt basis until she actually pays on the guarantee (Reg. §1.1366-2(a)(2)). The other $15,000 is suspended and carries forward.",
  },
  {
    id: "tcp-s-debt-basis-repayment",
    blueprint: "II-B-1",
    skill: "Analysis",
    reference: basisReview,
    stem: [
      p("Ottilie owns all the stock of Marchbank Inc., an S corporation, and holds Marchbank's $24,000 written note. Losses in earlier years reduced her stock basis to zero and her basis in the note to $6,000."),
      p("In 2026, Marchbank has no income, gain, loss, or deduction, and it repays $12,000 of the note's principal. How much gain must Ottilie recognize on the repayment?"),
    ],
    choices: choices("$3,000", "$6,000", "$9,000", "$12,000"),
    answer: "C",
    explanation:
      "When debt basis has been reduced by losses and is not restored before a repayment, each payment is partly a recovery of basis and partly gain, in the ratio of basis to face amount (Reg. §1.1367-2): $12,000 × $6,000 / $24,000 = $3,000 of basis recovered, and $9,000 of gain. Because the debt is a written note, the gain is capital gain. $6,000 recovers all the remaining basis first.",
  },

  // B.2 S corporations: transactions with shareholders
  {
    id: "tcp-s-property-distribution",
    blueprint: "II-B-2",
    skill: "Application",
    reference: scorp,
    stem: [
      p("Linnea is the sole shareholder of Quillon Inc., which has always been an S corporation. Her stock basis is $25,000 at the start of 2026. Quillon's only 2026 transaction is distributing to Linnea equipment with an adjusted basis of $20,000 and a fair market value of $50,000; all the built-in gain is depreciation recapture."),
      p("What is Linnea's 2026 income, and what is her stock basis at the end of 2026?"),
    ],
    choices: choices(
      "No ordinary income and a $25,000 capital gain; ending basis $0.",
      "No income; ending basis $5,000.",
      "$30,000 of ordinary income and a $25,000 capital gain; ending basis $0.",
      "$30,000 of ordinary income; ending basis $5,000.",
    ),
    answer: "D",
    explanation:
      "Quillon recognizes a $30,000 gain on distributing appreciated property (IRC §311(b)), ordinary under §1245, and the gain passes through to Linnea (§1366). Income adjustments are made before distributions (§1368(d)), so her basis rises to $55,000 and the $50,000 distribution reduces it to $5,000 with no further gain. She takes a $50,000 basis in the equipment (§301(d)).",
  },
  {
    id: "tcp-s-complete-liquidation",
    blueprint: "II-B-2",
    skill: "Application",
    reference: scorp,
    stem: [
      p("Rowanmere Inc. has been an S corporation since its formation. Its sole shareholder, Basil, has a stock basis of $90,000. In complete liquidation in 2026, Rowanmere distributes to Basil $40,000 of cash and land it has held as an investment for six years, with an adjusted basis of $110,000 and an FMV of $260,000."),
      p("What gain does Basil recognize on the surrender of his stock?"),
    ],
    choices: choices("$60,000", "$150,000", "$210,000", "$300,000"),
    answer: "A",
    explanation:
      "Rowanmere recognizes a $150,000 gain on distributing the land (IRC §336(a)), which passes through to Basil and raises his stock basis to $240,000. He then recognizes $300,000 - $240,000 = $60,000 of capital gain on the stock (§331). His total gain is still $210,000, but $150,000 of it is the passed-through corporate gain; $210,000 ignores the basis increase. There is no built-in gains tax because Rowanmere was never a C corporation.",
  },
  {
    id: "tcp-s-income-allocation-sale",
    blueprint: "II-B-2",
    skill: "Application",
    reference: scorp,
    stem: [
      p("Calloway Inc., a calendar-year S corporation, has $730,000 of ordinary business income for 2026. Harriet, who owned 60% of the stock, sold all her shares to Ignatius on April 30, 2026. Calloway does not elect to close its books."),
      p("How much of Calloway's 2026 ordinary income is allocated to Harriet?"),
    ],
    choices: choices("$144,000", "$146,000", "$294,000", "$438,000"),
    answer: "A",
    explanation:
      "Without an election to close the books, income is allocated per share per day (IRC §1377(a)(1)), and the seller is treated as owning the shares on the day of the sale (Reg. §1.1377-1(a)(2)(ii)). $730,000 / 365 = $2,000 a day × 120 days (January 1 through April 30) × 60% = $144,000. $146,000 allocates by months, $294,000 is Ignatius's share, and $438,000 gives Harriet the whole year.",
  },

  // C.1 Partnerships: basis
  {
    id: "tcp-partner-basis-mortgaged-property",
    blueprint: "II-C-1",
    skill: "Application",
    reference: pship,
    stem: [
      p("Tamsin contributes land with an adjusted basis of $150,000 and an FMV of $400,000 to the Ashgrove Partnership for a 40% interest. The partnership assumes the $180,000 recourse mortgage on the land, and the partners share recourse liabilities in proportion to their 40% and 60% interests."),
      p("What is Tamsin's basis in her partnership interest?"),
    ],
    choices: choices("$0", "$42,000", "$150,000", "$222,000"),
    answer: "B",
    explanation:
      "Her basis starts at her $150,000 basis in the land (IRC §722). The partnership's assumption of the mortgage is a deemed cash distribution of $180,000, offset by a deemed contribution for her 40% share, $72,000 (§752(a), (b)), a net decrease of $108,000. Her basis is $42,000, and because the net decrease does not exceed her basis she recognizes no gain. $222,000 ignores the relief from the full mortgage.",
  },
  {
    id: "tcp-partner-basis-liabilities-allocation",
    blueprint: "II-C-1",
    skill: "Analysis",
    reference: pship,
    stem: [
      p("Brackenridge LP has one general partner, Galen, and one limited partner, Wynne, who share profits and losses equally. At the end of 2026 it owes the following. Assume nonrecourse liabilities are shared in the profit ratio."),
      table(
        ["Bank loan, recourse; Galen bears all the economic risk of loss", "$200,000"],
        ["Mortgage from an unrelated lender, nonrecourse", "$120,000"],
        ["Unsecured loan from Wynne to the partnership", "$30,000"],
      ),
      p("Galen's draft basis schedule includes $175,000 of partnership liabilities, half of each one. What amount should it include?"),
    ],
    choices: choices("$160,000", "$175,000", "$200,000", "$260,000"),
    answer: "D",
    explanation:
      "Recourse liabilities go to the partner who bears the economic risk of loss (Reg. §1.752-2), so all $200,000 goes to Galen. Wynne bears the risk of loss on her own loan, so its $30,000 is allocated to her. The nonrecourse mortgage is shared in the profit ratio (Reg. §1.752-3), giving Galen $60,000, for a total of $260,000. The draft's $175,000 splits every liability equally, $160,000 splits the recourse loan and the mortgage equally, and $200,000 omits the mortgage.",
  },
  {
    id: "tcp-partner-basis-schedule-review",
    blueprint: "II-C-1",
    skill: "Analysis",
    reference: basisReview,
    stem: [
      p("Ingram is a general partner in Harbor Point Partners. A draft schedule of his 2026 outside basis shows these items:"),
      table(
        ["Basis on January 1, 2026, including a $20,000 share of partnership liabilities", "$50,000"],
        ["Share of ordinary loss, after the guaranteed payment is deducted", "$(35,000)"],
        ["Share of tax-exempt interest", "$2,000"],
        ["Cash distributions", "$(10,000)"],
        ["Guaranteed payment for services", "$24,000"],
        ["Share of partnership liabilities on December 31, 2026", "$12,000"],
      ),
      p("What are Ingram's deductible 2026 loss and his basis at December 31, 2026?"),
    ],
    choices: choices(
      "$34,000 deductible; ending basis $0.",
      "$35,000 deductible; ending basis $7,000.",
      "$35,000 deductible; ending basis $23,000.",
      "$35,000 deductible; ending basis $31,000.",
    ),
    answer: "A",
    explanation:
      "Increases come first: $50,000 + $2,000 = $52,000. Distributions come next, including the $8,000 decrease in his share of liabilities, which is a deemed cash distribution (IRC §752(b)): $52,000 - $18,000 = $34,000. The loss is limited to that basis (§704(d)), so $34,000 is deductible, $1,000 is suspended, and his ending basis is $0. A guaranteed payment is income to Ingram but does not change his basis (§707(c)). $7,000 ignores the liability decrease, and $23,000 and $31,000 add the guaranteed payment.",
  },

  // C.2 Partnerships: elections
  {
    id: "tcp-partnership-required-tax-year",
    blueprint: "II-C-2",
    skill: "Remembering and Understanding",
    reference: pship,
    stem: [
      p("Mossbank Partners has three partners: Alder Corp., with a 40% interest and a June 30 year-end; Birchfield Corp., with a 15% interest and a June 30 year-end; and Coralie, an individual with a 45% interest who uses the calendar year. Mossbank has no business purpose for another year and makes no §444 election."),
      p("Which tax year must Mossbank use?"),
    ],
    choices: choices(
      "June 30, the tax year of the partners that together own a majority interest.",
      "December 31, the tax year of the partner with the largest interest.",
      "The tax year that results in the least aggregate deferral of income.",
      "Any tax year it chooses, because no single partner owns more than 50%.",
    ),
    answer: "A",
    explanation:
      "A partnership must first use the majority interest tax year, the year of partners that together own more than 50% of profits and capital (IRC §706(b)(1)(B)(i)). Alder and Birchfield own 55% and both use June 30. The principal-partner test and then the least-aggregate-deferral test apply only when there is no majority interest tax year.",
  },
  {
    id: "tcp-section-734b-adjustment",
    blueprint: "II-C-2",
    skill: "Application",
    reference: pship,
    stem: [
      p("Larchmont LLC, taxed as a partnership, has a §754 election in effect. In liquidation of Pemberton's entire interest, it distributes to him only land with an inside basis of $90,000 and an FMV of $75,000. Pemberton's outside basis is $60,000. Larchmont's remaining assets are capital assets and §1231 property."),
      p("What basis adjustment does Larchmont make to its remaining property?"),
    ],
    choices: choices(
      "A $30,000 decrease.",
      "No adjustment.",
      "A $30,000 increase.",
      "A $60,000 increase.",
    ),
    answer: "C",
    explanation:
      "Pemberton takes the land at his $60,000 outside basis (IRC §732(b)), $30,000 less than the partnership's basis, and recognizes no gain or loss. With a §754 election, the partnership increases the basis of its remaining property by that $30,000 (§734(b)(1)(B)), so the basis is not lost. A decrease applies only when the distributee recognizes a loss or takes a basis higher than the partnership's.",
  },

  // C.3 Partnerships: transactions with partners
  {
    id: "tcp-guaranteed-payment-allocation",
    blueprint: "II-C-3",
    skill: "Application",
    reference: pship,
    stem: [
      p("Rosewall Partners pays Elian, a 30% partner, a $90,000 guaranteed payment for services in 2026. Before deducting the guaranteed payment, Rosewall has $250,000 of ordinary business income."),
      p("What total ordinary income does Elian report from Rosewall for 2026?"),
    ],
    choices: choices("$48,000", "$75,000", "$90,000", "$138,000"),
    answer: "D",
    explanation:
      "The guaranteed payment is deductible by the partnership in computing its ordinary income (IRC §707(c)), leaving $160,000, of which Elian's 30% share is $48,000. He also reports the $90,000 guaranteed payment, for $138,000 in total. $48,000 and $90,000 each omit one part, and $75,000 ignores the guaranteed payment entirely.",
  },
  {
    id: "tcp-partnership-current-distribution",
    blueprint: "II-C-3",
    skill: "Application",
    reference: pship,
    stem: [
      p("Dashiell's basis in his interest in Northgate Partners is $45,000. In a current (nonliquidating) distribution, he receives $15,000 of cash, inventory with an inside basis of $12,000 and an FMV of $20,000, and land with an inside basis of $40,000 and an FMV of $50,000. No liabilities change, and §751(b) does not apply."),
      p("What is Dashiell's basis in the land?"),
    ],
    choices: choices("$18,000", "$30,000", "$40,000", "$50,000"),
    answer: "A",
    explanation:
      "In a current distribution, the partner's basis goes first to cash ($45,000 - $15,000 = $30,000), then to inventory and receivables at the partnership's basis ($12,000), and the remaining $18,000 becomes his basis in the land (IRC §732(a)(2), (c)). He recognizes no gain because the cash does not exceed his basis. $40,000 carries over the partnership's basis, which his remaining basis cannot support.",
  },
  {
    id: "tcp-partnership-liquidating-distribution-loss",
    blueprint: "II-C-3",
    skill: "Application",
    reference: pship,
    stem: [
      p("Vesna's basis in her interest in Halberd Partners is $80,000. In liquidation of her entire interest, she receives $20,000 of cash and inventory with an inside basis of $35,000 and an FMV of $45,000. The partnership has no liabilities, and §751(b) does not apply."),
      p("What does Vesna recognize, and what is her basis in the inventory?"),
    ],
    choices: choices(
      "No loss; inventory basis $35,000.",
      "No loss; inventory basis $60,000.",
      "A $25,000 ordinary loss; inventory basis $35,000.",
      "A $25,000 capital loss; inventory basis $35,000.",
    ),
    answer: "D",
    explanation:
      "When a liquidating distribution consists only of cash, unrealized receivables, and inventory, the partner takes the inventory at no more than the partnership's basis ($35,000) and recognizes a loss for the basis left over: $80,000 - $20,000 - $35,000 = $25,000 (IRC §731(a)(2), §732(c)). The loss is a capital loss because it arises from the disposition of a partnership interest (§741). $60,000 applies the rule for other property, which absorbs the remaining basis.",
  },

  // C.4 Partnerships: changes in ownership
  {
    id: "tcp-partnership-interim-closing",
    blueprint: "II-C-4",
    skill: "Application",
    reference: pship,
    stem: [
      p("On June 30, 2026, Sorrel sold her entire 30% interest in Thistledown Partners, a calendar-year partnership that uses the interim closing of the books method. Thistledown had an ordinary loss of $40,000 for January 1 through June 30 and ordinary income of $200,000 for July 1 through December 31."),
      p("What is Sorrel's share of Thistledown's 2026 ordinary income or loss?"),
    ],
    choices: choices("$(12,000)", "$24,000", "$48,000", "$60,000"),
    answer: "A",
    explanation:
      "When a partner sells her entire interest, the partnership year closes for her (IRC §706(c)(2)(A)), and items are allocated to the period she was a partner (§706(d)). With an interim closing of the books, Sorrel takes 30% of the first-half loss, a $12,000 loss. $24,000 prorates the full-year income by time, $48,000 gives her 30% of the full year, and $60,000 gives her 30% of the second half.",
  },
  {
    id: "tcp-section-743b-adjustment",
    blueprint: "II-C-4",
    skill: "Application",
    reference: pship,
    stem: [
      p("Oakhurst Partners has a §754 election in effect and no liabilities. Its only assets are:"),
      table(
        ["Inventory", "Inside basis $80,000; FMV $120,000"],
        ["Land held for investment", "Inside basis $360,000; FMV $480,000"],
      ),
      p("Fennimore buys a 25% interest from an existing partner for $150,000. How much of Fennimore's §743(b) basis adjustment is allocated to the land?"),
    ],
    choices: choices("$10,000", "$20,000", "$30,000", "$40,000"),
    answer: "C",
    explanation:
      "The adjustment is the buyer's cost less his share of the inside basis: $150,000 - 25% × $440,000 = $40,000 (IRC §743(b)). Under §755 it is allocated by each asset's built-in gain: 25% × $40,000 = $10,000 to the inventory and 25% × $120,000 = $30,000 to the land. $40,000 is the total adjustment.",
  },

  // D. Trusts
  {
    id: "tcp-simple-trust-features",
    blueprint: "II-D-1",
    skill: "Remembering and Understanding",
    reference: trusts,
    stem: [
      p("Which of the following statements about a simple trust is correct?"),
    ],
    choices: choices(
      "It may distribute corpus during the year without becoming a complex trust for that year.",
      "It may deduct amounts permanently set aside for charitable purposes.",
      "Its personal exemption is $100.",
      "It generally pays tax on capital gains that its governing instrument allocates to corpus.",
    ),
    answer: "D",
    explanation:
      "A simple trust must distribute all its income currently, may not provide for charitable contributions, and distributes no corpus during the year (IRC §651). Capital gains allocated to corpus are generally excluded from distributable net income (§643(a)(3)), so the trust itself pays tax on them. A simple trust's exemption is $300 (§642(b)), and a trust that distributes corpus is a complex trust for that year.",
  },
  {
    id: "tcp-trust-accounting-income",
    blueprint: "II-D-2",
    skill: "Application",
    reference: trusts,
    stem: [
      p("The Ashby Family Trust's governing instrument allocates capital gains to corpus and charges trustee fees half to income and half to corpus. For 2026, the trust has $40,000 of taxable interest, $25,000 of qualified dividends, a $30,000 long-term capital gain, and $6,000 of trustee fees."),
      p("What is the trust's accounting income for 2026?"),
    ],
    choices: choices("$59,000", "$62,000", "$65,000", "$92,000"),
    answer: "B",
    explanation:
      "Fiduciary accounting income follows the governing instrument and local law rather than the tax rules (IRC §643(b)). It includes the interest and dividends ($65,000), excludes the capital gain allocated to corpus, and is reduced by the half of the trustee fees charged to income ($3,000), for $62,000. $59,000 charges all the fees to income, and $92,000 includes the gain.",
  },
  {
    id: "tcp-complex-trust-distribution-deduction",
    blueprint: "II-D-2",
    skill: "Application",
    reference: trusts,
    stem: [
      p("The Corliss Trust, a complex trust, allocates capital gains to corpus. Its 2026 items are:"),
      table(
        ["Taxable interest", "$32,000"],
        ["Dividends", "$24,000"],
        ["Tax-exempt municipal bond interest", "$10,000"],
        ["Long-term capital gain", "$15,000"],
        ["Trustee fees, of which $1,000 is allocable to tax-exempt income", "$6,000"],
      ),
      p("The trustee distributes $40,000 to the sole beneficiary. What is the trust's income distribution deduction?"),
    ],
    choices: choices("$31,000", "$34,000", "$40,000", "$51,000"),
    answer: "B",
    explanation:
      "DNI is $32,000 + $24,000 + $10,000 - $6,000 = $60,000; the gain allocated to corpus is excluded (IRC §643(a)(3)). DNI includes $9,000 of net tax-exempt income ($10,000 - $1,000), or 15%, and the deduction excludes that share of the distribution (§661(c)): $40,000 × 85% = $34,000, which is less than the $51,000 taxable portion of DNI. $31,000 subtracts all the tax-exempt income from the distribution, and $51,000 is the taxable portion of DNI.",
  },

  // E. Tax-exempt organizations
  {
    id: "tcp-exempt-status-campaign-intervention",
    blueprint: "II-E-1",
    skill: "Remembering and Understanding",
    reference: exempt,
    stem: [
      p("Which of the following activities would jeopardize the exempt status of a §501(c)(3) public charity that operates a community health clinic?"),
    ],
    choices: choices(
      "Running a nonpartisan voter registration drive in its neighborhood.",
      "Spending an insubstantial part of its budget lobbying for a state health care bill.",
      "Paying its executive director compensation that is reasonable for comparable organizations.",
      "Endorsing a candidate for city council in its newsletter.",
    ),
    answer: "D",
    explanation:
      "A §501(c)(3) organization may not participate or intervene in any political campaign for or against a candidate for public office (IRC §501(c)(3)); a single endorsement can cost it its exemption and trigger the §4955 excise tax. Nonpartisan voter registration is permitted, insubstantial lobbying is allowed, and reasonable compensation is not private inurement.",
  },
  {
    id: "tcp-ubti-separate-businesses",
    blueprint: "II-E-2",
    skill: "Application",
    reference: exempt,
    stem: [
      p("Highfield Museum, a §501(c)(3) organization with no debt-financed property, has the following 2026 results:"),
      table(
        ["Advertising revenue from its monthly magazine", "$80,000"],
        ["Expenses directly connected with the advertising", "$50,000"],
        ["Revenue from a parking garage open to the public", "$60,000"],
        ["Parking garage expenses", "$72,000"],
        ["Dividends on its endowment", "$30,000"],
        ["Rent from an office building it owns, with no services provided", "$40,000"],
        ["Net income of a thrift shop run by volunteers and selling donated goods", "$15,000"],
      ),
      p("What is Highfield's 2026 unrelated business taxable income?"),
    ],
    choices: choices("$17,000", "$29,000", "$30,000", "$99,000"),
    answer: "B",
    explanation:
      "Magazine advertising and a public parking garage are unrelated trades or businesses. UBTI is computed separately for each (IRC §512(a)(6)), so the garage's $12,000 loss cannot offset the $30,000 of advertising income; it carries forward against future garage income. Dividends and rents from real property are excluded (§512(b)(1), (3)), and a volunteer-run shop selling donated goods is not an unrelated business (§513(a)). After the $1,000 specific deduction (§512(b)(12)), UBTI is $29,000. $17,000 nets the garage loss.",
  },
];
