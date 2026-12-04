import type { McqQuestion } from "~/exam/types";
import { choices, p, table, ul } from "../build";

/**
 * FAR Area III: Select Transactions (25-35% of the section).
 * Written for this project.
 */
const stt = "/far/special-topics-and-transactions";
const cont = "/far/liabilities/contingencies-and-commitments";
const nfp = "/far/specialized-reporting/not-for-profit-accounting";

export const farArea3: McqQuestion[] = [
  {
    id: "far-change-in-depreciation-estimate",
    blueprint: "III-A",
    skill: "Application",
    reference: `${stt}/accounting-changes-and-error-corrections`,
    stem: [
      p("Corbin Co. bought a machine on January 1, Year 1, for $600,000. It has depreciated the machine by the straight-line method over a 10-year useful life with no salvage value. On January 1, Year 5, Corbin revised the machine's total useful life to 9 years and estimated a salvage value of $30,000."),
      p("What depreciation expense should Corbin record for the machine in Year 5?"),
    ],
    choices: choices("$55,000", "$60,000", "$66,000", "$72,000"),
    answer: "C",
    explanation:
      "A change in useful life or salvage value is a change in estimate, applied prospectively by spreading the remaining depreciable base over the remaining life (ASC 250-10-45-17). Carrying amount at January 1, Year 5, is $600,000 - (4 x $60,000) = $360,000; ($360,000 - $30,000) / 5 remaining years = $66,000. $60,000 ignores the revision, $72,000 ignores the salvage value, and $55,000 divides by the 6 years left under the old life instead of the 5 left under the new one.",
  },
  {
    id: "far-change-in-inventory-method-retrospective",
    blueprint: "III-A",
    skill: "Analysis",
    reference: `${stt}/accounting-changes-and-error-corrections`,
    stem: [
      p("In Year 3, Ashby Co. changed its inventory method from weighted average to FIFO because FIFO better reflects the flow of its goods. Ashby presents comparative financial statements for Year 2 and Year 3, and the period-specific effects of the change on all prior years can be determined."),
      p("The controller's draft Year 3 income statement reports the $85,000 cumulative effect of the change on all prior years as a separate line item before net income."),
      p("What change to the draft is needed?"),
    ],
    choices: choices(
      "None, because the cumulative effect of a voluntary change in principle belongs in current-year net income.",
      "Apply FIFO only from January 1, Year 3, without changing the Year 2 statements or retained earnings.",
      "Restate the Year 2 statements and adjust January 1, Year 2, retained earnings for earlier years.",
      "Adjust January 1, Year 3, retained earnings for the cumulative effect, without restating Year 2.",
    ),
    answer: "C",
    explanation:
      "A change in accounting principle is applied retrospectively when practicable: every period presented is recast as if FIFO had always been used, and the cumulative effect on periods before the earliest period presented adjusts opening retained earnings of that period, January 1, Year 2 (ASC 250-10-45-5). Reporting the cumulative effect in net income was the old APB 20 approach. Prospective application is reserved for changes where retrospective effects are impracticable, and adjusting Year 3 opening retained earnings alone leaves the comparative Year 2 statements inconsistent.",
  },
  {
    id: "far-counterbalancing-inventory-error",
    blueprint: "III-A",
    skill: "Analysis",
    reference: `${stt}/accounting-changes-and-error-corrections`,
    stem: [
      p("While preparing its Year 3 financial statements, Delancey Co. discovered that its December 31, Year 1, ending inventory had been overstated by $40,000. Delancey presents comparative statements for Year 2 and Year 3. Ignore income taxes."),
      p("How should Delancey correct the error?"),
    ],
    choices: choices(
      "No correction is needed, because the error counterbalanced by the end of Year 2 and retained earnings are now correct.",
      "Restate Year 2, raising its net income and lowering January 1, Year 2, retained earnings by $40,000.",
      "Reduce January 1, Year 3, retained earnings by $40,000 and leave the Year 2 statements as reported.",
      "Report a $40,000 gain from the correction of an error in Year 3 net income.",
    ),
    answer: "B",
    explanation:
      "The overstated Year 1 ending inventory overstated Year 1 income and, as Year 2 beginning inventory, overstated Year 2 cost of goods sold, so Year 2 income was understated by $40,000. By December 31, Year 2, retained earnings are correct, so Year 3 needs no opening adjustment. But Year 2 is presented, so it must be restated: net income up $40,000 and January 1, Year 2, retained earnings down $40,000 (ASC 250-10-45-23). A counterbalanced error still misstates the comparative year, and error corrections never run through current-year income.",
  },
  {
    id: "far-change-in-depreciation-method",
    blueprint: "III-A",
    skill: "Application",
    reference: `${stt}/accounting-changes-and-error-corrections`,
    stem: [
      p("At the start of Year 4, Penrose Co. changed its depreciation method for existing production equipment from double-declining balance to straight-line, because the equipment's benefits are now expected to be consumed evenly."),
      p("How should Penrose account for the change?"),
    ],
    choices: choices(
      "Retrospectively, by restating prior-period depreciation expense and accumulated depreciation.",
      "By reporting the cumulative effect on prior years as a separate item in Year 4 net income.",
      "By adjusting January 1, Year 4, retained earnings for the cumulative effect on prior years.",
      "Prospectively, as a change in estimate effected by a change in principle.",
    ),
    answer: "D",
    explanation:
      "A change in depreciation method is a change in accounting estimate effected by a change in accounting principle, and it is accounted for prospectively: the carrying amount at the start of Year 4 is depreciated straight-line over the remaining life (ASC 250-10-45-18). Retrospective restatement and an opening retained earnings adjustment apply to ordinary changes in principle, and a cumulative-effect line in income is no longer permitted for any change.",
  },
  {
    id: "far-loss-contingency-range",
    blueprint: "III-B",
    skill: "Analysis",
    reference: cont,
    stem: [
      p("At December 31, Year 1, Fenwick Co. is the defendant in two lawsuits. Counsel's assessments:"),
      ul(
        "Suit 1: an unfavorable outcome is probable, with a loss between $300,000 and $900,000. No amount in that range is a better estimate than any other.",
        "Suit 2: an unfavorable outcome is reasonably possible, with an estimated loss of $600,000.",
      ),
      p("What total liability should Fenwick accrue for these lawsuits at December 31, Year 1?"),
    ],
    choices: choices("$0", "$300,000", "$600,000", "$900,000"),
    answer: "B",
    explanation:
      "A loss contingency is accrued when a loss is probable and reasonably estimable (ASC 450-20-25-2). When a range is estimable and no amount in it is better than another, the minimum is accrued (ASC 450-20-30-1), so Suit 1 requires $300,000, with the possible additional $600,000 disclosed. Suit 2 is only reasonably possible, so it is disclosed, not accrued. $600,000 uses the midpoint, $900,000 adds Suit 2 or uses the top of the range, and $0 wrongly treats a range as not estimable.",
  },
  {
    id: "far-gain-contingency",
    blueprint: "III-B",
    skill: "Application",
    reference: cont,
    stem: [
      p("Larch Co. has sued a competitor for patent infringement. At December 31, Year 1, Larch's counsel believes it is probable that Larch will be awarded about $400,000, but the case has not been decided or settled."),
      p("How should Larch report this matter in its Year 1 financial statements?"),
    ],
    choices: choices(
      "Recognize a $400,000 receivable and a gain, because the award is both probable and reasonably estimable.",
      "Recognize a gain only for the portion of the award that counsel considers virtually certain.",
      "Disclose it in the notes, taking care not to imply that the gain will be realized.",
      "Neither recognize nor disclose it, because gains are reported only when the cash is received.",
    ),
    answer: "C",
    explanation:
      "A gain contingency is not recognized before it is realized or realizable, even when it is probable (ASC 450-30-25-1). Adequate disclosure is made, but care is taken to avoid misleading implications about the likelihood of realization (ASC 450-30-50-1). The probable-and-estimable test applies to losses, not gains. Omitting disclosure altogether goes too far, because a material gain contingency is disclosed.",
  },
  {
    id: "far-warranty-assurance-vs-extended",
    blueprint: "III-B",
    skill: "Analysis",
    reference: cont,
    stem: [
      p("Halvorsen Co. sells appliances with a one-year warranty that assures they work as specified. For a separate fee, customers may also buy a three-year extended service plan covering repairs after the first year."),
      p("In its draft Year 1 statements, Halvorsen recognized all extended plan fees as revenue at the point of sale and accrued the estimated repair costs for both the one-year warranty and the extended plans at that time."),
      p("What correction to the draft is needed?"),
    ],
    choices: choices(
      "Defer the extended plan fees and recognize them as revenue over the plan term.",
      "Defer part of the appliance price for the one-year warranty and recognize it over that year.",
      "None, because accruing repair costs at the point of sale is appropriate for both warranties.",
      "Stop accruing costs for the one-year warranty and expense those repairs only when they are made.",
    ),
    answer: "A",
    explanation:
      "A warranty the customer can buy separately is a service-type warranty and a separate performance obligation: its fee is a contract liability recognized as revenue over the coverage period, and its repair costs are expensed as incurred (ASC 606-10-55-30 to 55-35). The one-year assurance-type warranty is not a performance obligation, so no revenue is deferred for it; its expected cost is accrued at the sale (ASC 460-10 and ASC 450-20). The draft is therefore wrong only for the extended plans.",
  },
  {
    id: "far-contingency-document-review",
    blueprint: "III-B",
    skill: "Analysis",
    reference: cont,
    stem: [
      p("During year-end closing for Year 1, Pelham Co.'s controller reviews the following matters."),
      p("Which one is a loss contingency that Pelham must evaluate for accrual or disclosure?"),
    ],
    choices: choices(
      "Pelham carries no fire insurance on one of its warehouses, and no fire has occurred.",
      "A competitor plans to open a store next year near Pelham's highest-volume location.",
      "Pelham signed a noncancelable contract to buy materials next year at a price below the current market price.",
      "In December, the EPA named Pelham a potentially responsible party for a waste site cleanup.",
    ),
    answer: "D",
    explanation:
      "Being named a potentially responsible party creates an existing condition with an uncertain loss, so Pelham must assess whether the environmental remediation loss is probable or reasonably possible and estimable (ASC 450-20 and ASC 410-30). Lack of insurance is not a loss contingency, because no asset has been impaired and no liability incurred. General business risks such as new competition are not contingencies. A loss on a purchase commitment arises only when the contract price exceeds market, which is not the case here.",
  },
  {
    id: "far-distinct-performance-obligations",
    blueprint: "III-C",
    skill: "Application",
    reference: `${stt}/revenue-recognition`,
    stem: [
      p("Marlow Engineering contracts to design, build, and install a custom bottling line in a customer's plant. Marlow will provide a significant service of integrating its design work, the equipment it manufactures, and the installation into the single working line that the customer has contracted for."),
      p("How many performance obligations does the contract contain?"),
    ],
    choices: choices(
      "Three: design, equipment, and installation, each recognized when it is delivered.",
      "One, because the items are inputs to the combined output that was promised.",
      "Two: the equipment as one obligation and design with installation as another.",
      "Three, with the installation recognized as revenue once the line is accepted.",
    ),
    answer: "B",
    explanation:
      "Goods and services are distinct only if they are capable of being distinct and separately identifiable in the context of the contract (ASC 606-10-25-19 and 25-21). When the seller provides a significant integration service that combines them into the output the customer contracted for, they are not separately identifiable, so the whole contract is one performance obligation. Splitting it into two or three obligations ignores that the customer is buying the integrated line, not the components.",
  },
  {
    id: "far-transaction-price-allocation",
    blueprint: "III-C",
    skill: "Application",
    reference: `${stt}/revenue-recognition`,
    stem: [
      p("Quarry Co. sells a package of equipment, installation, and one year of maintenance for $90,000. Each is a distinct performance obligation. Quarry sells each separately at these standalone selling prices:"),
      table(["Equipment", "$60,000"], ["Installation", "$20,000"], ["One year of maintenance", "$20,000"]),
      p("How much of the transaction price should Quarry allocate to the equipment?"),
    ],
    choices: choices("$50,000", "$54,000", "$60,000", "$67,500"),
    answer: "B",
    explanation:
      "The transaction price is allocated in proportion to relative standalone selling prices (ASC 606-10-32-29 and 32-31): $90,000 x $60,000 / $100,000 = $54,000. $60,000 ignores the $10,000 discount, which is spread across all obligations unless it relates to only some of them. $50,000 uses the residual approach, allowed only when a standalone price is highly variable or uncertain (ASC 606-10-32-34). $67,500 leaves the maintenance out of the allocation.",
  },
  {
    id: "far-volume-rebate-variable-consideration",
    blueprint: "III-C",
    skill: "Analysis",
    reference: `${stt}/revenue-recognition`,
    stem: [
      p("On January 1, Year 1, Garrow Co. agreed to sell parts to a customer for $100 a unit. If the customer buys more than 1,000 units during Year 1, the price falls retroactively to $90 for every unit bought in the year. Based on its experience with this customer, Garrow expects the customer to pass 1,000 units and concludes that a significant revenue reversal is not probable if it estimates on that basis."),
      p("Garrow's draft first-quarter statements report $100 a unit of revenue on the 300 units sold, with a credit to be issued at year end if the threshold is reached."),
      p("How should Garrow recognize revenue for the first quarter?"),
    ],
    choices: choices(
      "At $100 a unit, recognizing the rebate only when the customer passes 1,000 units.",
      "At $90 a unit, with a refund liability for the $10 a unit it expects to return.",
      "At $100 a unit, accruing a selling expense for the expected $10 a unit rebate.",
      "At $100 a unit until year end, because the rebate cannot be estimated before then.",
    ),
    answer: "B",
    explanation:
      "A volume rebate is variable consideration. Garrow estimates it and includes in the transaction price only the amount for which a significant reversal is not probable (ASC 606-10-32-5 to 32-12), so revenue is $90 a unit ($27,000 for the quarter). The $3,000 received in excess is a refund liability (ASC 606-10-32-10). Waiting for the threshold ignores the estimate Garrow can make, and consideration payable to a customer reduces revenue rather than being a selling expense.",
  },
  {
    id: "far-principal-versus-agent",
    blueprint: "III-C",
    skill: "Analysis",
    reference: `${stt}/revenue-recognition`,
    stem: [
      p("Skyway Inc. runs a website that sells airline tickets. The airlines set the fares, operate the flights, and handle changes and refunds. Skyway does not buy tickets in advance and has no obligation for unsold seats. It collects the full fare from customers by credit card, bears the chargeback risk, and remits the fare less an 8% commission to the airline."),
      p("Skyway's draft Year 1 income statement reports revenue of $5,000,000 (the gross fares) and cost of revenue of $4,600,000."),
      p("What change to the draft is needed?"),
    ],
    choices: choices(
      "Report only its commission as revenue, because it is an agent.",
      "None, because Skyway collects the full fare and must report it gross.",
      "None, because Skyway bears credit risk on the fares, which makes it the principal.",
      "Report gross revenue for refundable fares and net revenue for nonrefundable fares.",
    ),
    answer: "A",
    explanation:
      "An entity is a principal only if it controls the good or service before it is transferred to the customer (ASC 606-10-55-37A). The airline is primarily responsible for the flights, Skyway has no inventory risk, and the airline sets the price (ASC 606-10-55-39), so Skyway is an agent and reports net revenue equal to its $400,000 commission (ASC 606-10-55-38). Collecting cash and bearing credit risk do not show control and are no longer indicators, and refundability does not change who controls the service.",
  },
  {
    id: "far-contract-costs-capitalized",
    blueprint: "III-C",
    skill: "Application",
    reference: `${stt}/revenue-recognition`,
    stem: [
      p("Westcott Co. incurred the following costs in Year 1 in connection with customer contracts."),
      p("Which cost should Westcott capitalize as an asset?"),
    ],
    choices: choices(
      "Legal fees to negotiate and draft a contract, payable whether or not the contract is signed.",
      "Travel costs to present a proposal to a prospective customer that later signs a contract.",
      "Base salaries of the sales staff, paid regardless of whether any contracts are obtained.",
      "A commission paid on signing a four-year service contract, which it expects to recover.",
    ),
    answer: "D",
    explanation:
      "Incremental costs of obtaining a contract, which would not have been incurred had the contract not been obtained, are capitalized if the entity expects to recover them (ASC 340-40-25-1 and 25-2). A sales commission earned only on signing qualifies, and because the contract runs four years the one-year practical expedient does not apply. Legal fees, travel, and base salaries are incurred whether or not a contract results, so they are expensed (ASC 340-40-25-3).",
  },
  {
    id: "far-nfp-conditional-promise",
    blueprint: "III-C",
    skill: "Remembering and Understanding",
    reference: nfp,
    stem: [p("Which of the following is a conditional promise to give for a not-for-profit entity?")],
    choices: choices(
      "A $50,000 pledge payable only if the NFP raises $50,000 in matching gifts by June 30.",
      "A $50,000 pledge that the donor has restricted to the construction of a new classroom building.",
      "A $50,000 pledge payable in five equal annual installments, the first due next year.",
      "A $50,000 pledge that the donor stipulates must be used for scholarships for nursing students.",
    ),
    answer: "A",
    explanation:
      "A promise is conditional when it contains both a barrier the recipient must overcome and a right of return or release from the obligation (ASC 958-605-25, as amended by ASU 2018-08). A matching requirement is a measurable barrier, and the donor is released if it is not met, so no revenue is recognized until the condition is met. Purpose and time restrictions do not make a promise conditional: those pledges are recognized now as revenue with donor restrictions.",
  },
  {
    id: "far-nfp-agent-intermediary",
    blueprint: "III-C",
    skill: "Application",
    reference: nfp,
    stem: [
      p("Hillside Community Fund, a not-for-profit entity, received $25,000 from a donor with instructions to pass it on to a specific food bank. Hillside has no variance power to redirect the gift, and the two entities are not financially interrelated."),
      p("How should Hillside record the $25,000 when it is received?"),
    ],
    choices: choices(
      "As contribution revenue without donor restrictions.",
      "As contribution revenue with donor restrictions.",
      "As an asset and a liability to the food bank.",
      "As nothing until the cash is passed to the food bank.",
    ),
    answer: "C",
    explanation:
      "A recipient that accepts assets from a donor and agrees to transfer them to a specified beneficiary is acting as an agent, not a donee, so it records the cash and a liability to the beneficiary (ASC 958-605-25-23). Contribution revenue is recognized by the food bank, not Hillside. Variance power or a financially interrelated relationship would change the answer, but neither is present. Ignoring the receipt would leave cash Hillside holds off its books.",
  },
  {
    id: "far-nfp-contributed-services",
    blueprint: "III-C",
    skill: "Application",
    reference: nfp,
    stem: [p("A not-for-profit entity received the following donated services during the year. Which should it recognize as contribution revenue?")],
    choices: choices(
      "Volunteers who answer phones during the entity's annual fundraising telethon.",
      "A licensed electrician who rewires the entity's office building at no charge.",
      "Parents who help supervise children in the entity's after-school program.",
      "Board members who serve without pay and attend the entity's monthly meetings.",
    ),
    answer: "B",
    explanation:
      "Contributed services are recognized only if they create or enhance nonfinancial assets, or require specialized skills, are provided by people with those skills, and would typically be purchased if not donated (ASC 958-605-25-16). The electrician's work enhances the building and requires a specialized skill. Phone volunteers, parent helpers, and unpaid board members provide valuable help, but their services meet neither test, so they are disclosed rather than recognized.",
  },
  {
    id: "far-deferred-tax-net-liability",
    blueprint: "III-D",
    skill: "Application",
    reference: `${stt}/accounting-for-income-taxes`,
    stem: [
      p("At December 31, Year 1, Brixton Co. has the following temporary differences, both of which reverse after Year 1:"),
      table(
        ["Excess of tax over book depreciation", "$180,000"],
        ["Warranty liability, deductible when paid", "$50,000"],
      ),
      p("The tax rate is 25% for Year 1. Legislation enacted during Year 1 sets the rate at 21% for Year 2 and later. Brixton expects to realize its deferred tax assets in full."),
      p("What net deferred tax liability should Brixton report at December 31, Year 1?"),
    ],
    choices: choices("$27,300", "$32,500", "$37,800", "$48,300"),
    answer: "A",
    explanation:
      "Deferred taxes are measured at the enacted rate expected to apply when the differences reverse (ASC 740-10-30-8). The depreciation creates a $37,800 liability ($180,000 x 21%) and the warranty a $10,500 asset ($50,000 x 21%), a net liability of $27,300 ($130,000 x 21%). $32,500 uses the current 25% rate, $37,800 ignores the deductible difference, and $48,300 adds the warranty difference instead of subtracting it.",
  },
  {
    id: "far-income-tax-expense-permanent-temporary",
    blueprint: "III-D",
    skill: "Analysis",
    reference: `${stt}/accounting-for-income-taxes`,
    stem: [
      p("Lowell Co.'s Year 1 pretax financial income is $800,000, which includes $40,000 of interest on municipal bonds. Tax depreciation exceeded book depreciation by $100,000, a difference that will reverse in later years. The enacted tax rate is 25% for all years, Lowell had no deferred taxes at the start of Year 1, and there are no other differences."),
      p("What total income tax expense should Lowell report for Year 1?"),
    ],
    choices: choices("$165,000", "$175,000", "$190,000", "$200,000"),
    answer: "C",
    explanation:
      "Taxable income is $800,000 - $40,000 - $100,000 = $660,000, so current tax expense is $165,000. The depreciation difference creates a deferred tax liability of $25,000 ($100,000 x 25%), so deferred tax expense is $25,000 and total expense is $190,000, which equals the rate times income after removing the permanent difference ($760,000 x 25%) (ASC 740-10). $165,000 is current tax only, $200,000 taxes the exempt interest, and $175,000 treats the depreciation difference as permanent and the interest as taxable.",
  },
  {
    id: "far-valuation-allowance-evidence",
    blueprint: "III-D",
    skill: "Remembering and Understanding",
    reference: `${stt}/accounting-for-income-taxes`,
    stem: [p("Which of the following is positive evidence that supports concluding that no valuation allowance is needed for a deferred tax asset?")],
    choices: choices(
      "A firm sales backlog that will produce enough taxable income to realize the asset.",
      "A history of operating loss carryforwards that expired before they could be used.",
      "Cumulative losses in recent years and losses expected in the next several years.",
      "Unsettled circumstances that, if resolved unfavorably, would cause losses for years.",
    ),
    answer: "A",
    explanation:
      "Existing contracts or a firm sales backlog that will produce enough taxable income to realize the deferred tax asset is listed as positive evidence (ASC 740-10-30-22). Expired carryforwards, cumulative recent losses, expected near-term losses, and unsettled circumstances that could cause continuing losses are all listed as negative evidence (ASC 740-10-30-21), which points toward a valuation allowance.",
  },
  {
    id: "far-uncertain-tax-position",
    blueprint: "III-D",
    skill: "Analysis",
    reference: `${stt}/accounting-for-income-taxes`,
    stem: [
      p("Kessler Co. took a position on its Year 1 tax return that reduced its taxes payable by $100,000. Kessler concludes that the position is more likely than not to be sustained on examination, based on its technical merits. It estimates these probabilities for the benefit it will keep on ultimate settlement:"),
      table(["$100,000", "35%"], ["$80,000", "25%"], ["$60,000", "20%"], ["$40,000", "20%"]),
      p("What tax benefit should Kessler recognize for this position in its Year 1 financial statements?"),
    ],
    choices: choices("$40,000", "$60,000", "$75,000", "$80,000"),
    answer: "D",
    explanation:
      "A position that passes the more-likely-than-not threshold is measured at the largest amount of benefit that is greater than 50% likely to be realized on settlement (ASC 740-10-30-7). The cumulative probability is 35% for $100,000 and 60% for $80,000, so $80,000 is recognized and $20,000 is an unrecognized tax benefit. $75,000 is the probability-weighted average, which ASC 740 does not use. $60,000 and $40,000 are even more likely, but they are not the largest amount above 50%.",
  },
  {
    id: "far-deferred-tax-balance-sheet-classification",
    blueprint: "III-D",
    skill: "Application",
    reference: `${stt}/accounting-for-income-taxes`,
    stem: [
      p("At December 31, Year 1, Nolan Co. has a deferred tax asset of $30,000 for warranty costs expected to be paid in Year 2 and a deferred tax liability of $80,000 for depreciation differences that reverse over ten years. Both relate to the same tax-paying component and jurisdiction, and no valuation allowance is needed."),
      p("How should Nolan present these amounts in its classified balance sheet?"),
    ],
    choices: choices(
      "A current deferred tax asset of $30,000 and a noncurrent deferred tax liability of $80,000.",
      "A noncurrent deferred tax asset of $30,000 and a noncurrent deferred tax liability of $80,000.",
      "A current deferred tax liability of $50,000.",
      "A noncurrent deferred tax liability of $50,000.",
    ),
    answer: "D",
    explanation:
      "All deferred tax assets and liabilities are classified as noncurrent (ASC 740-10-45-4, as amended by ASU 2015-17), and within one tax-paying component and jurisdiction they are offset and shown as a single amount (ASC 740-10-45-6). So Nolan reports a $50,000 noncurrent deferred tax liability. Splitting by the timing of reversal reflects the superseded current/noncurrent model, and gross presentation ignores the required offset within a jurisdiction.",
  },
  {
    id: "far-fair-value-principal-market",
    blueprint: "III-E",
    skill: "Application",
    reference: `${stt}/fair-value-measurement`,
    stem: [
      p("Granger Co. holds an asset that it can sell in two active markets. Market X has the greatest volume and level of activity for the asset. Data per unit at the measurement date:"),
      table(
        ["Market X quoted price", "$52"],
        ["Market X transaction costs", "$7"],
        ["Cost to transport the asset to Market X", "$2"],
        ["Market Y quoted price", "$51"],
        ["Market Y transaction costs", "$4"],
        ["Cost to transport the asset to Market Y", "$3"],
      ),
      p("What is the fair value of the asset per unit?"),
    ],
    choices: choices("$43", "$44", "$48", "$50"),
    answer: "D",
    explanation:
      "Fair value is measured in the principal market, the one with the greatest volume and level of activity, even if another market would give a better net result (ASC 820-10-35-5). The price is adjusted for transport costs but not transaction costs (ASC 820-10-35-9B and 35-9C): $52 - $2 = $50. $48 is the fair value in Market Y, the most advantageous market, which is used only when there is no principal market. $44 and $43 wrongly deduct transaction costs.",
  },
  {
    id: "far-fair-value-level-2",
    blueprint: "III-E",
    skill: "Application",
    reference: `${stt}/fair-value-measurement`,
    stem: [p("Dunmore Co. holds corporate bonds that do not trade in an active market. In measuring their fair value at year end, which of the following is a Level 2 input?")],
    choices: choices(
      "Quoted prices in active markets for bonds similar in credit rating and maturity.",
      "Dunmore's own projections of the bonds' cash flows, discounted at a rate it selected.",
      "Dunmore's estimate of the issuer's default probability, based on its own experience.",
      "A model price built from Dunmore's assumptions when no observable market data exist.",
    ),
    answer: "A",
    explanation:
      "Level 2 inputs are observable inputs other than Level 1 quoted prices, including quoted prices for similar assets in active markets (ASC 820-10-35-48). Level 1 would be an unadjusted quoted price for the identical bond in an active market, which does not exist here. Cash flow projections, default estimates, and model prices built on the entity's own assumptions are unobservable, so they are Level 3 inputs (ASC 820-10-35-52).",
  },
  {
    id: "far-highest-and-best-use",
    blueprint: "III-E",
    skill: "Analysis",
    reference: `${stt}/fair-value-measurement`,
    stem: [
      p("Rowan Co. must measure the fair value of a parcel of land on which it operates a factory. Market participants would pay $4.0 million for the land in its current industrial use. Zoning permits residential use, similar nearby parcels are being converted to housing, and market participants would pay $5.0 million for the land as a residential site after paying to demolish the factory. Rowan intends to keep operating the factory."),
      p("How should Rowan measure the fair value of the land?"),
    ],
    choices: choices(
      "At its value in current industrial use, because Rowan intends to keep operating the factory on the site.",
      "At the lower of its industrial and residential values, consistent with conservatism in measurement.",
      "At its value in industrial use, because a change in use would require demolishing the factory.",
      "At its value for residential development, net of the costs to convert the site.",
    ),
    answer: "D",
    explanation:
      "A nonfinancial asset is measured at its highest and best use from the perspective of market participants, meaning the use that is physically possible, legally permissible, and financially feasible and that maximizes value, even if the entity intends a different use (ASC 820-10-35-10A to 35-10E). Residential use is permitted by zoning and supported by nearby conversions, and it is worth $5.0 million net of demolition. Rowan's intent and conservatism are not part of the measurement, and the demolition cost is already reflected in the net value.",
  },
  {
    id: "far-lease-finance-classification",
    blueprint: "III-F",
    skill: "Remembering and Understanding",
    reference: `${stt}/lease-accounting`,
    stem: [p("Which of the following, by itself, requires a lessee to classify a lease of equipment as a finance lease?")],
    choices: choices(
      "The lease term is 60% of the remaining economic life of the equipment.",
      "The lessee is reasonably certain to exercise an option to buy the equipment.",
      "The present value of the lease payments equals 80% of the equipment's fair value.",
      "Title stays with the lessor, which can lease the equipment to others afterward.",
    ),
    answer: "B",
    explanation:
      "A lease is a finance lease if it meets any of five criteria, one of which is a purchase option the lessee is reasonably certain to exercise (ASC 842-10-25-2). A term of 60% of economic life falls short of a major part (75% is a reasonable benchmark), and 80% of fair value falls short of substantially all (90% is a reasonable benchmark) (ASC 842-10-55-2). Retained title with an alternative use to the lessor points toward an operating lease.",
  },
  {
    id: "far-rou-asset-initial",
    blueprint: "III-F",
    skill: "Application",
    reference: `${stt}/lease-accounting`,
    stem: [
      p("On January 1, Year 1, Tolland Co. leased equipment for five years. Payments of $50,000 are due each January 1, starting at commencement. Tolland paid a $5,000 commission to a broker to arrange the lease. The rate implicit in the lease is not readily determinable, and Tolland's incremental borrowing rate is 6%. Present value factors at 6%:"),
      table(["Ordinary annuity, 4 periods", "3.4651"], ["Annuity due, 5 periods", "4.4651"]),
      p("At what amount should Tolland initially measure the right-of-use asset?"),
    ],
    choices: choices("$173,255", "$223,255", "$228,255", "$250,000"),
    answer: "C",
    explanation:
      "The lease liability is the present value of the unpaid payments: $50,000 x 3.4651 = $173,255. The right-of-use asset is the liability plus payments made at or before commencement and initial direct costs (ASC 842-20-30-5): $173,255 + $50,000 + $5,000 = $228,255. $173,255 is the liability alone, $223,255 omits the broker commission, and $250,000 is the undiscounted payments.",
  },
  {
    id: "far-operating-lease-cost",
    blueprint: "III-F",
    skill: "Application",
    reference: `${stt}/lease-accounting`,
    stem: [
      p("On January 1, Year 1, Ellery Co. signed a five-year operating lease of office space. Payments are due at the end of each year: $40,000 in Year 1, rising by $2,000 a year to $48,000 in Year 5. The lease liability at commencement, discounted at 5%, was $189,653. There were no initial direct costs or incentives."),
      p("What lease cost should Ellery report for Year 1?"),
    ],
    choices: choices("$37,931", "$40,000", "$44,000", "$47,413"),
    answer: "C",
    explanation:
      "An operating lease produces a single lease cost recognized on a straight-line basis over the lease term (ASC 842-20-25-6): total payments of $220,000 / 5 = $44,000. $40,000 is the cash paid in Year 1. $47,413 is the finance lease pattern, $9,483 of interest plus $37,931 of amortization, and $37,931 is the amortization alone.",
  },
  {
    id: "far-lease-liability-included-payments",
    blueprint: "III-F",
    skill: "Application",
    reference: `${stt}/lease-accounting`,
    stem: [
      p("Kerrigan Co. leases a retail store. The lease calls for fixed monthly rent plus 2% of the store's sales, gives Kerrigan an option to renew for five years that it is not reasonably certain to exercise, and includes Kerrigan's guarantee that the store will be worth at least $1,000,000 at the end of the lease. Kerrigan expects the value to be $940,000."),
      p("Besides the fixed rent, what is included in Kerrigan's lease liability?"),
    ],
    choices: choices(
      "The rent based on 2% of sales, estimated from Kerrigan's sales forecast.",
      "The full $1,000,000 residual value that Kerrigan has guaranteed to the lessor.",
      "The rent for the five-year renewal period, which Kerrigan may choose to exercise.",
      "The amount it probably will owe under the residual value guarantee.",
    ),
    answer: "D",
    explanation:
      "Lease payments include amounts probable of being owed under a residual value guarantee (ASC 842-10-30-5), here about $60,000, not the full guaranteed amount. Variable payments based on sales are excluded because they do not depend on an index or rate, and payments for a renewal period are included only if the renewal is reasonably certain.",
  },
  {
    id: "far-subsequent-events-adjustment",
    blueprint: "III-G",
    skill: "Analysis",
    reference: `${stt}/subsequent-events`,
    stem: [
      p("Delmar Co.'s Year 1 financial statements were issued on March 15, Year 2. These events occurred after December 31, Year 1:"),
      ul(
        "January 20: A major customer filed for bankruptcy because of financial difficulties that had existed for several months before year end. Delmar's $90,000 receivable from it, for which no allowance was recorded, is uncollectible.",
        "February 10: A lawsuit from an accident in November, Year 1, was settled for $80,000. No liability had been recorded at December 31.",
        "February 25: A fire destroyed uninsured inventory costing $500,000.",
      ),
      p("What total loss from these events should Delmar recognize in its Year 1 income statement?"),
    ],
    choices: choices("$80,000", "$170,000", "$580,000", "$670,000"),
    answer: "B",
    explanation:
      "Events that give more evidence about conditions existing at the balance sheet date are recognized (ASC 855-10-25-1 and 55-1). The customer's financial difficulties and the accident both existed at year end, so $90,000 + $80,000 = $170,000 is recognized. The fire arose after year end, so it is disclosed but not recognized (ASC 855-10-25-3 and 50-2). $80,000 omits the bad debt, $580,000 swaps the bad debt for the fire, and $670,000 includes the fire.",
  },
  {
    id: "far-subsequent-event-disclosure-only",
    blueprint: "III-G",
    skill: "Analysis",
    reference: `${stt}/subsequent-events`,
    stem: [p("Which of the following events, occurring after December 31, Year 1, but before the Year 1 financial statements are issued, should be disclosed but not recognized in those statements?")],
    choices: choices(
      "Issuance of $10 million of bonds in February, Year 2.",
      "February settlement of a lawsuit from a Year 1 accident for more than the liability recorded.",
      "January sale of inventory below cost, confirming a decline in value that existed at year end.",
      "February final determination of the Year 1 bonus under an existing plan, above the amount accrued.",
    ),
    answer: "A",
    explanation:
      "A bond issuance after year end is a nonrecognized subsequent event: it reflects conditions arising after the balance sheet date, so it is disclosed if material (ASC 855-10-55-2). The lawsuit settlement, the sale below cost, and the bonus determination all give evidence about conditions that existed at December 31 (the accident, the decline in value, and the service rendered in Year 1), so they adjust the Year 1 statements (ASC 855-10-55-1).",
  },
];
