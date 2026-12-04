import type { McqQuestion } from "~/exam/types";
import { choices, p, table } from "../build";

/**
 * REG Area IV: Federal Taxation of Individuals (22-32% of the section).
 * Written for this project.
 */
const ch = "/reg/taxation-of-individuals";
const gross = `${ch}/gross-income`;
const review = `${ch}/reviewing-form-1040`;
const adjustments = `${ch}/adjustments-and-deductions`;
const losses = `${ch}/loss-limitations`;
const status = `${ch}/filing-status`;
const credits = `${ch}/tax-computation-and-credits`;

export const regArea4: McqQuestion[] = [
  {
    id: "reg-gross-income-review",
    blueprint: "IV-A",
    skill: "Analysis",
    reference: review,
    stem: [
      p("You are reviewing the draft 2026 Form 1040 of Carmen Vega, who is single. Her client organizer lists the following receipts for 2026:"),
      table(
        ["Wages", "$85,000"],
        ["Interest on City of Dayton general obligation bonds", "$1,200"],
        ["Interest on U.S. Treasury notes", "$800"],
        ["Life insurance proceeds received as beneficiary of her father's policy", "$5,000"],
        ["Alimony from her former spouse under a divorce decree executed in 2021", "$3,000"],
        ["Jury duty pay", "$300"],
        ["Cash prize won in a charity raffle", "$2,000"],
        ["Child support for her daughter", "$6,000"],
      ),
      p("What amount should the return report as gross income?"),
    ],
    choices: choices("$88,100", "$89,300", "$91,100", "$103,300"),
    answer: "A",
    explanation:
      "Gross income includes wages ($85,000), interest on federal obligations ($800), jury duty pay ($300) and prizes ($2,000), for a total of $88,100. Interest on state and local bonds is excluded by IRC §103 and life insurance proceeds paid by reason of death by §101, and child support is not income to the recipient. Alimony under a divorce instrument executed after 2018 is neither deductible by the payer nor included by the recipient.",
  },
  {
    id: "reg-digital-asset-staking-and-exchange",
    blueprint: "IV-A",
    skill: "Application",
    reference: gross,
    stem: [
      p("Nia holds digital assets as investments, not in a trade or business. In 2026, she received staking rewards of ether worth $1,500 when she gained the ability to sell them. Later in 2026, she exchanged one bitcoin, bought in 2022 for $30,000, for ether worth $42,000."),
      p("What must Nia report for 2026 from these transactions?"),
    ],
    choices: choices(
      "$12,000 long-term capital gain, and no income from the staking rewards until she sells them",
      "$1,500 ordinary income, and no gain on the exchange because one digital asset was swapped for another",
      "$13,500 long-term capital gain",
      "$1,500 ordinary income and $12,000 long-term capital gain",
    ),
    answer: "D",
    explanation:
      "Digital assets are property. Under Rev. Rul. 2023-14, a cash-method taxpayer includes staking rewards in gross income as ordinary income at their fair market value when the taxpayer gains dominion and control over them ($1,500). Exchanging one digital asset for another is a taxable disposition; like-kind exchange treatment is limited to real property. The gain is $42,000 - $30,000 = $12,000, long-term because the bitcoin was held more than one year.",
  },
  {
    id: "reg-taxable-social-security-benefits",
    blueprint: "IV-A",
    skill: "Application",
    reference: gross,
    stem: [
      p("In 2026, Harold, who is single, received $16,000 of Social Security benefits, $28,000 of pension and taxable interest income and $2,000 of tax-exempt interest. He has no adjustments to income."),
      p("What amount of Harold's Social Security benefits is included in gross income?"),
    ],
    choices: choices("$4,500", "$7,900", "$8,000", "$13,600"),
    answer: "B",
    explanation:
      "Provisional income is $28,000 + $2,000 tax-exempt interest + 50% × $16,000 = $38,000, which exceeds the $34,000 second base amount for a single filer. Under IRC §86, the taxable amount is the lesser of 85% of benefits ($13,600) or 85% × ($38,000 - $34,000) = $3,400, plus the lesser of $4,500 (50% of the $9,000 range between $25,000 and $34,000) or 50% of benefits ($8,000). That is $3,400 + $4,500 = $7,900.",
  },
  {
    id: "reg-final-return-year-of-death",
    blueprint: "IV-A",
    skill: "Application",
    reference: gross,
    stem: [
      p("Walter, an unmarried cash-method taxpayer, died on August 1, 2026. Before his death, he received wages of $40,000 and dividends of $1,000, and $600 of interest was credited to his savings account and available for withdrawal. After his death, his employer paid his final $3,000 paycheck to his estate, and a bond paid $500 of interest that had accrued before his death."),
      p("What gross income should be reported on Walter's final individual income tax return?"),
    ],
    choices: choices("$40,000", "$41,000", "$41,600", "$45,100"),
    answer: "C",
    explanation:
      "A cash-method decedent's final return includes items actually or constructively received before death: wages of $40,000, dividends of $1,000 and the $600 of interest credited to the account, which was constructively received. Total: $41,600. The final paycheck and accrued bond interest paid after death are income in respect of a decedent (IRC §691), taxed to the estate or beneficiary that receives them.",
  },
  {
    id: "reg-form-1099-da-missing-basis",
    blueprint: "IV-A",
    skill: "Analysis",
    reference: review,
    stem: [
      p("A client received a 2026 Form 1099-DA from a digital asset broker showing gross proceeds of $25,000 from the sale of tokens; the cost basis box is blank. The client's records show she bought the tokens through another platform in 2022 for $9,000 and transferred them to this broker in 2024. The draft return reports a $25,000 short-term capital gain."),
      p("How should the sale be reported?"),
    ],
    choices: choices(
      "As drafted, because the broker reported no basis and the tokens were sold through this broker",
      "As $16,000 of ordinary income, because digital assets are not capital assets",
      "As a $25,000 long-term capital gain, because only basis reported by a broker may be used",
      "As a $16,000 long-term capital gain, using the basis shown in the client's records",
    ),
    answer: "D",
    explanation:
      "Brokers must report basis only for covered digital assets, generally those acquired in the customer's account with that broker on or after January 1, 2026; tokens transferred in from another platform are noncovered, so basis may be left blank. The taxpayer still reports the sale on Form 8949 using her own substantiated basis: $25,000 - $9,000 = $16,000. Tokens held as investments are capital assets, and the gain is long-term because they were held more than one year.",
  },
  {
    id: "reg-cancellation-of-debt-insolvency",
    blueprint: "IV-A",
    skill: "Analysis",
    reference: review,
    stem: [
      p("In 2026, a credit card issuer canceled $12,000 of Jon's debt and issued him Form 1099-C. Immediately before the cancellation, Jon's liabilities totaled $50,000 and the fair market value of his assets was $47,000. He was not in bankruptcy. The draft return excludes the entire $12,000 from income on the ground that Jon was insolvent."),
      p("What amount of canceled debt should be included in Jon's 2026 gross income?"),
    ],
    choices: choices("$0", "$3,000", "$9,000", "$12,000"),
    answer: "C",
    explanation:
      "Canceled debt is gross income unless an exclusion applies. The insolvency exclusion of IRC §108(a)(1)(B) is limited to the amount by which liabilities exceed the fair market value of assets immediately before the discharge: $50,000 - $47,000 = $3,000. The remaining $12,000 - $3,000 = $9,000 is included. The excluded $3,000 reduces tax attributes, reported on Form 982.",
  },
  {
    id: "reg-state-refund-tax-benefit-rule",
    blueprint: "IV-A",
    skill: "Analysis",
    reference: review,
    stem: [
      p("For 2025, Priya, who is single, itemized deductions of $16,500, including $6,000 of state income tax withheld; the SALT limit did not reduce that deduction. Her 2025 standard deduction would have been $15,750. In 2026, she received a $2,000 refund of her 2025 state income tax. The draft 2026 return includes none of the refund in income."),
      p("What amount of the refund should be included in Priya's 2026 gross income?"),
    ],
    choices: choices("$0", "$750", "$1,250", "$2,000"),
    answer: "B",
    explanation:
      "Under the tax benefit rule (IRC §111), a recovery is income only to the extent the earlier deduction reduced tax. Had Priya paid only the correct state tax, her itemized deductions would have been $16,500 - $2,000 = $14,500, and she would have taken the $15,750 standard deduction instead. The overpaid tax therefore reduced her 2025 taxable income by only $16,500 - $15,750 = $750, which is the amount included.",
  },
  {
    id: "reg-partnership-k1-nonpassive-income",
    blueprint: "IV-B",
    skill: "Application",
    reference: `${ch}/pass-through-entity-reporting`,
    stem: [
      p("Dana is a general partner who materially participates in the business of Ridge Partners. Her 2026 Schedule K-1 shows:"),
      table(
        ["Ordinary business income", "$30,000"],
        ["Guaranteed payments for services", "$20,000"],
        ["Interest income", "$1,500"],
        ["Net section 1231 gain", "$4,000"],
        ["Cash distributions", "$25,000"],
      ),
      p("What total amount should Dana report as nonpassive income in Part II of Schedule E (Form 1040)?"),
    ],
    choices: choices("$30,000", "$50,000", "$55,500", "$75,000"),
    answer: "B",
    explanation:
      "A materially participating partner reports ordinary business income ($30,000) and guaranteed payments ($20,000) as nonpassive income in Part II of Schedule E, for $50,000. Interest is reported as interest income on Schedule B, the section 1231 gain goes on Form 4797, and distributions are not income; they reduce basis.",
  },
  {
    id: "reg-s-corp-shareholder-agi",
    blueprint: "IV-B",
    skill: "Application",
    reference: `${ch}/pass-through-entity-reporting`,
    stem: [
      p("Theo owns 40% of the stock of Arc Inc., a calendar-year S corporation, for all of 2026 and is also its employee. For 2026, Arc paid Theo wages of $60,000 and reported the following corporate totals:"),
      table(
        ["Ordinary business income (after deducting Theo's wages)", "$150,000"],
        ["Qualified dividends", "$5,000"],
        ["Net long-term capital gain", "$10,000"],
        ["Charitable contributions", "$3,000"],
        ["Distributions to shareholders, pro rata", "$40,000"],
      ),
      p("Theo has ample stock basis, and Arc has no accumulated earnings and profits. What total amount from Arc is included in Theo's 2026 adjusted gross income?"),
    ],
    choices: choices("$64,800", "$66,000", "$126,000", "$142,000"),
    answer: "C",
    explanation:
      "Theo includes his wages ($60,000) and his 40% pro rata share of the income items: 40% × ($150,000 + $5,000 + $10,000) = $66,000, for a total of $126,000. His $1,200 share of charitable contributions is an itemized deduction, not a reduction of AGI. The $16,000 distribution is a tax-free reduction of stock basis because Arc has no accumulated E&P and Theo has enough basis.",
  },
  {
    id: "reg-adjustments-to-income-review",
    blueprint: "IV-C",
    skill: "Analysis",
    reference: review,
    stem: [
      p("Hana is single and self-employed. She had self-only high-deductible health plan coverage all year and was not eligible for any employer-subsidized health plan. Her MAGI is below every phase-out range that applies. The draft 2026 return claims the following adjustments to income:"),
      table(
        ["Deductible part of self-employment tax", "$6,358"],
        ["HSA contribution, within the annual limit", "$4,000"],
        ["Self-employed health insurance premiums", "$6,000"],
        ["Student loan interest paid", "$3,500"],
        ["Alimony paid under a 2016 divorce decree", "$12,000"],
        ["Child support paid", "$5,000"],
      ),
      p("What is the correct total of Hana's adjustments to income?"),
    ],
    choices: choices("$18,858", "$30,858", "$31,858", "$36,858"),
    answer: "B",
    explanation:
      "Allowed: deductible part of SE tax ($6,358), HSA contribution ($4,000), self-employed health insurance ($6,000), student loan interest limited to the $2,500 statutory maximum (IRC §221) and alimony under a pre-2019 divorce instrument ($12,000), for a total of $30,858. Child support is never deductible.",
  },
  {
    id: "reg-itemized-medical-and-salt-review",
    blueprint: "IV-C",
    skill: "Analysis",
    reference: review,
    stem: [
      p("Sam and Lee Park file jointly for 2026 and report AGI of $120,000. Their draft Schedule A shows itemized deductions of $38,300, made up of the following amounts they paid in 2026:"),
      table(
        ["Unreimbursed medical expenses", "$11,000"],
        ["State income tax", "$7,000"],
        ["Real property tax on their home", "$6,000"],
        ["Annual vehicle registration fee based on vehicle weight", "$300"],
        ["Interest on a $400,000 mortgage used to buy their home", "$14,000"],
      ),
      p("The 2026 limit on state and local tax deductions is $40,400 and is not reduced at their income level. What are the Parks' correct itemized deductions?"),
    ],
    choices: choices("$29,000", "$29,300", "$38,000", "$38,300"),
    answer: "A",
    explanation:
      "Medical expenses are deductible only above 7.5% of AGI: $11,000 - $9,000 = $2,000. State and local taxes are $7,000 + $6,000 = $13,000, within the limit; a registration fee based on weight rather than value is not a deductible personal property tax. Mortgage interest on acquisition debt below $750,000 is fully deductible ($14,000). Total: $2,000 + $13,000 + $14,000 = $29,000.",
  },
  {
    id: "reg-qbi-deduction-below-threshold",
    blueprint: "IV-C",
    skill: "Application",
    reference: adjustments,
    stem: [
      p("Ivy, who is single, operates a retail store as a sole proprietorship. For 2026, the business had qualified business income of $90,000. Ivy's taxable income before the qualified business income deduction is $95,000, which includes a $15,000 net capital gain. The 2026 threshold amount for a single filer is $201,750."),
      p("What is Ivy's 2026 qualified business income deduction?"),
    ],
    choices: choices("$3,000", "$16,000", "$18,000", "$19,000"),
    answer: "B",
    explanation:
      "Below the threshold, the W-2 wage and property limits do not apply. The deduction under IRC §199A is the lesser of 20% of QBI ($18,000) or 20% of taxable income minus net capital gain: 20% × ($95,000 - $15,000) = $16,000.",
  },
  {
    id: "reg-qbi-wage-limit-review",
    blueprint: "IV-C",
    skill: "Analysis",
    reference: review,
    stem: [
      p("Raj and Mina file jointly for 2026. Their taxable income before the qualified business income deduction is $600,000, with no net capital gain. Raj owns a manufacturing business, which is not a specified service trade or business, as a sole proprietorship. The 2026 threshold for joint filers is $403,500, and the limits fully apply above $553,500. The business reported:"),
      table(
        ["Qualified business income", "$300,000"],
        ["W-2 wages paid to employees", "$40,000"],
        ["Unadjusted basis immediately after acquisition of qualified property", "$1,200,000"],
      ),
      p("The draft return shows a QBI deduction of $60,000. What is the correct deduction?"),
    ],
    choices: choices("$20,000", "$30,000", "$40,000", "$60,000"),
    answer: "C",
    explanation:
      "Above the phase-in range, the deduction is the lesser of 20% of QBI ($60,000) or the greater of 50% of W-2 wages ($20,000) or 25% of W-2 wages plus 2.5% of UBIA: $10,000 + $30,000 = $40,000. The deduction is $40,000, which is also below 20% of taxable income ($120,000).",
  },
  {
    id: "reg-mortgage-and-heloc-interest-review",
    blueprint: "IV-C",
    skill: "Analysis",
    reference: review,
    stem: [
      p("Ken and Ada file jointly for 2026 and itemize. In 2021, they borrowed to buy their main home; the loan's average balance in 2026 was $900,000, and they paid $45,000 of interest on it. They also have a home equity line of credit secured by the home, with an average balance of $100,000, which they used to buy a car and pay off credit cards; they paid $6,000 of interest on it. The draft return deducts $51,000 of home mortgage interest."),
      p("What is the correct deduction for qualified residence interest?"),
    ],
    choices: choices("$37,500", "$38,250", "$45,000", "$51,000"),
    answer: "A",
    explanation:
      "Qualified residence interest is limited to interest on acquisition indebtedness of up to $750,000 for debt incurred after December 15, 2017, a limit OBBBA made permanent. Home equity debt not used to buy, build or substantially improve the home produces no deductible interest. The deduction is $45,000 × $750,000 / $900,000 = $37,500.",
  },
  {
    id: "reg-charitable-floor-2026",
    blueprint: "IV-C",
    skill: "Application",
    reference: adjustments,
    stem: [
      p("In 2026, Olga, who is single and itemizes, has AGI of $120,000. She gave $4,000 of cash to a public charity and also gave it publicly traded stock she had held for two years, with a fair market value of $5,000 and a basis of $2,000. She made no other contributions."),
      p("What is Olga's 2026 charitable contribution deduction?"),
    ],
    choices: choices("$5,400", "$6,000", "$8,400", "$9,000"),
    answer: "C",
    explanation:
      "Long-term capital gain property given to a public charity is deducted at fair market value ($5,000), subject to a 30%-of-AGI limit that does not bind here. Total contributions are $9,000. Beginning in 2026, itemized charitable deductions are allowed only to the extent they exceed 0.5% of the contribution base (IRC §170(b)(1)(I)): 0.5% × $120,000 = $600. Deduction: $9,000 - $600 = $8,400.",
  },
  {
    id: "reg-qualified-overtime-deduction",
    blueprint: "IV-C",
    skill: "Application",
    reference: adjustments,
    stem: [
      p("Luis, who is single, is an hourly employee who is not exempt from the overtime rules of the Fair Labor Standards Act. His regular rate is $28 per hour. In 2026, he worked 300 overtime hours, paid at one and one-half times his regular rate as the FLSA requires, and his employer separately reported his qualified overtime compensation. Luis's MAGI is $80,000."),
      p("What is Luis's 2026 deduction for qualified overtime compensation?"),
    ],
    choices: choices("$4,200", "$8,400", "$12,500", "$12,600"),
    answer: "A",
    explanation:
      "IRC §225 allows a deduction for qualified overtime compensation, which is only the premium portion of FLSA overtime pay above the regular rate: $28 × 0.5 × 300 hours = $4,200. The cap of $12,500 ($25,000 on a joint return) and the phase-out above $150,000 of MAGI do not limit Luis. The deduction is available whether or not he itemizes.",
  },
  {
    id: "reg-capital-loss-carryover-character",
    blueprint: "IV-D",
    skill: "Analysis",
    reference: review,
    stem: [
      p("You are reviewing the 2026 Schedule D of Fay, who is single. She brought in a $2,000 short-term capital loss carryover from 2025 and had the following 2026 transactions:"),
      table(
        ["Short-term capital gains", "$4,000"],
        ["Short-term capital losses", "$10,000"],
        ["Long-term capital gains", "$3,000"],
        ["Long-term capital losses", "$5,000"],
      ),
      p("After the 2026 capital loss deduction, what capital loss carryover does Fay have to 2027?"),
    ],
    choices: choices(
      "$5,000 short-term and $2,000 long-term",
      "$5,600 short-term and $1,400 long-term",
      "$7,000 short-term",
      "$8,000 short-term and $2,000 long-term",
    ),
    answer: "A",
    explanation:
      "Net short-term loss is $4,000 - $10,000 - $2,000 carryover = $8,000; net long-term loss is $3,000 - $5,000 = $2,000. Fay deducts $3,000 against ordinary income (IRC §1211(b)), taken first from the short-term loss. The carryover keeps its character: $8,000 - $3,000 = $5,000 short-term and $2,000 long-term (§1212(b)).",
  },
  {
    id: "reg-s-corp-loss-basis-limit",
    blueprint: "IV-D",
    skill: "Application",
    reference: losses,
    stem: [
      p("Amy owns all the stock of Kite Inc., an S corporation. On January 1, 2026, her stock basis was $18,000, and Kite owed her $10,000 on a loan she made to it directly. Amy also personally guaranteed a $50,000 bank loan to Kite. For 2026, Kite reported a $40,000 ordinary loss, had no other items and made no distributions."),
      p("Ignoring the at-risk, passive activity and excess business loss rules, how much of the loss may Amy deduct for 2026?"),
    ],
    choices: choices("$12,000", "$18,000", "$28,000", "$40,000"),
    answer: "C",
    explanation:
      "An S corporation shareholder may deduct losses up to the sum of stock basis and basis in debt the corporation owes directly to the shareholder (IRC §1366(d)(1)): $18,000 + $10,000 = $28,000. Guaranteeing a third-party loan does not create debt basis unless the shareholder actually pays on the guarantee. The remaining $12,000 is suspended and carried forward.",
  },
  {
    id: "reg-rental-loss-active-participation-review",
    blueprint: "IV-D",
    skill: "Analysis",
    reference: review,
    stem: [
      p("Rita and Joe file jointly for 2026. They own a rental house and actively participate in managing it, but neither is a real estate professional. The rental produced a $30,000 loss, they have no other passive activities, and their MAGI is $130,000. The draft return deducts $25,000 of the rental loss."),
      p("How much of the rental loss may they deduct for 2026?"),
    ],
    choices: choices("$0", "$10,000", "$25,000", "$30,000"),
    answer: "B",
    explanation:
      "The special allowance for active participation in rental real estate is $25,000, reduced by 50% of MAGI above $100,000 (IRC §469(i)): $25,000 - 50% × ($130,000 - $100,000) = $10,000. The remaining $20,000 is a suspended passive loss carried forward.",
  },
  {
    id: "reg-hobby-activity-review",
    blueprint: "IV-D",
    skill: "Analysis",
    reference: losses,
    stem: [
      p("Nell sells handmade pottery as a pastime. Based on the §183 factors, the activity is not engaged in for profit. In 2026, she sold pottery for $6,500 and spent $9,200 on clay, a kiln and craft fairs. The draft return reports a $2,700 loss on Schedule C."),
      p("How should the activity be reported for 2026?"),
    ],
    choices: choices(
      "Keep the $2,700 Schedule C loss as drafted.",
      "Report the $6,500 as income and deduct expenses up to $6,500, so the activity nets to zero.",
      "Leave both the income and the expenses off the return, because hobby results are not reported.",
      "Report the $6,500 as income and deduct none of the expenses.",
    ),
    answer: "D",
    explanation:
      "Gross income from a hobby is fully taxable. Expenses of an activity not engaged in for profit are allowable only as miscellaneous itemized deductions, which were suspended for 2018 through 2025 and permanently eliminated by OBBBA, so none of the $9,200 is deductible. A Schedule C loss is not allowed.",
  },
  {
    id: "reg-disallowed-losses-review",
    blueprint: "IV-D",
    skill: "Analysis",
    reference: review,
    stem: [
      p("A client's draft 2026 return claims the following capital losses:"),
      table(
        ["Loss on sale of his personal car", "$4,000"],
        ["Loss on sale of stock to his brother", "$3,000"],
        ["Loss on sale of bitcoin, repurchased 10 days later", "$2,000"],
        ["Loss on sale of stock to an unrelated party, repurchased 40 days later", "$1,500"],
      ),
      p("What total amount of these losses is allowed?"),
    ],
    choices: choices("$1,500", "$3,500", "$6,500", "$10,500"),
    answer: "B",
    explanation:
      "Losses on personal-use property are not deductible, and a loss on a sale to a sibling is disallowed under IRC §267. The wash sale rule of §1091 applies to stock and securities, not to bitcoin, and the stock repurchase came more than 30 days after the sale. Allowed: $2,000 + $1,500 = $3,500.",
  },
  {
    id: "reg-qualifying-relative-relationship",
    blueprint: "IV-E",
    skill: "Remembering and Understanding",
    reference: status,
    stem: [
      p("Assume the gross income and support tests are met and none of the following persons is anyone's qualifying child. Which of them can be Jill's qualifying relative even though the person did not live with Jill during the year?"),
    ],
    choices: choices(
      "Jill's cousin, who lived in his own apartment all year.",
      "Jill's close friend, who lived in Jill's home for the last four months of the year.",
      "Jill's former college roommate, who lived in a nursing home all year.",
      "Jill's mother-in-law, who lived in her own home all year.",
    ),
    answer: "D",
    explanation:
      "A qualifying relative must either have a listed family relationship to the taxpayer or live in the taxpayer's household for the entire year (IRC §152(d)(2)). In-laws are listed relatives, so the mother-in-law qualifies without living with Jill. Cousins are not listed relatives, and an unrelated person must be a member of the household for the full year.",
  },
  {
    id: "reg-qualifying-surviving-spouse-status",
    blueprint: "IV-E",
    skill: "Application",
    reference: status,
    stem: [
      p("Marco's wife died in 2025. He has not remarried. His 10-year-old son, whom he claims as a dependent, lived with him all of 2026 in a home Marco owns and maintains."),
      p("What is Marco's most favorable filing status for 2026?"),
    ],
    choices: choices(
      "Single",
      "Head of household",
      "Married filing jointly",
      "Qualifying surviving spouse",
    ),
    answer: "D",
    explanation:
      "A widow or widower may file jointly for the year of the spouse's death (2025). For the two following years, a taxpayer who has not remarried and maintains a home for a dependent child may file as a qualifying surviving spouse (IRC §2(a)), which uses the joint return rates and standard deduction and is more favorable than head of household.",
  },
  {
    id: "reg-head-of-household-requirement",
    blueprint: "IV-E",
    skill: "Remembering and Understanding",
    reference: status,
    stem: [
      p("Which of the following is a requirement for filing as head of household?"),
    ],
    choices: choices(
      "The taxpayer must have been unmarried for every day of the tax year.",
      "The qualifying person must live in the taxpayer's home for the entire tax year.",
      "The taxpayer must pay more than half the cost of keeping up the home for the year.",
      "The taxpayer must provide all of the qualifying person's financial support.",
    ),
    answer: "C",
    explanation:
      "Head of household status requires that the taxpayer be unmarried or considered unmarried at year-end and pay more than half the cost of keeping up a home that is the principal home of a qualifying person for more than half the year (IRC §2(b)). A married taxpayer living apart from the spouse for the last six months can be considered unmarried, a dependent parent need not live with the taxpayer, and full support is not required.",
  },
  {
    id: "reg-refundable-credit",
    blueprint: "IV-F",
    skill: "Remembering and Understanding",
    reference: credits,
    stem: [
      p("Which of the following individual tax credits is refundable?"),
    ],
    choices: choices(
      "The earned income credit",
      "The credit for child and dependent care expenses",
      "The lifetime learning credit",
      "The credit for the elderly or the disabled",
    ),
    answer: "A",
    explanation:
      "The earned income credit is refundable, so any excess over tax liability is paid to the taxpayer. The child and dependent care credit, the lifetime learning credit and the credit for the elderly or disabled are nonrefundable and can only reduce tax to zero.",
  },
  {
    id: "reg-estimated-tax-safe-harbor",
    blueprint: "IV-F",
    skill: "Application",
    reference: credits,
    stem: [
      p("Gina's 2025 return, which covered a full 12-month year, showed AGI of $180,000 and total tax of $40,000. Her total tax for 2026 will be $50,000."),
      p("What is the smallest total of timely 2026 withholding and estimated tax payments, paid in equal installments, that avoids an underpayment penalty?"),
    ],
    choices: choices("$40,000", "$44,000", "$45,000", "$50,000"),
    answer: "B",
    explanation:
      "The required annual payment is the lesser of 90% of the current-year tax ($45,000) or 100% of the prior-year tax, increased to 110% when prior-year AGI exceeded $150,000 (IRC §6654(d)(1)(C)): 110% × $40,000 = $44,000. The lesser amount is $44,000.",
  },
  {
    id: "reg-net-investment-income-tax",
    blueprint: "IV-F",
    skill: "Application",
    reference: `${ch}/other-individual-taxes`,
    stem: [
      p("Zoe, who is single, had the following income in 2026 and no adjustments to income or investment expenses:"),
      table(
        ["Wages", "$180,000"],
        ["Taxable interest and dividends", "$20,000"],
        ["Net rental income (not from a trade or business)", "$15,000"],
        ["Tax-exempt municipal bond interest", "$5,000"],
      ),
      p("What is Zoe's 2026 net investment income tax?"),
    ],
    choices: choices("$570", "$760", "$1,330", "$1,520"),
    answer: "A",
    explanation:
      "The 3.8% tax of IRC §1411 applies to the lesser of net investment income or MAGI above $200,000 for a single filer. Net investment income is $20,000 + $15,000 = $35,000; tax-exempt interest is excluded from both NII and MAGI. MAGI is $215,000, so the excess is $15,000. Tax: 3.8% × $15,000 = $570.",
  },
];
