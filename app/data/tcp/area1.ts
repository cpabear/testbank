import type { McqQuestion } from "~/exam/types";
import { choices, p, table } from "../build";

/**
 * TCP Area I: Tax Compliance and Planning for Individuals and Personal
 * Financial Planning (30-40% of the section). Written for this project.
 * Tax law: the Internal Revenue Code as amended by H.R. 1 (P.L. 119-21),
 * testable in TCP since July 1, 2026.
 */
const ind = "/tcp/individual-compliance-and-tax-planning";
const yearEnd = `${ind}/year-end-tax-planning`;
const losses = "/tcp/passive-activity-and-at-risk-loss-limitations";
const gift = "/tcp/gift-taxation";
const pfp = "/tcp/personal-financial-planning";

export const tcpArea1: McqQuestion[] = [
  // A. Individual compliance and planning: gross income, AGI, taxable income, estimated taxes
  {
    id: "tcp-iso-exercise-amt",
    blueprint: "I-A",
    skill: "Application",
    reference: ind,
    stem: [
      p("In March 2026, Delphine exercises incentive stock options to buy 2,000 shares of her employer's stock at $15 per share, when the stock trades at $42 per share. She still holds the shares at the end of 2026."),
      p("How does the exercise affect Delphine's 2026 taxable income and her alternative minimum taxable income (AMTI)?"),
    ],
    choices: choices(
      "Taxable income increases by $54,000 of wages, and there is no separate AMT adjustment.",
      "Taxable income is unchanged, and AMTI increases by $30,000.",
      "Taxable income is unchanged, and AMTI increases by $54,000.",
      "Taxable income is unchanged, and AMTI increases by $84,000.",
    ),
    answer: "C",
    explanation:
      "Exercising an ISO produces no regular taxable income (IRC §421(a)). For the AMT, the bargain element, ($42 - $15) × 2,000 = $54,000, is a positive adjustment in the year of exercise because §56(b)(3) denies §421 treatment for AMT purposes. $30,000 is the exercise price paid, and $84,000 is the full value of the shares, neither of which is the bargain element.",
  },
  {
    id: "tcp-iso-disqualifying-sale",
    blueprint: "I-A",
    skill: "Application",
    reference: ind,
    stem: [
      p("On February 10, 2026, Jovan exercised incentive stock options to buy 1,000 shares at $20 per share, when the shares were worth $35 each. The stock price then fell, and on November 5, 2026, he sold all 1,000 shares for $31 per share."),
      p("What should Jovan report for 2026 as a result of the exercise and sale?"),
    ],
    choices: choices(
      "$15,000 of ordinary income and a $4,000 short-term capital loss.",
      "$11,000 of short-term capital gain and no ordinary income.",
      "$15,000 of ordinary income and a $15,000 positive AMT adjustment.",
      "$11,000 of ordinary income and no capital gain or loss.",
    ),
    answer: "D",
    explanation:
      "Selling within one year of exercise is a disqualifying disposition, so the bargain element becomes ordinary compensation income in the year of sale (IRC §421(b)). When the sale price is below the value at exercise, the ordinary income is limited to the actual gain, $31,000 - $20,000 = $11,000 (§422(c)(2)), and no capital loss results. Because the exercise and the sale fall in the same year, there is no AMT adjustment.",
  },
  {
    id: "tcp-section-83b-election",
    blueprint: "I-A",
    skill: "Application",
    reference: ind,
    stem: [
      p("On March 1, 2023, Kestrel Labs granted Odette 2,000 restricted shares worth $4 each, subject to forfeiture unless she remained employed until March 1, 2026. Odette paid nothing for the shares and filed a timely §83(b) election. The shares vested on March 1, 2026, when they were worth $25 each, and she sold all of them on October 1, 2027, for $40 each."),
      p("Over the life of the award, how much ordinary income and long-term capital gain does Odette report in total?"),
    ],
    choices: choices(
      "$0 of ordinary income and $80,000 of long-term capital gain.",
      "$8,000 of ordinary income and $72,000 of long-term capital gain.",
      "$8,000 of ordinary income and $80,000 of long-term capital gain.",
      "$50,000 of ordinary income and $30,000 of long-term capital gain.",
    ),
    answer: "B",
    explanation:
      "The §83(b) election taxes the shares' value at grant, 2,000 × $4 = $8,000, as ordinary income in 2023, gives Odette an $8,000 basis, and starts the holding period at grant. Vesting is then not a taxable event, and the 2027 sale produces long-term capital gain of $80,000 - $8,000 = $72,000. Without the election she would have had $50,000 of ordinary income at vesting and $30,000 of gain on the sale.",
  },
  {
    id: "tcp-amti-itemized-add-back",
    blueprint: "I-A",
    skill: "Remembering and Understanding",
    reference: ind,
    stem: [
      p("An individual itemizes deductions on her 2026 return. Which of the following itemized deductions must be added back in computing her alternative minimum taxable income?"),
    ],
    choices: choices(
      "State and local income and property taxes.",
      "Interest on acquisition debt secured by her principal residence.",
      "Cash contributions to a public charity.",
      "Medical expenses in excess of 7.5% of adjusted gross income.",
    ),
    answer: "A",
    explanation:
      "IRC §56(b)(1)(A) disallows the itemized deduction for state and local taxes in computing AMTI. Qualified housing interest on acquisition debt and charitable contributions remain deductible for the AMT, and medical expenses use the same 7.5%-of-AGI floor for both the regular tax and the AMT.",
  },
  {
    id: "tcp-kiddie-tax-computation",
    blueprint: "I-A",
    skill: "Application",
    reference: ind,
    stem: [
      p("Wren, age 15, is claimed as a dependent by her parents. For 2026 her only income is $9,500 of taxable interest, and she has no earned income. Assume the 2026 amounts: the first $1,350 of a dependent child's unearned income is offset by her standard deduction, and the next $1,350 is taxed at the child's own rate."),
      p("Wren's own rate is 10%, and her parents' marginal rate is 32% throughout the relevant range. What is Wren's 2026 federal income tax?"),
    ],
    choices: choices("$815", "$2,311", "$2,608", "$3,040"),
    answer: "B",
    explanation:
      "Under the kiddie tax (IRC §1(g)), net unearned income above $2,700 ($9,500 - $2,700 = $6,800) is taxed at the parents' 32% rate, or $2,176. Of her $8,150 of taxable income, the remaining $1,350 is taxed at her own 10% rate, or $135, for a total of $2,311. $815 ignores the kiddie tax, $2,608 taxes all $8,150 at 32%, and $3,040 also ignores the standard deduction.",
  },
  {
    id: "tcp-below-market-employee-loan",
    blueprint: "I-A",
    skill: "Application",
    reference: ind,
    stem: [
      p("On January 1, 2026, Coastline Freight Inc. lent $150,000 to Tavi, an employee who owns none of its stock, as a demand loan bearing 1% interest payable annually. The loan was outstanding all year, the blended annual applicable federal rate for 2026 is 4.5%, and tax avoidance is not a principal purpose of the loan."),
      p("How much compensation income must Tavi report for 2026 because of the loan?"),
    ],
    choices: choices("$0", "$1,500", "$5,250", "$6,750"),
    answer: "C",
    explanation:
      "Under IRC §7872, a compensation-related demand loan above $10,000 is recast at the AFR. The forgone interest is $150,000 × (4.5% - 1%) = $5,250, treated as compensation paid to Tavi and then paid back as interest. Coastline deducts the compensation and reports the interest. $1,500 is the interest actually charged, and $6,750 ignores it.",
  },
  {
    id: "tcp-feie-stacking-self-employment",
    blueprint: "I-A",
    skill: "Application",
    reference: ind,
    stem: [
      p("Ansel, a U.S. citizen, lived in Singapore for all of 2026 and meets the bona fide residence test. He earned $150,000 of net self-employment income from consulting work performed in Singapore and $4,000 of interest from a Singapore bank. The United States has no totalization agreement with Singapore. He elects the foreign earned income exclusion; assume the 2026 exclusion limit is $132,900."),
      p("Which of the following statements is correct?"),
    ],
    choices: choices(
      "The $17,100 of earnings not excluded is taxed at the rates that would apply if the excluded income were included.",
      "The $4,000 of interest is also excludable because he met the bona fide residence test.",
      "The exclusion also removes $132,900 from his net earnings subject to self-employment tax.",
      "He may claim a foreign tax credit for the Singapore income tax on the excluded earnings.",
    ),
    answer: "A",
    explanation:
      "Under the stacking rule of IRC §911(f), income that is not excluded is taxed at the rates that would apply if the excluded amount were still included, so the $17,100 does not start in the 10% bracket. The exclusion covers only earned income, not interest; it does not reduce net earnings for self-employment tax; and §911(d)(6) denies a credit for foreign taxes allocable to excluded income.",
  },
  {
    id: "tcp-hsa-payroll-fica-savings",
    blueprint: "I-A",
    skill: "Application",
    reference: ind,
    stem: [
      p("Liesel has family coverage under a high-deductible health plan and plans to contribute $8,000 to her HSA for 2026, within the family limit. She can contribute through her employer's cafeteria plan by salary reduction, or contribute directly and deduct the amount."),
      p("Her marginal income tax rate is 24%, her wages are below the Social Security wage base, and the employee share of FICA is 7.65%. How much more federal tax does she save by contributing through payroll rather than directly?"),
    ],
    choices: choices("$0", "$612", "$1,920", "$2,532"),
    answer: "B",
    explanation:
      "A direct contribution is deductible for AGI (IRC §223), saving $8,000 × 24% = $1,920 of income tax but no FICA. A salary-reduction contribution through a cafeteria plan is excluded from wages for both income tax and FICA (§106(d), §3121(a)(2)), so it also saves $8,000 × 7.65% = $612. $2,532 is the total saving through payroll, not the difference.",
  },
  {
    id: "tcp-dependent-care-fsa-versus-credit",
    blueprint: "I-A",
    skill: "Application",
    reference: ind,
    stem: [
      p("Mateo and Ines file jointly with 2026 AGI of $260,000 and a 24% marginal rate. They pay $12,000 a year for day care for their two children, ages 3 and 5. Mateo's employer offers a dependent care FSA that allows the largest exclusion permitted for 2026. At their AGI, the child and dependent care credit rate is 20%."),
      p("Ignoring payroll taxes, how much more federal income tax would they save by electing the maximum dependent care FSA than by claiming only the credit?"),
    ],
    choices: choices("$200", "$600", "$1,500", "$1,800"),
    answer: "B",
    explanation:
      "Starting in 2026, H.R. 1 raised the §129 exclusion to $7,500, which saves $7,500 × 24% = $1,800. Excluded amounts reduce the $6,000 two-child expense cap for the credit (IRC §21(c)), so no credit remains. Credit only: 20% × $6,000 = $1,200. The FSA saves $600 more. $200 uses the old $5,000 limit, $1,500 allows a credit on the other $4,500 of expenses without reducing the $6,000 cap, and $1,800 allows the full credit on top of the exclusion.",
  },
  {
    id: "tcp-estimated-tax-prior-year-safe-harbor",
    blueprint: "I-A",
    skill: "Application",
    reference: ind,
    stem: [
      p("Rosalind's 2025 AGI was $210,000, and her 2025 tax was $36,000. She projects 2026 tax of $52,000, of which $12,000 will be withheld from her wages."),
      p("What is the minimum total of 2026 estimated tax payments, made in four equal installments, that avoids an underpayment penalty?"),
    ],
    choices: choices("$27,600", "$34,800", "$39,600", "$40,000"),
    answer: "A",
    explanation:
      "The required annual payment is the lesser of 90% of the current year's tax ($46,800) or 110% of the prior year's tax, because prior-year AGI exceeded $150,000 ($39,600) (IRC §6654(d)). Withholding covers $12,000, so estimates must total $39,600 - $12,000 = $27,600, or $6,900 a quarter. $34,800 uses the 90% test, $39,600 ignores withholding, and $40,000 uses 100% of the current year.",
  },
  {
    id: "tcp-salt-cap-phasedown",
    blueprint: "I-A",
    skill: "Application",
    reference: ind,
    stem: [
      p("In 2026, Barnaby, who files as single, has modified AGI of $560,000 and pays $26,000 of state income and real property taxes. He itemizes deductions."),
      p("Assume that for 2026 the cap on the deduction for state and local taxes is $40,400, reduced by 30% of modified AGI over $505,000, but not below $10,000. What is Barnaby's deduction for state and local taxes?"),
    ],
    choices: choices("$9,500", "$10,000", "$23,900", "$26,000"),
    answer: "C",
    explanation:
      "Under IRC §164(b)(7) as amended by H.R. 1, the cap is reduced by 30% × ($560,000 - $505,000) = $16,500, to $23,900, which is above the $10,000 floor. The deduction is the lesser of the taxes paid ($26,000) or the reduced cap ($23,900). $9,500 subtracts the reduction from the taxes paid instead of from the cap.",
  },
  {
    id: "tcp-charitable-property-selection",
    blueprint: "I-A",
    skill: "Analysis",
    reference: yearEnd,
    stem: [
      p("Juniper, who is in the 35% bracket, wants to give property or cash worth $40,000 to a public charity in 2026. She has already realized $20,000 of short-term capital gains this year and has no other capital transactions planned. Her AGI is high enough that the percentage limits do not bind, and the 0.5% floor reduces her deduction equally under any plan. She owns three stocks, each worth $40,000:"),
      table(
        ["Stock P", "Basis $8,000; held 4 years"],
        ["Stock Q", "Basis $25,000; held 7 months"],
        ["Stock R", "Basis $55,000; held 3 years"],
      ),
      p("Which plan produces the lowest 2026 federal income tax?"),
    ],
    choices: choices(
      "Donate Stock P.",
      "Donate Stock Q.",
      "Donate Stock R.",
      "Sell Stock R and donate the $40,000 of proceeds.",
    ),
    answer: "D",
    explanation:
      "Selling Stock R gives a $40,000 cash deduction plus a $15,000 long-term capital loss that offsets her short-term gains, reducing taxable income by $55,000. Donating Stock P gives a $40,000 deduction (long-term property at FMV) but no additional benefit this year. Stock Q is ordinary income property, deductible only at its $25,000 basis (IRC §170(e)(1)(A)). Donating Stock R gives a $40,000 deduction and forfeits the loss.",
  },
  {
    id: "tcp-bunching-donor-advised-fund",
    blueprint: "I-A",
    skill: "Analysis",
    reference: yearEnd,
    stem: [
      p("Corwin and Della file jointly with AGI of $150,000 every year. Each year they pay $9,000 of state and local taxes and $7,000 of mortgage interest, and they give $12,000 in cash directly to public charities."),
      p("Their adviser suggests contributing $24,000 to a donor-advised fund in Year 1, which would make grants to their charities over both years, and making no direct gifts in Year 2. Assume the 2026 standard deduction of $32,200 and 2026 law apply in both years."),
      p("Compared with giving $12,000 directly each year, by how much does the donor-advised fund plan increase their total deductions for the two years?"),
    ],
    choices: choices("$3,050", "$3,800", "$7,050", "$7,800"),
    answer: "A",
    explanation:
      "Giving directly, itemized deductions would be $9,000 + $7,000 + ($12,000 - $750 floor) = $27,250, so each year they take $32,200 plus the $2,000 non-itemizer deduction for cash gifts to public charities, $68,400 in all. With the fund, Year 1 itemized deductions are $16,000 + ($24,000 - $750) = $39,250, and Year 2 is $32,200 with no non-itemizer deduction, $71,450 in all: $3,050 more. The 0.5% floor is 0.5% × $150,000. $3,800 ignores the floor, and $7,050 and $7,800 ignore the non-itemizer deduction.",
  },
  {
    id: "tcp-rate-increase-timing",
    blueprint: "I-A",
    skill: "Analysis",
    reference: yearEnd,
    stem: [
      p("Halvard, a single taxpayer in the 24% bracket for 2026, will be promoted on January 1, 2027, and expects to be in the 35% bracket from then on. He itemizes deductions in both years."),
      p("Which of the following year-end moves is most likely to reduce his combined 2026 and 2027 federal income tax?"),
    ],
    choices: choices(
      "Paying in December 2026 the state estimated income tax installment due in January 2027.",
      "Exercising vested nonqualified stock options in December 2026 rather than January 2027.",
      "Making in December 2026 the charitable gifts he had planned for 2027.",
      "Asking his employer to pay his 2026 year-end bonus in January 2027 instead of December.",
    ),
    answer: "B",
    explanation:
      "When next year's rate will be higher, the plan is to accelerate income and defer deductions. Exercising nonqualified options in December taxes the bargain element at 24% instead of 35%. Prepaying state tax or charitable gifts moves deductions into the lower-rate year, and deferring the bonus moves income into the higher-rate year; each of these increases the two-year tax.",
  },
  {
    id: "tcp-overtime-deduction-phaseout",
    blueprint: "I-A",
    skill: "Application",
    reference: ind,
    stem: [
      p("Fenna, a single filer, has 2026 modified AGI of $186,000, which includes $11,000 of qualified overtime compensation (the premium pay required by the Fair Labor Standards Act) reported on her Form W-2."),
      p("What is Fenna's 2026 deduction for qualified overtime compensation?"),
    ],
    choices: choices("$3,800", "$7,400", "$11,000", "$12,500"),
    answer: "B",
    explanation:
      "IRC §225, added by H.R. 1 for 2025 through 2028, allows a deduction of up to $12,500 ($25,000 on a joint return) for qualified overtime compensation, reduced by $100 for each $1,000 of modified AGI over $150,000. The reduction is 36 × $100 = $3,600, leaving $11,000 - $3,600 = $7,400. $3,800 uses the $200-per-$1,000 rate of the car loan interest deduction.",
  },

  // B. Passive activity and at-risk loss limitations
  {
    id: "tcp-at-risk-nonrecourse-debt",
    blueprint: "I-B",
    skill: "Analysis",
    reference: losses,
    stem: [
      p("At the start of 2026, Petra contributed $30,000 of cash for a limited partnership interest in Harrow Ventures LP, which operates a chain of fitness studios. Her share of the partnership's liabilities is $25,000 of nonrecourse debt that is not qualified nonrecourse financing. Her share of the partnership's 2026 ordinary loss is $48,000, and she has no other partnership items."),
      p("A draft workpaper suspends $18,000 of the loss under the basis limitation. How should the loss be treated under the basis and at-risk limitations?"),
    ],
    choices: choices(
      "$18,000 is suspended under the basis limitation, and $30,000 moves on to the at-risk test.",
      "None is suspended under the basis or at-risk limits; all $48,000 moves on to the passive activity rules.",
      "$18,000 is suspended under the at-risk rules, and $30,000 moves on to the passive activity rules.",
      "$23,000 is suspended under the at-risk rules, and $25,000 moves on to the passive activity rules.",
    ),
    answer: "C",
    explanation:
      "Petra's outside basis is $30,000 + $25,000 share of liabilities = $55,000 (IRC §752), so the whole $48,000 clears the basis limit of §704(d). Her amount at risk excludes nonrecourse debt that is not qualified nonrecourse financing (§465(b)), so it is $30,000. The other $18,000 is suspended under §465, and the $30,000 that clears goes on to the passive activity rules.",
  },
  {
    id: "tcp-rental-loss-allowance-phaseout",
    blueprint: "I-B",
    skill: "Application",
    reference: losses,
    stem: [
      p("Orrin owns 100% of a rental house and actively participates in managing it. In 2026 the rental produces a $21,000 loss. Orrin's modified AGI, computed without the rental loss, is $132,000, and he has no passive income."),
      p("How much of the rental loss may Orrin deduct in 2026?"),
    ],
    choices: choices("$0", "$5,000", "$9,000", "$16,000"),
    answer: "C",
    explanation:
      "The $25,000 allowance for actively managed rental real estate is reduced by 50% of modified AGI over $100,000 (IRC §469(i)): 50% × $32,000 = $16,000, leaving $9,000. Orrin deducts $9,000, and the remaining $12,000 is suspended. $16,000 is the reduction itself, and $5,000 subtracts it from the loss instead of from the allowance.",
  },
  {
    id: "tcp-passive-loss-allocation",
    blueprint: "I-B",
    skill: "Application",
    reference: losses,
    stem: [
      p("Ivo has three passive activities and also receives $12,000 of dividends. His 2026 results from the activities are:"),
      table(
        ["Activity A", "$18,000 income"],
        ["Activity B", "$30,000 loss"],
        ["Activity C", "$10,000 loss"],
      ),
      p("How much suspended passive loss is allocated to Activity C at the end of 2026?"),
    ],
    choices: choices("$0", "$2,500", "$5,500", "$10,000"),
    answer: "C",
    explanation:
      "Dividends are portfolio income, not passive income (IRC §469(e)(1)). The net passive loss is $18,000 - $40,000 = $22,000, which is suspended and allocated among the loss activities in proportion to their losses: $22,000 × $10,000 / $40,000 = $5,500 to Activity C. $2,500 wrongly treats the dividends as passive income.",
  },
  {
    id: "tcp-passive-suspended-loss-release",
    blueprint: "I-B",
    skill: "Application",
    reference: losses,
    stem: [
      p("Kestra has $50,000 of suspended passive losses from a limited partnership interest. In 2026 she sells her entire interest to an unrelated buyer in a fully taxable sale, recognizing a $14,000 gain. She also has $6,000 of net income from another passive activity and $120,000 of wages."),
      p("How much of the $50,000 of suspended losses may Kestra deduct in 2026?"),
    ],
    choices: choices("$14,000", "$20,000", "$36,000", "$50,000"),
    answer: "D",
    explanation:
      "A fully taxable disposition of the entire interest to an unrelated party frees all suspended losses from that activity (IRC §469(g)(1)(A)). They offset the $14,000 gain and the $6,000 of other passive income first, and the remaining $30,000 is treated as nonpassive and offsets her wages. All $50,000 is deductible.",
  },
  {
    id: "tcp-loss-limitation-allocation",
    blueprint: "I-B",
    skill: "Analysis",
    reference: "/tcp/entity-tax-compliance/reviewing-basis-schedules",
    stem: [
      p("Silas is a limited partner in Fenwick Ventures LP, a business in which he does not materially participate. Before his share of the 2026 loss, his outside basis is $70,000: $40,000 of cash he contributed plus a $30,000 share of partnership nonrecourse debt that is not qualified nonrecourse financing. He has no prior suspended losses, no other passive activities, and no other business income or losses."),
      p("His share of the partnership's 2026 ordinary loss is $85,000. How should the loss be classified for 2026?"),
    ],
    choices: choices(
      "Suspended under the basis limit $15,000; under the at-risk rules $0; under the passive rules $70,000; allowed $0.",
      "Suspended under the basis limit $0; under the at-risk rules $45,000; under the passive rules $40,000; allowed $0.",
      "Suspended under the basis limit $15,000; under the at-risk rules $30,000; under the passive rules $0; allowed $40,000.",
      "Suspended under the basis limit $15,000; under the at-risk rules $30,000; under the passive rules $40,000; allowed $0.",
    ),
    answer: "D",
    explanation:
      "Apply the limits in order. Basis (IRC §704(d)) allows $70,000, suspending $15,000. The amount at risk is only the $40,000 of cash (§465(b)), so $30,000 more is suspended. The $40,000 that clears both is passive, and with no passive income it is suspended under §469. Nothing is allowed in 2026.",
  },
  {
    id: "tcp-real-estate-professional-tests",
    blueprint: "I-B",
    skill: "Application",
    reference: losses,
    stem: [
      p("Which of the following taxpayers qualifies as a real estate professional under IRC §469(c)(7) for 2026?"),
    ],
    choices: choices(
      "Nell, an employed engineer who works 1,900 hours at her job and spends 800 hours managing her rental properties.",
      "Ravi, who owns 2% of the real estate brokerage that employs him and works 1,800 hours there as a sales agent, with no other work.",
      "Quint and his spouse, both full-time teachers, who spend 420 and 400 hours, respectively, on their jointly owned rentals.",
      "Sabine, who owns 30% of the property management firm that employs her, works 1,500 hours there and 300 hours on her own rentals, with no other work.",
    ),
    answer: "D",
    explanation:
      "A taxpayer must spend more than 750 hours, and more than half of all personal services, in real property trades or businesses in which the taxpayer materially participates. Employee hours count only for a more-than-5% owner of the employer. Sabine meets both tests with 1,800 hours. Nell's real estate hours are less than half of her total, Ravi's employee hours do not count, and on a joint return one spouse must meet both tests alone.",
  },
  {
    id: "tcp-excess-business-loss",
    blueprint: "I-B",
    skill: "Application",
    reference: losses,
    stem: [
      p("Brennan and Clio file a joint return for 2026. Brennan's sole proprietorship, in which he materially participates, has a $690,000 loss that clears the basis, at-risk, and passive activity limits. They have no other business income or gains, and Clio earns $800,000 of wages."),
      p("Assume the 2026 excess business loss threshold for a joint return is $512,000. How much of the proprietorship loss may they deduct on their 2026 return?"),
    ],
    choices: choices("$0", "$178,000", "$512,000", "$690,000"),
    answer: "C",
    explanation:
      "Under IRC §461(l), made permanent by H.R. 1, business deductions may exceed business income and gains by no more than the threshold. Wages are not business income, so only $512,000 of the loss offsets Clio's wages. The $178,000 excess business loss is carried forward to 2027 as part of their net operating loss.",
  },

  // C. Gift taxation compliance and planning
  {
    id: "tcp-taxable-gifts-computation",
    blueprint: "I-C",
    skill: "Application",
    reference: gift,
    stem: [
      p("In 2026, Marisol, who is married, made the following transfers. She and her husband do not elect to split gifts. Assume the 2026 annual exclusion is $19,000 per donee."),
      table(
        ["Cash to her son", "$45,000"],
        ["Tuition paid directly to her granddaughter's university", "$30,000"],
        ["Stock to her husband, a U.S. citizen", "$120,000"],
        ["Cash to an irrevocable trust that must accumulate all income and distribute everything to her nephew in 15 years", "$25,000"],
        ["Cash to a qualified public charity", "$50,000"],
      ),
      p("What is the amount of Marisol's 2026 taxable gifts?"),
    ],
    choices: choices("$26,000", "$32,000", "$51,000", "$62,000"),
    answer: "C",
    explanation:
      "Taxable gifts are $45,000 - $19,000 = $26,000 to her son plus the full $25,000 transferred to the accumulation trust, which is a future interest and gets no annual exclusion (IRC §2503(b)), for $51,000. Tuition paid directly to the school is not a gift (§2503(e)), and the gifts to her husband and the charity are fully offset by the marital and charitable deductions. $32,000 wrongly allows an exclusion on the future interest.",
  },
  {
    id: "tcp-gift-splitting",
    blueprint: "I-C",
    skill: "Application",
    reference: gift,
    stem: [
      p("In 2026, Anders gave $70,000 of cash to his daughter and $20,000 of cash to his nephew. His wife, Petrine, made no gifts. They elect to split gifts on timely filed Forms 709. Assume the 2026 annual exclusion is $19,000 per donee."),
      p("What is the amount of Anders's 2026 taxable gifts?"),
    ],
    choices: choices("$16,000", "$26,000", "$32,000", "$52,000"),
    answer: "A",
    explanation:
      "With gift splitting (IRC §2513), each spouse is treated as giving half of each gift: $35,000 to the daughter and $10,000 to the nephew. Each spouse's taxable gifts are ($35,000 - $19,000) + $0 = $16,000. Without the election, Anders alone would have taxable gifts of $52,000. $32,000 is the couple's combined total.",
  },
  {
    id: "tcp-unified-transfer-tax-system",
    blueprint: "I-C",
    skill: "Remembering and Understanding",
    reference: gift,
    stem: [
      p("Under the federal unified transfer tax system as it applies in 2026, which of the following statements is correct?"),
    ],
    choices: choices(
      "Gifts that qualify for the annual exclusion reduce the basic exclusion amount available to the donor's estate.",
      "Gifts to a spouse who is not a U.S. citizen qualify for the unlimited marital deduction if the spouse is a U.S. resident.",
      "A deceased spouse's unused exclusion amount is lost unless it is used in computing the decedent's own estate tax.",
      "Taxable gifts made after 1976 are added to the taxable estate in computing the estate tax, and gift tax payable on them is subtracted.",
    ),
    answer: "D",
    explanation:
      "The estate tax is computed on the taxable estate plus adjusted taxable gifts, less the gift tax payable on those gifts (IRC §2001(b)), and one unified credit applies to both taxes. Annual exclusion gifts are not taxable gifts, so they use none of the exclusion. A noncitizen spouse gets a larger annual exclusion instead of the marital deduction (§2523(i)), and portability lets a surviving spouse use the deceased spouse's unused exclusion (§2010(c)(4)).",
  },
  {
    id: "tcp-gift-tax-due-cumulative",
    blueprint: "I-C",
    skill: "Application",
    reference: gift,
    stem: [
      p("Before 2026, Leopold made $13,500,000 of taxable gifts, all sheltered by the unified credit. In 2026 he makes another $3,000,000 of taxable gifts."),
      p("Assume a basic exclusion amount of $15,000,000 for 2026 and a tentative tax of $345,800 on the first $1,000,000 of cumulative taxable transfers plus 40% of the excess. How much gift tax does Leopold owe for 2026?"),
    ],
    choices: choices("$0", "$600,000", "$1,145,800", "$1,200,000"),
    answer: "B",
    explanation:
      "The tentative tax on cumulative gifts of $16,500,000 ($6,545,800) less the tentative tax on prior gifts of $13,500,000 ($5,345,800) is $1,200,000. The credit left is $5,945,800 (the tax on $15,000,000) less $5,345,800 already used, or $600,000, so the tax due is $600,000: 40% of the $1,500,000 by which cumulative gifts exceed the exclusion (IRC §2502). $1,145,800 taxes the 2026 gifts as if they were his first.",
  },
  {
    id: "tcp-gift-property-estate-reduction",
    blueprint: "I-C",
    skill: "Application",
    reference: gift,
    stem: [
      p("Dorian, age 70, expects his estate to be well above the basic exclusion amount when he dies. He plans to give one of the following assets, each now worth $1,000,000, to his daughter this year."),
      p("Which gift is likely to remove the most value from his future gross estate?"),
    ],
    choices: choices(
      "Shares of a closely held company expected to triple in value over the next ten years.",
      "A portfolio of short-term U.S. Treasury notes.",
      "Land with a $1,600,000 basis that is expected to hold its current value.",
      "A rental building expected to decline in value when its major lease expires.",
    ),
    answer: "A",
    explanation:
      "A gift is valued at its FMV on the date of the gift, so all later appreciation stays out of the donor's estate. Giving the stock uses the same exclusion as any other $1,000,000 gift but keeps about $2,000,000 of expected growth out of the estate, where it would be taxed at 40%. The land also wastes its $600,000 built-in loss, because the donee's basis for loss is the lower FMV (IRC §1015(a)).",
  },
  {
    id: "tcp-gift-loss-property-basis",
    blueprint: "I-C",
    skill: "Application",
    reference: gift,
    stem: [
      p("In 2025, Wilhelmina gave her nephew stock with an adjusted basis of $50,000 and a fair market value of $38,000 on the date of the gift. No gift tax was paid. In 2026, the nephew sells the stock to an unrelated buyer for $44,000."),
      p("What gain or loss does the nephew recognize on the sale?"),
    ],
    choices: choices(
      "A $6,000 gain.",
      "A $6,000 loss.",
      "A $12,000 capital loss.",
      "No gain or loss.",
    ),
    answer: "D",
    explanation:
      "When property's value at the gift date is below the donor's basis, the donee uses the donor's $50,000 basis to measure gain and the $38,000 FMV to measure loss (IRC §1015(a)). A $44,000 sale produces no gain (below $50,000) and no loss (above $38,000).",
  },
  {
    id: "tcp-annual-exclusion-present-interest",
    blueprint: "I-C",
    skill: "Remembering and Understanding",
    reference: gift,
    stem: [
      p("Which of the following transfers made in 2026 qualifies for the gift tax annual exclusion?"),
    ],
    choices: choices(
      "A $15,000 contribution to an irrevocable trust whose beneficiary may withdraw each contribution within 60 days after notice of it.",
      "A transfer of a remainder interest in a vacation home to a son, with the donor keeping the right to use the home for life.",
      "A $15,000 contribution to an irrevocable trust that must accumulate all income until the beneficiary reaches age 30.",
      "A $15,000 transfer to a revocable trust for the benefit of the donor's granddaughter.",
    ),
    answer: "A",
    explanation:
      "The annual exclusion applies only to gifts of a present interest (IRC §2503(b)). A beneficiary's current right to withdraw each contribution (a Crummey power) makes the contribution a present interest. A remainder interest and a trust that must accumulate income are future interests, and a transfer to a revocable trust is not a completed gift.",
  },

  // D. Personal financial planning for individuals
  {
    id: "tcp-after-tax-bond-yield",
    blueprint: "I-D",
    skill: "Application",
    reference: pfp,
    stem: [
      p("Thaddeus is comparing a corporate bond yielding 5.4% with a municipal general obligation bond yielding 3.6%. His marginal federal income tax rate is 32%, and he is subject to the 3.8% net investment income tax on additional investment income. Ignore state taxes."),
      p("What is the corporate bond's after-tax yield?"),
    ],
    choices: choices("3.47%", "3.60%", "3.67%", "5.61%"),
    answer: "A",
    explanation:
      "The after-tax yield of a taxable bond is the pretax yield × (1 - marginal rate). Including the NIIT, the rate on the interest is 35.8%, so 5.4% × 0.642 = 3.47%, below the municipal bond's tax-exempt 3.60%. 3.67% omits the NIIT, and 5.61% is the municipal bond's tax-equivalent yield (3.6% / 0.642).",
  },
  {
    id: "tcp-roth-versus-traditional-401k",
    blueprint: "I-D",
    skill: "Application",
    reference: pfp,
    stem: [
      p("Ingrid can put $12,000 of salary into either a traditional 401(k) or a Roth 401(k) this year. Her marginal rate is 22% now and is expected to be 32% when she withdraws the money. Assume the investments double in value before a qualified withdrawal and that any tax on the Roth contribution is paid from the $12,000."),
      p("Which choice leaves Ingrid with more after-tax money, and by how much?"),
    ],
    choices: choices(
      "The traditional 401(k), by $2,400.",
      "The Roth 401(k), by $2,400.",
      "Neither; both produce the same after-tax amount.",
      "The Roth 401(k), by $7,680.",
    ),
    answer: "B",
    explanation:
      "Traditional: $12,000 grows to $24,000, taxed at 32% on withdrawal, leaving $16,320. Roth: $12,000 less 22% tax leaves $9,360, which grows to $18,720 and is withdrawn tax-free. The Roth wins by $2,400 because the rate at withdrawal exceeds the rate today. The two would be equal only if the rates were the same, and $7,680 ignores the tax paid on the Roth contribution.",
  },
  {
    id: "tcp-529-plan-k12-expenses",
    blueprint: "I-D",
    skill: "Remembering and Understanding",
    reference: pfp,
    stem: [
      p("Under current law, which of the following statements about a qualified tuition program (IRC §529 plan) is correct?"),
    ],
    choices: choices(
      "Contributions are deductible for federal income tax purposes up to the annual gift tax exclusion.",
      "The earnings portion of a nonqualified distribution is subject to ordinary income tax plus a 20% additional tax.",
      "A distribution that pays the same tuition used to claim the American opportunity tax credit remains entirely tax-free.",
      "Starting in 2026, up to $20,000 a year per beneficiary may be distributed tax-free for elementary and secondary school expenses.",
    ),
    answer: "D",
    explanation:
      "H.R. 1 doubled the annual limit on tax-free distributions for K-12 expenses from $10,000 to $20,000 starting in 2026 and broadened the expenses that qualify. Contributions are not deductible for federal tax, the additional tax on the earnings in a nonqualified distribution is 10% (§529(c)(6)), and expenses used for an education credit cannot also support a tax-free distribution.",
  },
  {
    id: "tcp-life-insurance-estate-inclusion",
    blueprint: "I-D",
    skill: "Remembering and Understanding",
    reference: pfp,
    stem: [
      p("Which of the following arrangements keeps the proceeds of a life insurance policy out of the insured's gross estate?"),
    ],
    choices: choices(
      "An irrevocable trust applies for and buys a policy on the insured's life with cash the insured gave it, and the insured never holds any incident of ownership.",
      "The insured transfers a policy he has owned for years to an irrevocable trust and dies 18 months later.",
      "The insured owns the policy and names his adult children as the beneficiaries.",
      "The insured's adult daughter owns the policy, and the insured's estate is the named beneficiary.",
    ),
    answer: "A",
    explanation:
      "Proceeds are included if the insured held any incident of ownership at death or the estate is the beneficiary (IRC §2042), or if the insured transferred the policy within three years of death (§2035). A trust that buys the policy itself, with the insured never owning it, avoids all three. The 18-month transfer falls inside the three-year rule.",
  },
  {
    id: "tcp-joint-tenancy-basis-step-up",
    blueprint: "I-D",
    skill: "Application",
    reference: pfp,
    stem: [
      p("Rufus and Greta, a married couple living in a state that does not have community property, bought stock for $200,000 and held it as joint tenants with right of survivorship. Rufus died in 2026, when the stock was worth $600,000, and Greta became the sole owner."),
      p("What is Greta's basis in the stock?"),
    ],
    choices: choices("$200,000", "$300,000", "$400,000", "$600,000"),
    answer: "C",
    explanation:
      "Only half of a spousal joint tenancy is included in the decedent's gross estate (IRC §2040(b)), so only that half gets a basis equal to FMV at death, $300,000 (§1014). Greta keeps her own half's cost basis of $100,000, for a total of $400,000. $600,000 is the result for community property, where both halves are stepped up.",
  },
  {
    id: "tcp-bond-interest-rate-risk",
    blueprint: "I-D",
    skill: "Remembering and Understanding",
    reference: pfp,
    stem: [
      p("A retired client holds a portfolio of 25-year, fixed-rate, investment-grade corporate bonds. If market interest rates rise sharply, the value of the portfolio is most exposed to which risk?"),
    ],
    choices: choices(
      "Credit risk.",
      "Liquidity risk.",
      "Reinvestment rate risk.",
      "Interest rate risk.",
    ),
    answer: "D",
    explanation:
      "Bond prices move opposite to market interest rates, and long maturities magnify the effect, so a rise in rates lowers the value of long-term fixed-rate bonds. Credit risk concerns the issuer's ability to pay, liquidity risk the ability to sell at a fair price, and reinvestment risk the danger that falling rates reduce the return on reinvested cash flows.",
  },
];
