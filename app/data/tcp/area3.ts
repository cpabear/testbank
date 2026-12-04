import type { McqQuestion } from "~/exam/types";
import { choices, p, table } from "../build";

/**
 * TCP Area III: Entity Tax Planning (10-20% of the section). Written for this
 * project. Tax law: the Internal Revenue Code as amended by H.R. 1
 * (P.L. 119-21), testable in TCP since July 1, 2026.
 */
const formation = "/tcp/entity-tax-planning/formation-and-liquidation";
const cPlan = "/tcp/entity-tax-planning/tax-planning-for-c-corporations";
const sPlan = "/tcp/entity-tax-planning/tax-planning-for-s-corporations";
const pPlan = "/tcp/entity-tax-planning/tax-planning-for-partnerships";

export const tcpArea3: McqQuestion[] = [
  // A. Formation and liquidation of business entities
  {
    id: "tcp-formation-liability-entity-comparison",
    blueprint: "III-A",
    skill: "Analysis",
    reference: formation,
    stem: [
      p("Ezra and Bettina plan to form a new business. Ezra will contribute land with an adjusted basis of $100,000 and an FMV of $350,000, subject to a $160,000 recourse mortgage that the new entity will assume. Bettina will contribute $190,000 of cash. Each will receive a 50% interest, and they would share entity liabilities equally."),
      p("What gain would Ezra recognize if the entity is (1) a corporation and (2) a partnership?"),
    ],
    choices: choices(
      "Corporation $0; partnership $0.",
      "Corporation $0; partnership $60,000.",
      "Corporation $60,000; partnership $0.",
      "Corporation $250,000; partnership $0.",
    ),
    answer: "C",
    explanation:
      "Ezra and Bettina together control the corporation, so §351 applies, but liabilities assumed in excess of the transferor's basis are gain (IRC §357(c)): $160,000 - $100,000 = $60,000. In a partnership, Ezra's basis is $100,000 less the $160,000 liability relief plus his $80,000 share of the liability, or $20,000 (§722, §752). He recognizes gain only if the net $80,000 deemed distribution exceeds his basis (§731(a)), which it does not. $250,000 assumes §351 fails because neither owner alone has 80% control.",
  },
  {
    id: "tcp-entity-type-from-characteristics",
    blueprint: "III-A",
    skill: "Application",
    reference: formation,
    stem: [
      p("A business entity has the following characteristics:"),
      table(
        ["Owners", "60 shareholders, all U.S. citizens; partnerships, corporations, and nonresident aliens may not own interests"],
        ["Ownership interests", "One class of stock"],
        ["Liability", "No owner is personally liable for the entity's debts"],
        ["Income tax", "Income passes through to the owners; the entity generally pays no federal income tax"],
        ["Owners who work in the business", "Receive salaries subject to FICA; their remaining shares of income are not subject to self-employment tax"],
      ),
      p("Which type of entity do these characteristics best describe?"),
    ],
    choices: choices(
      "A C corporation.",
      "An S corporation.",
      "A limited liability company taxed as a partnership.",
      "A general partnership.",
    ),
    answer: "B",
    explanation:
      "An S corporation is limited to 100 shareholders, generally U.S. citizens or residents, estates, and certain trusts and exempt organizations, and it may have only one class of stock (IRC §1361(b)). Its income passes through to shareholders (§1366), and shareholder-employees are paid wages subject to FICA, while their remaining distributive shares are not self-employment income. A C corporation pays entity-level tax, an LLC member's or general partner's share of trade or business income is generally self-employment income, and general partners are personally liable.",
  },
  {
    id: "tcp-liquidation-c-versus-s-comparison",
    blueprint: "III-A",
    skill: "Analysis",
    reference: formation,
    stem: [
      p("Ophelia owns all the stock of Tidewell Inc., with a stock basis of $330,000. Tidewell's only assets are $80,000 of cash and investment land with an adjusted basis of $250,000 and an FMV of $600,000. It has no liabilities and plans to liquidate completely in 2026, paying any corporate tax from its cash and distributing everything else to Ophelia."),
      p("Assume a 21% corporate rate and a combined 23.8% rate on all of Ophelia's gains. How much more total federal income tax results from the liquidation if Tidewell is a C corporation than if it has always been an S corporation?"),
    ],
    choices: choices("$56,007", "$65,807", "$73,500", "$139,307"),
    answer: "A",
    explanation:
      "As a C corporation, Tidewell pays 21% × $350,000 = $73,500 (IRC §336). Ophelia receives $680,000 - $73,500 = $606,500 and pays 23.8% × ($606,500 - $330,000) = $65,807 (§331), for a total of $139,307. As an S corporation, the $350,000 gain passes through and is taxed once, $83,300, and the basis increase to $680,000 leaves no gain on the stock. The difference is $56,007. $73,500 also results from forgetting that the corporate tax reduces the distribution.",
  },
  {
    id: "tcp-entity-choice-early-losses",
    blueprint: "III-A",
    skill: "Analysis",
    reference: formation,
    stem: [
      p("Priya and Lorcan will each contribute $100,000 of cash to a new business and own it equally. The business will borrow $400,000 from a bank, and both owners will personally guarantee the loan in equal shares. They expect a $400,000 ordinary loss in the first year, divided equally. Both will materially participate, and no limitation applies other than basis and at-risk amounts."),
      p("How much of the first-year loss could each owner deduct if the business is formed as a limited liability company taxed as a partnership, and if it is formed as a corporation electing S status?"),
    ],
    choices: choices(
      "$100,000 each under either form.",
      "$200,000 each under either form.",
      "$200,000 each as LLC members; $100,000 each as S shareholders.",
      "$100,000 each as LLC members; $200,000 each as S shareholders.",
    ),
    answer: "C",
    explanation:
      "An LLC member's basis includes her share of entity liabilities, and debt the members personally guarantee is allocated to them as recourse debt (IRC §752; Reg. §1.752-2), so each member's basis is $100,000 + $200,000 = $300,000 and the full $200,000 share of the loss is deductible. An S shareholder's basis includes only stock and loans the shareholder makes directly to the corporation; guaranteeing a bank loan adds nothing (§1366(d)), so each S shareholder deducts only $100,000.",
  },

  // B. Tax planning for C corporations
  {
    id: "tcp-large-corporation-estimated-tax",
    blueprint: "III-B",
    skill: "Application",
    reference: cPlan,
    stem: [
      p("Stillwater Corp., a calendar-year C corporation, had taxable income above $1,000,000 in each of the past three years. Its 2025 tax was $400,000, and it accurately projects 2026 tax of $640,000, earned evenly over the year. It pays its first 2026 installment based on its 2025 tax, as large corporations may."),
      p("What is the minimum second installment, due June 15, 2026, that avoids an underpayment penalty?"),
    ],
    choices: choices("$60,000", "$100,000", "$160,000", "$220,000"),
    answer: "D",
    explanation:
      "A large corporation may base only its first installment on the prior year's tax, here $100,000 (IRC §6655(d)(2)). Any shortfall from 25% of the current year's tax must be made up in the next installment: by June 15 the cumulative required payment is 50% × $640,000 = $320,000, so the second installment is $320,000 - $100,000 = $220,000. $160,000 ignores the catch-up, and $100,000 keeps using the prior year's tax.",
  },
  {
    id: "tcp-state-apportionment-payroll-move",
    blueprint: "III-B",
    skill: "Application",
    reference: cPlan,
    stem: [
      p("Kingsbridge Corp. has $3,000,000 of apportionable business income. State M, which taxes corporate income at 8%, uses an equally weighted three-factor formula. Kingsbridge's State M factors are sales 40%, property 50%, and payroll 70%."),
      p("Kingsbridge is considering moving its call center to a state without an income tax, which would cut its State M payroll factor to 35% and leave the other factors unchanged. How much State M income tax would the move save each year?"),
    ],
    choices: choices("$28,000", "$84,000", "$100,000", "$128,000"),
    answer: "A",
    explanation:
      "State M's apportionment percentage falls from (40% + 50% + 70%) / 3 = 53.33% to (40% + 50% + 35%) / 3 = 41.67%. The tax falls from $3,000,000 × 53.33% × 8% = $128,000 to $100,000, a saving of $28,000. $84,000 applies the full 35-point drop in the payroll factor without averaging, and $100,000 and $128,000 are the tax after and before the move.",
  },
  {
    id: "tcp-c-corp-loss-property-distribution",
    blueprint: "III-B",
    skill: "Analysis",
    reference: cPlan,
    stem: [
      p("Brantley Corp., a C corporation with ample E&P and $150,000 of capital gains in 2026, wants to distribute to its sole shareholder, Neve, investment land with an adjusted basis of $300,000 and an FMV of $200,000. As an alternative, Brantley could sell the land to an unrelated buyer for $200,000 and distribute the cash."),
      p("Assuming a 21% corporate rate, which statement correctly compares the two plans?"),
    ],
    choices: choices(
      "Distribute the land: Brantley deducts the $100,000 loss, and Neve takes a $300,000 basis in the land.",
      "Distribute the land: Brantley recognizes no loss, but Neve takes a $300,000 basis that preserves the loss.",
      "Sell the land and distribute the cash: the loss saves Brantley $21,000, and Neve's $200,000 dividend is unchanged.",
      "Sell the land and distribute the cash: the loss saves Brantley $21,000, but Neve's dividend rises by $100,000.",
    ),
    answer: "C",
    explanation:
      "A corporation recognizes no loss on a nonliquidating distribution of property (IRC §311(a)), and the shareholder takes an FMV basis (§301(d)), so distributing the land wastes the $100,000 loss. Selling first gives Brantley a capital loss that offsets its capital gains, saving 21% × $100,000 = $21,000. Either way Neve receives $200,000 of value out of ample E&P, so her dividend is $200,000 under both plans.",
  },
  {
    id: "tcp-redemption-substantially-disproportionate",
    blueprint: "III-B",
    skill: "Analysis",
    reference: cPlan,
    stem: [
      p("Vossler Corp. has 100 shares of voting common stock outstanding, its only class of stock. Augustin owns 70 shares, and the other 30 are owned by people unrelated to him. Vossler plans to redeem some of Augustin's shares, and he wants the redemption treated as a sale or exchange under the substantially disproportionate test of IRC §302(b)(2)."),
      p("What is the smallest number of shares Vossler must redeem from Augustin?"),
    ],
    choices: choices("21", "32", "40", "41"),
    answer: "D",
    explanation:
      "After the redemption Augustin must own less than 50% of the voting stock and less than 80% of his former 70% interest, or 56%. Redeeming r shares leaves him (70 - r) / (100 - r). He is below 50% only when r exceeds 40, so 41 shares are needed (29 / 59 = 49.2%, which also passes the 56% test). At 40 shares he owns exactly 50%; 32 meets only the 80% test; and 21 ignores the drop in shares outstanding.",
  },

  // C. Tax planning for S corporations
  {
    id: "tcp-built-in-gains-tax",
    blueprint: "III-C",
    skill: "Application",
    reference: sPlan,
    stem: [
      p("Corvane Inc., a former C corporation, became an S corporation effective January 1, 2023. On that date its net unrealized built-in gain was $180,000, all from a building worth $180,000 more than its adjusted basis. Corvane carried a $50,000 net operating loss from its C corporation years into its S years and has not used any of it."),
      p("In 2026, Corvane sells the building and recognizes a $240,000 gain. Its taxable income computed as if it were a C corporation exceeds $240,000. What built-in gains tax does Corvane owe for 2026?"),
    ],
    choices: choices("$27,300", "$37,800", "$39,900", "$50,400"),
    answer: "A",
    explanation:
      "The sale falls within the five-year recognition period, but only the $180,000 of gain built in at conversion is recognized built-in gain; the rest arose during the S years (IRC §1374(d)). The C-year NOL carryforward reduces the net recognized built-in gain (§1374(b)(2)), so the tax is 21% × ($180,000 - $50,000) = $27,300. $37,800 ignores the NOL, and $39,900 and $50,400 tax the whole gain. A sale after 2027 would have avoided the tax.",
  },
  {
    id: "tcp-s-election-termination-ineligible-shareholder",
    blueprint: "III-C",
    skill: "Application",
    reference: sPlan,
    stem: [
      p("Nightjar Inc. has been a calendar-year S corporation for ten years. On August 1, 2026, one of its shareholders sells some of her shares to Wexford Partners LP, a partnership whose partners are all U.S. citizens. Nightjar does not request relief for an inadvertent termination."),
      p("What is the effect of the sale on Nightjar's S election?"),
    ],
    choices: choices(
      "The election stays in effect until January 1, 2027, so all of the 2026 income passes through to the shareholders on a per-share, per-day basis.",
      "The election terminates retroactively to January 1, 2026, and Nightjar files a C corporation return for the entire year.",
      "The election is unaffected because each of Wexford's partners could own S corporation stock directly.",
      "The election terminates on August 1; Nightjar files an S return for the period ending July 31 and a C return for the rest of the year, allocating income daily unless it elects to close the books.",
    ),
    answer: "D",
    explanation:
      "A partnership is not an eligible S shareholder (IRC §1361(b)(1)(B)), so the election terminates on the day the corporation ceases to qualify (§1362(d)(2)). The year is split into an S short year ending July 31 and a C short year beginning August 1, with income allocated pro rata by day unless all shareholders elect to use the books (§1362(e)). Nightjar generally cannot re-elect S status for five years without IRS consent (§1362(g)).",
  },
  {
    id: "tcp-s-election-distribute-aep-first",
    blueprint: "III-C",
    skill: "Analysis",
    reference: sPlan,
    stem: [
      p("Halcyon Inc., an S corporation, has an accumulated adjustments account (AAA) of $150,000 and accumulated E&P of $60,000 from its years as a C corporation. In 2026 it will distribute $180,000 of cash to Imani, its sole shareholder, whose stock basis is well above $180,000. Halcyon is considering the election to treat distributions as coming first from accumulated E&P."),
      p("Compared with the default ordering rules, what is the effect of making the election for 2026?"),
    ],
    choices: choices(
      "None, because distributions are always applied first to AAA when AAA is positive.",
      "Imani's dividend income increases by $30,000, and Halcyon's accumulated E&P is eliminated.",
      "Imani's dividend income increases by $60,000, and Halcyon's AAA is eliminated.",
      "Imani's dividend income falls to $0, and Halcyon's AAA is preserved for later years.",
    ),
    answer: "B",
    explanation:
      "By default, the distribution comes first from AAA ($150,000, tax-free against basis) and then from accumulated E&P, so $30,000 is a dividend and $30,000 of E&P remains (IRC §1368(c)). With the election under §1368(e)(3), the first $60,000 is a dividend and the other $120,000 comes from AAA, adding $30,000 of dividend income but eliminating E&P. With no E&P left, Halcyon is no longer exposed to the passive investment income tax or to termination for excess passive income (§1375, §1362(d)(3)).",
  },
  {
    id: "tcp-s-shareholder-loan-repayment-timing",
    blueprint: "III-C",
    skill: "Analysis",
    reference: sPlan,
    stem: [
      p("Ulric owns all the stock of Pellworth Inc., an S corporation, and holds its $60,000 written note. Losses in earlier years reduced his stock basis to zero and his basis in the note to $20,000. Pellworth expects $40,000 of net income for 2026 and will make no distributions."),
      p("Pellworth plans to repay the entire note on December 15, 2026. How much gain will Ulric recognize on the repayment?"),
    ],
    choices: choices("$0", "$20,000", "$40,000", "$60,000"),
    answer: "A",
    explanation:
      "A net increase in basis for the year first restores debt basis that losses reduced (IRC §1367(b)(2)(B)). When the debt is repaid during the year, the restoration takes effect immediately before the repayment (Reg. §1.1367-2(d)(1)), so the 2026 income brings the note's basis back to $60,000 and the repayment produces no gain. Had the note been repaid in a year with no net income, Ulric would have recognized $40,000 of gain.",
  },

  // D. Tax planning for partnerships
  {
    id: "tcp-704c-built-in-gain-sale",
    blueprint: "III-D",
    skill: "Application",
    reference: pPlan,
    stem: [
      p("Yusuf contributed land with an adjusted basis of $120,000 and an FMV of $300,000 to Saltmarsh Partners for a 50% interest; Thea contributed $300,000 of cash for the other 50%. The partnership agreement allocates all items equally, subject to IRC §704(c). Two years later, Saltmarsh sells the land for $340,000."),
      p("How much of the gain on the sale is allocated to Yusuf?"),
    ],
    choices: choices("$110,000", "$180,000", "$200,000", "$220,000"),
    answer: "C",
    explanation:
      "The partnership's $220,000 gain includes $180,000 of built-in gain that existed at contribution, which must be allocated to Yusuf (IRC §704(c)(1)(A)). The $40,000 of appreciation after the contribution is shared equally, so Yusuf is allocated $180,000 + $20,000 = $200,000 and Thea $20,000. $110,000 splits the whole gain equally.",
  },
  {
    id: "tcp-704c1b-distribution-to-other-partner",
    blueprint: "III-D",
    skill: "Analysis",
    reference: pPlan,
    stem: [
      p("On June 1, 2022, Monique contributed land with an adjusted basis of $90,000 and an FMV of $250,000 to Gravelle Partners. The partnership proposes to distribute the land to another partner, Dmitri, in a current distribution on September 1, 2026, when it will be worth $280,000. Dmitri's outside basis is $400,000, and he will receive nothing else."),
      p("What are the tax effects of the proposed distribution?"),
    ],
    choices: choices(
      "Monique recognizes no gain, and Dmitri takes a $90,000 basis in the land.",
      "Monique recognizes $160,000 of gain, and Dmitri takes a $250,000 basis in the land.",
      "Monique recognizes $190,000 of gain, and Dmitri takes a $280,000 basis in the land.",
      "Monique recognizes no gain, and Dmitri takes a $280,000 basis in the land.",
    ),
    answer: "B",
    explanation:
      "Contributed property distributed to another partner within seven years of its contribution triggers the contributing partner's precontribution gain (IRC §704(c)(1)(B)): Monique recognizes $250,000 - $90,000 = $160,000, and her outside basis rises by that amount. The partnership's basis in the land increases to $250,000, which Dmitri takes because his outside basis is higher (§732(a)). The $30,000 of appreciation after contribution is not triggered. Waiting until after June 1, 2029, would avoid the gain.",
  },
  {
    id: "tcp-sale-of-partnership-interest-hot-assets",
    blueprint: "III-D",
    skill: "Analysis",
    reference: pPlan,
    stem: [
      p("Rhiannon is negotiating the sale of her interest in Copperfield Partners, a cash-method partnership, to an unrelated buyer. The buyer will pay $180,000 of cash and take over her $40,000 share of partnership liabilities. Her outside basis, including that share of liabilities, is $130,000."),
      p("If sold, her share of the partnership's unrealized receivables would be $30,000 of accounts receivable with a zero basis plus $15,000 of potential depreciation recapture on equipment. What does Rhiannon recognize on the sale?"),
    ],
    choices: choices(
      "A $90,000 capital gain.",
      "$45,000 of ordinary income and a $45,000 capital gain.",
      "$45,000 of ordinary income and a $5,000 capital gain.",
      "$30,000 of ordinary income and a $60,000 capital gain.",
    ),
    answer: "B",
    explanation:
      "The amount realized includes the liabilities she is relieved of (IRC §752(d)): $180,000 + $40,000 - $130,000 = $90,000 of gain. Under §751(a), the part attributable to unrealized receivables, which include both the zero-basis receivables and the depreciation recapture, is ordinary income: $45,000. The other $45,000 is capital gain (§741). $5,000 omits the liabilities, and $30,000 leaves out the recapture.",
  },
];
