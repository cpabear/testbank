import type { McqQuestion } from "~/exam/types";
import { choices, p, table } from "../build";

/**
 * REG Area V: Federal Taxation of Entities (including tax preparation)
 * (23-33% of the section). Written for this project.
 */
const ch = "/reg/taxation-of-entities";
const bookTax = `${ch}/book-tax-differences`;
const ccorp = `${ch}/c-corporation`;
const salt = `${ch}/state-and-local-taxation`;
const scorp = `${ch}/s-corporation`;
const review = `${ch}/reviewing-forms-1120-s-and-1065`;
const partnership = `${ch}/general-partnership`;

export const regArea5: McqQuestion[] = [
  {
    id: "reg-permanent-book-tax-difference",
    blueprint: "V-A",
    skill: "Application",
    reference: bookTax,
    stem: [
      p("Kestrel Corp., a calendar-year C corporation, files Schedule M-3. Which of the following items from its 2026 records creates a permanent difference between book income and taxable income?"),
    ],
    choices: choices(
      "Tax depreciation on equipment that exceeds book depreciation",
      "An addition to the allowance for doubtful accounts",
      "Rent collected in December 2026 for 2027 that is deferred as unearned revenue for book purposes",
      "Premiums on a life insurance policy on a key officer, with the corporation as beneficiary",
    ),
    answer: "D",
    explanation:
      "Premiums on life insurance covering an officer when the corporation is the beneficiary are never deductible (IRC §264), so the difference never reverses. Depreciation differences, bad debt allowances and prepaid rent (taxable when received but deferred for books) are temporary differences that reverse in later years.",
  },
  {
    id: "reg-schedule-m1-taxable-income-review",
    blueprint: "V-A",
    skill: "Analysis",
    reference: bookTax,
    stem: [
      p("You are reviewing the 2026 trial balance and Schedule M-1 of Cedar Corp., a calendar-year C corporation. Net income per books, after federal income tax expense, is $400,000. The trial balance includes:"),
      table(
        ["Federal income tax expense", "$106,000"],
        ["Interest income on municipal bonds", "$12,000"],
        ["Premiums on key-officer life insurance (Cedar is beneficiary)", "$8,000"],
        ["Business meals with clients (all expensed)", "$10,000"],
        ["Book depreciation (MACRS depreciation is $90,000)", "$60,000"],
        ["Fine paid to a state agency for violating a law", "$4,000"],
        ["Capital loss on investment securities (no capital gains in 2026)", "$7,000"],
      ),
      p("What is Cedar's 2026 taxable income?"),
    ],
    choices: choices("$382,000", "$477,000", "$481,000", "$488,000"),
    answer: "D",
    explanation:
      "Start with book net income of $400,000. Add back federal income tax ($106,000), life insurance premiums ($8,000), the nondeductible 50% of meals ($5,000), the fine ($4,000) and the net capital loss, which a corporation can deduct only against capital gains ($7,000). Subtract tax-exempt interest ($12,000) and the excess of MACRS over book depreciation ($30,000). Taxable income is $488,000.",
  },
  {
    id: "reg-bad-debt-m1-adjustment",
    blueprint: "V-A",
    skill: "Analysis",
    reference: bookTax,
    stem: [
      p("Cedar Corp. uses the allowance method for bad debts in its financial statements and the specific charge-off method for tax. Its 2026 allowance for doubtful accounts shows:"),
      table(
        ["Balance, January 1", "$20,000"],
        ["Provision charged to bad debt expense", "$35,000"],
        ["Accounts written off as worthless", "($28,000)"],
        ["Recoveries of accounts written off in earlier years", "$3,000"],
        ["Balance, December 31", "$30,000"],
      ),
      p("The accounts written off in earlier years were deducted for tax in those years. By how much does Cedar's 2026 taxable income exceed its book income because of bad debts?"),
    ],
    choices: choices("$3,000", "$7,000", "$10,000", "$35,000"),
    answer: "C",
    explanation:
      "For tax, Cedar deducts the $28,000 of specific write-offs and includes the $3,000 of recoveries in income under the tax benefit rule, a net $25,000 reduction of taxable income. Book income was reduced by the $35,000 provision. Taxable income is therefore $35,000 - $25,000 = $10,000 higher, which equals the $10,000 increase in the allowance.",
  },
  {
    id: "reg-accrued-compensation-review",
    blueprint: "V-A",
    skill: "Analysis",
    reference: bookTax,
    stem: [
      p("Fir Corp., an accrual-method, calendar-year C corporation, accrued the following compensation at December 31, 2026. The board fixed all amounts in December 2026."),
      table(
        ["Bonuses to employees who own no stock, paid March 10, 2027", "$50,000"],
        ["Bonus to Fir's president, a cash-method taxpayer who owns 60% of the stock, paid January 15, 2027", "$30,000"],
        ["Bonuses to employees who own no stock, paid April 20, 2027", "$10,000"],
      ),
      p("The draft 2026 return deducts all $90,000. What amount is deductible for 2026?"),
    ],
    choices: choices("$50,000", "$60,000", "$80,000", "$90,000"),
    answer: "A",
    explanation:
      "Accrued compensation paid within 2½ months after year-end is deductible in the year accrued; amounts paid later are deferred compensation deductible when paid (IRC §404(a)(5)), so the April bonuses are deductible in 2027. Under §267(a)(2), an accrual-method corporation cannot deduct an amount owed to a cash-method shareholder owning more than 50% of its stock until the shareholder includes it in income, which is 2027. Only the $50,000 is deductible for 2026.",
  },
  {
    id: "reg-dividends-received-deduction-limit",
    blueprint: "V-B-1",
    skill: "Application",
    reference: ccorp,
    stem: [
      p("Pell Corp. owns 30% of the stock of a taxable domestic corporation. In 2026, Pell received $100,000 of dividends from that corporation and had a $20,000 operating loss from its other activities, so its taxable income before the dividends-received deduction is $80,000. Pell has no carryovers."),
      p("What is Pell's 2026 dividends-received deduction?"),
    ],
    choices: choices("$40,000", "$50,000", "$52,000", "$65,000"),
    answer: "C",
    explanation:
      "A corporation owning at least 20% but less than 80% of the payer may deduct 65% of dividends received ($65,000), limited to 65% of taxable income computed without the DRD: 65% × $80,000 = $52,000. The limit is lifted only if the full deduction would create or increase an NOL; $80,000 - $65,000 is still positive, so the $52,000 limit applies.",
  },
  {
    id: "reg-corporate-charitable-one-percent-floor",
    blueprint: "V-B-1",
    skill: "Application",
    reference: ccorp,
    stem: [
      p("In 2026, Gale Corp., a calendar-year C corporation, contributed $30,000 of cash to public charities. Its taxable income for purposes of the charitable contribution limits (computed before the charitable deduction, the dividends-received deduction and any NOL or capital loss carryback) is $500,000. Gale has no contribution carryovers."),
      p("What is Gale's 2026 charitable contribution deduction?"),
    ],
    choices: choices("$25,000", "$30,000", "$45,000", "$50,000"),
    answer: "A",
    explanation:
      "For tax years beginning after 2025, a corporation may deduct charitable contributions only to the extent they exceed 1% of its modified taxable income, and no more than 10% of that income (IRC §170(b)(2), as amended by OBBBA). The floor is 1% × $500,000 = $5,000 and the cap is $50,000, so the deduction is $30,000 - $5,000 = $25,000. Because contributions did not exceed the 10% cap, the $5,000 below the floor does not carry forward.",
  },
  {
    id: "reg-nol-eighty-percent-limit",
    blueprint: "V-B-1",
    skill: "Application",
    reference: ccorp,
    stem: [
      p("Hale Corp., a calendar-year C corporation, has a $300,000 net operating loss carryforward from 2022. Its 2026 taxable income before any NOL deduction is $250,000."),
      p("What is Hale's 2026 taxable income?"),
    ],
    choices: choices("$50,000", "$100,000", "$200,000", "$250,000"),
    answer: "A",
    explanation:
      "NOLs arising in tax years beginning after 2017 carry forward indefinitely but may offset only 80% of taxable income computed before the NOL deduction (IRC §172(a)(2)). The 2026 NOL deduction is 80% × $250,000 = $200,000, leaving taxable income of $50,000 and a $100,000 carryforward.",
  },
  {
    id: "reg-business-interest-limitation",
    blueprint: "V-B-1",
    skill: "Application",
    reference: ccorp,
    stem: [
      p("Iris Corp., a calendar-year C corporation, does not qualify for the small business exemption from the business interest limitation. For 2026, its taxable income before any business interest deduction is $2,000,000, after deducting $1,000,000 of depreciation and amortization. Iris has $1,200,000 of business interest expense and no business interest income, floor plan financing interest, NOLs or carryforwards."),
      p("What amount of business interest expense may Iris deduct for 2026?"),
    ],
    choices: choices("$300,000", "$600,000", "$900,000", "$1,200,000"),
    answer: "C",
    explanation:
      "IRC §163(j) limits the deduction to business interest income plus 30% of adjusted taxable income. For tax years beginning after 2024, OBBBA again computes ATI before depreciation, amortization and depletion: $2,000,000 + $1,000,000 = $3,000,000, and 30% × $3,000,000 = $900,000. The $300,000 disallowed carries forward indefinitely.",
  },
  {
    id: "reg-public-law-86-272-protection",
    blueprint: "V-B-2",
    skill: "Remembering and Understanding",
    reference: salt,
    stem: [
      p("A corporation based in State A sells to customers in State B. Which of the following activities in State B is protected by Public Law 86-272 from State B's net income tax?"),
    ],
    choices: choices(
      "Selling and performing consulting and repair services for customers located in State B",
      "Keeping inventory in a public warehouse in State B to fill customer orders",
      "Having sales employees in State B who approve orders and collect overdue accounts",
      "Having sales employees solicit orders for goods that are approved and shipped from outside State B",
    ),
    answer: "D",
    explanation:
      "P.L. 86-272 bars a state from imposing a net income tax when the corporation's only in-state activity is soliciting orders for sales of tangible personal property, if the orders are sent outside the state for approval and filled by shipment from outside the state. It does not protect sales of services, in-state inventory, or activities such as approving orders and collecting accounts.",
  },
  {
    id: "reg-state-apportionment-and-allocation",
    blueprint: "V-B-2",
    skill: "Application",
    reference: salt,
    stem: [
      p("Juno Corp. has $1,000,000 of apportionable business income and $50,000 of nonbusiness rental income from a building it owns in State X. State X uses a single sales factor and follows UDITPA's allocation rules. Juno's sales to State X customers were $3,000,000, out of total sales of $10,000,000."),
      p("What amount of Juno's income is taxable by State X?"),
    ],
    choices: choices("$300,000", "$315,000", "$350,000", "$365,000"),
    answer: "C",
    explanation:
      "Business income is apportioned using the sales factor: $3,000,000 / $10,000,000 = 30%, and 30% × $1,000,000 = $300,000. Nonbusiness rents from real property are allocated entirely to the state where the property is located, adding $50,000. State X taxable income is $350,000.",
  },
  {
    id: "reg-uditpa-nonbusiness-interest-allocation",
    blueprint: "V-B-2",
    skill: "Remembering and Understanding",
    reference: salt,
    stem: [
      p("Under the Uniform Division of Income for Tax Purposes Act, how are a corporation's nonbusiness interest and dividends treated?"),
    ],
    choices: choices(
      "They are allocated to the state of the corporation's commercial domicile.",
      "They are apportioned among all states where the corporation has nexus, using its factors.",
      "They are allocated to the state where the paying corporation is incorporated.",
      "They are allocated to the state where the custodian holding the securities is located.",
    ),
    answer: "A",
    explanation:
      "UDITPA allocates nonbusiness interest and dividends to the state of commercial domicile, the principal place from which the business is directed or managed. Business income, by contrast, is apportioned among states using the apportionment formula, and nonbusiness rents and gains from real property are allocated to the state where the property is located.",
  },
  {
    id: "reg-s-corp-ineligible-shareholder",
    blueprint: "V-C-1",
    skill: "Remembering and Understanding",
    reference: scorp,
    stem: [
      p("Which of the following, if it owned stock in a corporation, would make the corporation ineligible to be an S corporation?"),
    ],
    choices: choices(
      "The estate of a deceased shareholder",
      "A charitable organization exempt under §501(c)(3)",
      "A trust treated as owned by its grantor, a U.S. citizen",
      "A nonresident alien individual",
    ),
    answer: "D",
    explanation:
      "An S corporation may have only eligible shareholders: individuals who are U.S. citizens or residents, estates, certain trusts (including grantor trusts, QSSTs and ESBTs) and certain tax-exempt organizations, including §501(c)(3) charities (IRC §1361(b) and (c)(6)). A nonresident alien is not an eligible shareholder.",
  },
  {
    id: "reg-s-election-termination-date",
    blueprint: "V-C-1",
    skill: "Application",
    reference: scorp,
    stem: [
      p("Vista Inc. has been a calendar-year S corporation since 2020. On July 1, 2026, one of its shareholders sold all her Vista shares to a nonresident alien."),
      p("On what date does Vista become a C corporation?"),
    ],
    choices: choices("January 1, 2026", "July 1, 2026", "December 31, 2026", "January 1, 2027"),
    answer: "B",
    explanation:
      "An S election terminates on the date the corporation ceases to qualify (IRC §1362(d)(2)), here July 1, 2026, when an ineligible shareholder acquired stock. Vista files an S short-year return for January 1 through June 30 and a C short-year return for July 1 through December 31. It generally cannot re-elect S status for five years without IRS consent.",
  },
  {
    id: "reg-s-corp-one-class-of-stock",
    blueprint: "V-C-1",
    skill: "Remembering and Understanding",
    reference: scorp,
    stem: [
      p("Which of the following capital structures is permitted for an S corporation?"),
    ],
    choices: choices(
      "Common stock plus preferred stock that carries a cumulative dividend preference over the common",
      "Two classes of common stock with different rights to liquidation proceeds",
      "Common stock whose bylaws entitle one shareholder to larger distributions per share than the others",
      "Voting and nonvoting common stock with identical rights to distributions and liquidation proceeds",
    ),
    answer: "D",
    explanation:
      "An S corporation may have only one class of stock (IRC §1361(b)(1)(D)). Stock is treated as one class if all outstanding shares confer identical rights to distributions and liquidation proceeds; differences in voting rights are disregarded (§1361(c)(4)). Preferred stock and governing provisions giving different distribution or liquidation rights create a second class.",
  },
  {
    id: "reg-s-corp-accumulated-adjustments-account",
    blueprint: "V-C-2",
    skill: "Application",
    reference: scorp,
    stem: [
      p("Lake Inc., an S corporation that was formerly a C corporation, had an accumulated adjustments account of $40,000 on January 1, 2026. For 2026, Lake reported:"),
      table(
        ["Ordinary business income", "$60,000"],
        ["Tax-exempt interest income", "$5,000"],
        ["Net long-term capital gain", "$10,000"],
        ["Nondeductible expenses", "$2,000"],
        ["Distributions to shareholders", "$90,000"],
      ),
      p("What is Lake's accumulated adjustments account balance on December 31, 2026?"),
    ],
    choices: choices("$18,000", "$20,000", "$23,000", "$108,000"),
    answer: "A",
    explanation:
      "AAA increases for taxable income items (ordinary income of $60,000 and capital gain of $10,000) and decreases for nondeductible expenses that are not related to tax-exempt income ($2,000), giving $108,000 before distributions. Tax-exempt income does not increase AAA. Distributions of $90,000 then reduce AAA to $18,000.",
  },
  {
    id: "reg-1120-s-ordinary-income-review",
    blueprint: "V-C-2",
    skill: "Analysis",
    reference: review,
    stem: [
      p("You are reviewing the 2026 Form 1120-S of Pace Inc. Its records show:"),
      table(
        ["Gross sales", "$900,000"],
        ["Cost of goods sold", "$500,000"],
        ["Salaries, including reasonable compensation to shareholder-officers", "$150,000"],
        ["Depreciation other than §179", "$40,000"],
        ["Section 179 expense", "$20,000"],
        ["Charitable contributions", "$6,000"],
        ["Net section 1231 gain", "$12,000"],
        ["Interest income on a savings account", "$3,000"],
        ["Dividend income", "$2,000"],
      ),
      p("The draft return reports ordinary business income of $201,000 on page 1. What is the correct amount?"),
    ],
    choices: choices("$190,000", "$201,000", "$210,000", "$227,000"),
    answer: "C",
    explanation:
      "Ordinary business income includes only items that do not need separate treatment at the shareholder level: $900,000 - $500,000 - $150,000 - $40,000 = $210,000. The §179 deduction, charitable contributions, section 1231 gain, interest and dividends are separately stated on Schedule K because limits or rates differ for each shareholder.",
  },
  {
    id: "reg-s-corp-distribution-with-earnings-review",
    blueprint: "V-C-2",
    skill: "Analysis",
    reference: review,
    stem: [
      p("Moss Inc., an S corporation, has $10,000 of accumulated earnings and profits from its years as a C corporation. After all other 2026 adjustments, its accumulated adjustments account is $25,000, and Ella, its sole shareholder, has a stock basis of $45,000. On December 1, 2026, Moss distributed $40,000 to Ella. Moss made no elections affecting distributions."),
      p("The draft return treats the entire distribution as a nontaxable reduction of basis. What amount of the distribution is a taxable dividend to Ella?"),
    ],
    choices: choices("$0", "$5,000", "$10,000", "$15,000"),
    answer: "C",
    explanation:
      "For an S corporation with accumulated E&P, distributions come first from AAA ($25,000, a tax-free reduction of basis), then from accumulated E&P ($10,000, a taxable dividend), then from remaining basis (IRC §1368(c)). The last $5,000 reduces Ella's basis. The dividend portion is $10,000.",
  },
  {
    id: "reg-1120-s-charitable-diagnostic",
    blueprint: "V-C-2",
    skill: "Analysis",
    reference: review,
    stem: [
      p("Tax software flags the draft 2026 Form 1120-S of Bloom Inc. because a $9,000 cash contribution to a public charity was entered as an other deduction on page 1, reducing ordinary business income."),
      p("How should the preparer resolve the diagnostic?"),
    ],
    choices: choices(
      "Keep it on page 1, subject to the 10%-of-taxable-income limit that applies to corporations.",
      "Remove it from page 1 and report it on Schedule K as a separately stated item passed through to the shareholders.",
      "Remove it from the return entirely, because neither an S corporation nor its shareholders may deduct contributions the corporation makes.",
      "Keep it on page 1, but reduce it by the 1% floor that applies to corporate contributions.",
    ),
    answer: "B",
    explanation:
      "An S corporation does not deduct charitable contributions in computing ordinary business income (IRC §1363(b)(2)). The contribution is a separately stated item on Schedule K and each shareholder's K-1, and shareholders deduct their pro rata shares subject to the individual limits. The C corporation 10% cap and 1% floor do not apply.",
  },
  {
    id: "reg-s-stock-basis-ordering-review",
    blueprint: "V-C-3",
    skill: "Analysis",
    reference: review,
    stem: [
      p("You are reviewing the 2026 shareholder basis worksheet for Ann, the sole shareholder of an S corporation. Her stock basis on January 1, 2026, was $10,000, and she has no debt basis. Her 2026 Schedule K-1 shows:"),
      table(
        ["Tax-exempt interest income", "$2,000"],
        ["Nondeductible expenses", "$1,000"],
        ["Ordinary business loss", "$15,000"],
        ["Distributions", "$6,000"],
      ),
      p("Ann has not elected to change the order of basis adjustments. The worksheet allows an $11,000 loss. How much of the loss may Ann deduct for 2026?"),
    ],
    choices: choices("$5,000", "$6,000", "$11,000", "$15,000"),
    answer: "A",
    explanation:
      "Stock basis is adjusted in this order: increased by income items, including tax-exempt income ($10,000 + $2,000 = $12,000); reduced by distributions ($6,000), then by nondeductible expenses ($1,000), leaving $5,000; and only then reduced by losses (IRC §1367 and Reg. §1.1367-1(f)). Ann deducts $5,000, and the other $10,000 of loss is suspended.",
  },
  {
    id: "reg-s-debt-basis-repayment-gain",
    blueprint: "V-C-3",
    skill: "Application",
    reference: scorp,
    stem: [
      p("In 2023, Ben lent $20,000 to his S corporation in exchange for a written note. Passed-through losses in 2023 and 2024 reduced his stock basis to zero and his basis in the note to $12,000. The corporation had no income, loss or distributions in 2025 or 2026. In 2026, it repaid the $20,000 note in full."),
      p("What gain does Ben recognize on the repayment?"),
    ],
    choices: choices("$0", "$8,000", "$12,000", "$20,000"),
    answer: "B",
    explanation:
      "When debt basis has been reduced by losses and is not restored before repayment, each payment is partly a return of basis and partly gain in the ratio of the reduction to the face amount. On full repayment, the gain is $20,000 - $12,000 = $8,000. Because the debt is evidenced by a note held more than a year, the gain is long-term capital gain.",
  },
  {
    id: "reg-1065-ordinary-income-review",
    blueprint: "V-D-1",
    skill: "Analysis",
    reference: review,
    stem: [
      p("You are reviewing the 2026 Form 1065 of Rowan Partners. Its records show:"),
      table(
        ["Sales", "$500,000"],
        ["Cost of goods sold", "$200,000"],
        ["Salaries to employees", "$80,000"],
        ["Guaranteed payments to partners for services", "$50,000"],
        ["Rent expense", "$30,000"],
        ["Charitable contributions", "$5,000"],
        ["Interest income", "$4,000"],
        ["Section 179 expense", "$10,000"],
        ["Net long-term capital gain", "$6,000"],
      ),
      p("The draft return reports ordinary business income of $190,000. What is the correct amount?"),
    ],
    choices: choices("$135,000", "$140,000", "$185,000", "$190,000"),
    answer: "B",
    explanation:
      "Guaranteed payments for services are deductible in computing a partnership's ordinary business income (IRC §707(c)), which the draft omitted: $500,000 - $200,000 - $80,000 - $50,000 - $30,000 = $140,000. Charitable contributions, interest income, the §179 deduction and capital gains are separately stated on Schedule K.",
  },
  {
    id: "reg-limited-partner-self-employment-review",
    blueprint: "V-D-1",
    skill: "Analysis",
    reference: `${ch}/limited-partnership`,
    stem: [
      p("Lena is a limited partner in Oak LP. She contributed capital and takes no part in managing the partnership. In 2026, she also did accounting work for Oak, for which she received a $10,000 guaranteed payment. Her distributive share of Oak's ordinary business income was $40,000."),
      p("The draft Schedule K-1 reports $50,000 of net earnings from self-employment for Lena. What amount should be reported?"),
    ],
    choices: choices("$0", "$10,000", "$40,000", "$50,000"),
    answer: "B",
    explanation:
      "Under IRC §1402(a)(13), a limited partner's distributive share of partnership income is excluded from net earnings from self-employment, but guaranteed payments for services actually rendered are included. Because Lena is a passive investor rather than a limited partner in name only, only the $10,000 guaranteed payment is self-employment income.",
  },
  {
    id: "reg-partner-health-premiums-review",
    blueprint: "V-D-1",
    skill: "Analysis",
    reference: review,
    stem: [
      p("In 2026, Elm Partners paid $14,000 of health insurance premiums for its partners, who perform services for the partnership, and deducted them as employee benefit program expenses. The partners are not employees of the partnership."),
      p("What correction should the reviewer make?"),
    ],
    choices: choices(
      "None, because premiums for partners are deductible employee benefits in the same way as premiums for employees.",
      "Remove the deduction, because premiums for partners are nondeductible distributions that partners never include in income.",
      "Keep the deduction and exclude the premiums from the partners' income as employer-provided health coverage.",
      "Treat the premiums as guaranteed payments, deductible by the partnership and included in the partners' income.",
    ),
    answer: "D",
    explanation:
      "Premiums a partnership pays for partners' health insurance in exchange for services are guaranteed payments (Rev. Rul. 91-26). The partnership deducts them as guaranteed payments, not as employee benefits, and reports them on the partners' K-1s. Partners include them in income and may qualify for the self-employed health insurance deduction.",
  },
  {
    id: "reg-partner-basis-liability-decrease",
    blueprint: "V-D-2",
    skill: "Application",
    reference: partnership,
    stem: [
      p("On January 1, 2026, Cruz's basis in his partnership interest was $30,000, including his $20,000 share of partnership liabilities. For 2026, his distributive share of ordinary business income was $15,000 and of tax-exempt income was $2,000. He received a $10,000 cash distribution, and his share of partnership liabilities fell to $8,000 at year-end."),
      p("What is Cruz's basis in his partnership interest on December 31, 2026?"),
    ],
    choices: choices("$25,000", "$35,000", "$37,000", "$47,000"),
    answer: "A",
    explanation:
      "Basis increases by the distributive share of taxable and tax-exempt income ($30,000 + $15,000 + $2,000 = $47,000). It then decreases by the cash distribution ($10,000) and by the $12,000 decrease in his share of liabilities, which is treated as a cash distribution (IRC §752(b)). Ending basis is $25,000, and no gain results because distributions do not exceed basis.",
  },
  {
    id: "reg-contributed-property-with-mortgage",
    blueprint: "V-D-2",
    skill: "Application",
    reference: partnership,
    stem: [
      p("Dee contributed land with an adjusted basis of $40,000 and a fair market value of $100,000 to a new partnership in exchange for a 25% interest. The land was subject to a $30,000 mortgage, which the partnership assumed. The partnership has no other liabilities, and Dee's share of partnership liabilities is 25%."),
      p("What is Dee's basis in her partnership interest?"),
    ],
    choices: choices("$17,500", "$25,000", "$40,000", "$47,500"),
    answer: "A",
    explanation:
      "A partner's basis starts with the adjusted basis of contributed property ($40,000) (IRC §722). It is reduced by the liability the other partners assume, which is treated as a distribution: 75% × $30,000 = $22,500. Basis is $40,000 - $30,000 + $7,500 = $17,500. No gain is recognized because the net decrease does not exceed Dee's basis.",
  },
  {
    id: "reg-llc-default-classification",
    blueprint: "V-E",
    skill: "Remembering and Understanding",
    reference: `${ch}/limited-liability-company`,
    stem: [
      p("A domestic LLC has two members and has never filed Form 8832 or Form 2553. How is it classified for federal income tax purposes?"),
    ],
    choices: choices(
      "As a C corporation",
      "As an S corporation",
      "As a disregarded entity",
      "As a partnership",
    ),
    answer: "D",
    explanation:
      "Under the check-the-box regulations (Reg. §301.7701-3(b)(1)), a domestic eligible entity with two or more members is a partnership by default, and one with a single owner is disregarded. It is taxed as a corporation only if it elects that status on Form 8832, or on Form 2553 if it also elects S status.",
  },
  {
    id: "reg-deductible-contribution-recipient",
    blueprint: "V-F",
    skill: "Remembering and Understanding",
    reference: `${ch}/tax-exempt-organizations`,
    stem: [
      p("Each of the following organizations is exempt from federal income tax. Contributions to which of them are deductible as charitable contributions?"),
    ],
    choices: choices(
      "A social welfare organization exempt under §501(c)(4)",
      "A chamber of commerce exempt under §501(c)(6)",
      "A social club exempt under §501(c)(7)",
      "A literacy program exempt under §501(c)(3)",
    ),
    answer: "D",
    explanation:
      "Contributions are deductible under IRC §170 when made to §501(c)(3) organizations organized and operated for charitable, educational, religious and similar purposes. Social welfare organizations, business leagues such as chambers of commerce and social clubs are exempt, but contributions to them are generally not deductible as charitable contributions; dues to a business league may instead be a business expense.",
  },
  {
    id: "reg-private-foundation-rules",
    blueprint: "V-F",
    skill: "Remembering and Understanding",
    reference: `${ch}/tax-exempt-organizations`,
    stem: [
      p("Which of the following statements about private foundations is correct?"),
    ],
    choices: choices(
      "A private foundation pays no federal tax of any kind on its investment income.",
      "Contributions to a private foundation are never deductible by individual donors.",
      "A newly formed §501(c)(3) organization is presumed to be a public charity unless it notifies the IRS that it is a private foundation.",
      "A private nonoperating foundation must generally distribute about 5% of the value of its investment assets each year.",
    ),
    answer: "D",
    explanation:
      "A private nonoperating foundation must make minimum qualifying distributions based on 5% of the fair market value of assets not used directly for exempt purposes (IRC §4942). Private foundations pay a 1.39% excise tax on net investment income (§4940), contributions to them are deductible under lower AGI limits, and a new §501(c)(3) organization is presumed to be a private foundation unless it shows that it is a public charity (§508(b)).",
  },
];
