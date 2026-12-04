import type { McqQuestion } from "~/exam/types";
import { choices, p, table } from "../build";

/**
 * BAR Area II: Technical Accounting and Reporting (35-45% of the section).
 * Written for this project.
 */
const assets = "/bar/technical-accounting-assets-and-revenue";
const comb = "/bar/technical-accounting-combinations-and-reporting";

export const barArea2: McqQuestion[] = [
  // II-A Indefinite-lived intangible assets, including goodwill
  {
    id: "bar-goodwill-interim-trigger",
    blueprint: "II-A",
    skill: "Remembering and Understanding",
    reference: `${assets}/indefinite-lived-intangible-assets`,
    stem: [
      p("Calloway Co. performs its annual goodwill impairment test each October 1. Which of the following events occurring in June would most likely require Calloway to test goodwill for impairment before October 1?"),
    ],
    choices: choices(
      "A sustained decline in Calloway's share price that leaves its market capitalization below the carrying amount of its net assets.",
      "The board's approval of a quarterly dividend that is higher than the dividend it paid in each of the prior four quarters.",
      "A decrease in market interest rates that lowers the cost of Calloway's variable-rate borrowings.",
      "A favorable court ruling that dismisses a long-running lawsuit brought by a competitor against one of Calloway's reporting units.",
    ),
    answer: "A",
    explanation:
      "Goodwill is tested between annual tests when events or circumstances indicate it is more likely than not that a reporting unit's fair value is below its carrying amount (ASC 350-20-35-30). A sustained decrease in share price is a listed indicator. A dividend increase, lower borrowing costs and a favorable legal outcome do not suggest that fair value has fallen.",
  },
  {
    id: "bar-goodwill-impairment-single-step",
    blueprint: "II-A",
    skill: "Application",
    reference: `${assets}/indefinite-lived-intangible-assets`,
    stem: [
      p("Delacroix Co.'s Retail reporting unit has a carrying amount of $9,200,000, including goodwill of $1,500,000. The reporting unit's fair value is $8,400,000, and the fair value of its identifiable net assets is $7,500,000. Delacroix is a public business entity."),
      p("What goodwill impairment loss should Delacroix recognize?"),
    ],
    choices: choices("$0", "$600,000", "$800,000", "$1,500,000"),
    answer: "C",
    explanation:
      "Under ASC 350-20 as amended by ASU 2017-04, the impairment loss is the amount by which the reporting unit's carrying amount exceeds its fair value, limited to the goodwill allocated to it: $9,200,000 - $8,400,000 = $800,000, which is less than the $1,500,000 of goodwill. The $600,000 figure uses the eliminated implied-goodwill method ($1,500,000 - ($8,400,000 - $7,500,000)).",
  },
  {
    id: "bar-indefinite-trademark-impairment",
    blueprint: "II-A",
    skill: "Application",
    reference: `${assets}/indefinite-lived-intangible-assets`,
    stem: [
      p("Fenmore Foods owns a trademark, acquired in a business combination, that it has determined has an indefinite useful life. At year-end the trademark's carrying amount is $2,400,000, its estimated undiscounted future cash flows are $2,600,000, and its fair value is $2,100,000."),
      p("At what amount should the trademark be reported after the annual impairment test?"),
    ],
    choices: choices("$1,900,000", "$2,100,000", "$2,400,000", "$2,600,000"),
    answer: "B",
    explanation:
      "An indefinite-lived intangible asset other than goodwill is impaired when its carrying amount exceeds its fair value (ASC 350-30-35-19). There is no undiscounted cash flow recoverability step; that test applies to finite-lived assets under ASC 360. The loss is $300,000, leaving $2,100,000. Keeping $2,400,000 wrongly applies the recoverability test, and write-ups are not permitted.",
  },

  // II-B Internally developed software
  {
    id: "bar-internal-use-software-capitalize",
    blueprint: "II-B",
    skill: "Remembering and Understanding",
    reference: `${assets}/internally-developed-software`,
    stem: [p("Under ASC 350-40, which cost of developing software for internal use should be capitalized?")],
    choices: choices(
      "Evaluating alternative vendors and determining the system's performance requirements before the project is approved.",
      "Training employees to use the new system after it is installed.",
      "Coding and testing the software after management authorizes and commits to funding the project.",
      "Converting and cleansing old data for use in the new system.",
    ),
    answer: "C",
    explanation:
      "Internal-use software costs are capitalized during the application development stage, which begins once the preliminary project stage is complete and management authorizes and commits to funding the project; coding, installation and testing are capitalized. Evaluating alternatives is a preliminary-stage cost, and training and data conversion are expensed as incurred. ASU 2025-06 removes the stages but is not eligible for testing until January 1, 2028.",
  },
  {
    id: "bar-software-for-sale-amortization",
    blueprint: "II-B",
    skill: "Application",
    reference: `${assets}/internally-developed-software`,
    stem: [
      p("Halyard Software incurred the following costs for a product it sells to customers:"),
      table(
        ["Costs before technological feasibility was established", "$400,000"],
        ["Costs after technological feasibility and before general release", "$1,200,000"],
      ),
      p("The product was released on January 1, 20X5, with an estimated economic life of five years. Revenue from the product was $600,000 in 20X5, and Halyard expects $1,400,000 of revenue in later years."),
      p("What amortization expense should Halyard recognize for 20X5?"),
    ],
    choices: choices("$240,000", "$360,000", "$480,000", "$514,286"),
    answer: "B",
    explanation:
      "Only the $1,200,000 incurred after technological feasibility is capitalized; earlier costs are R&D expense (ASC 985-20). Amortization is the greater of the revenue ratio, $1,200,000 x $600,000 / $2,000,000 = $360,000, and straight-line, $1,200,000 / 5 = $240,000. Including pre-feasibility costs gives $480,000, and dividing current revenue by future revenue only gives $514,286.",
  },
  {
    id: "bar-internal-use-software-amortization",
    blueprint: "II-B",
    skill: "Application",
    reference: `${assets}/internally-developed-software`,
    stem: [
      p("Ibis Co. developed software for internal use. Management authorized and committed to funding the project on January 15, 20X5, and the software was ready for its intended use on July 1, 20X5. Costs incurred in 20X5:"),
      table(
        ["Evaluating alternatives and selecting a vendor (before January 15)", "$80,000"],
        ["Coding", "$300,000"],
        ["Testing, including parallel processing", "$60,000"],
        ["Installing the software on hardware", "$40,000"],
        ["Data conversion", "$15,000"],
        ["Training employees", "$25,000"],
      ),
      p("Ibis amortizes the software on a straight-line basis over five years. What amortization expense should Ibis recognize for 20X5?"),
    ],
    choices: choices("$40,000", "$44,000", "$48,000", "$80,000"),
    answer: "A",
    explanation:
      "Capitalized cost is the application development stage cost: coding, testing and installation, $400,000. Amortization starts when the software is ready for its intended use, so 20X5 carries half a year: $400,000 / 5 x 6/12 = $40,000. Capitalizing data conversion and training gives $44,000, capitalizing the preliminary-stage cost gives $48,000, and a full year gives $80,000.",
  },

  // II-C Revenue recognition
  {
    id: "bar-revenue-ssp-allocation-bundle",
    blueprint: "II-C",
    skill: "Analysis",
    reference: `${assets}/revenue-recognition`,
    stem: [
      p("On October 1, 20X5, Quarry Systems contracted to sell a customer equipment, installation and 24 months of maintenance for a total price of $90,000. Each is a distinct performance obligation. The equipment was delivered and installed on October 1, and maintenance began that day. Standalone selling prices are:"),
      table(
        ["Equipment", "$70,000"],
        ["Installation", "$10,000"],
        ["Maintenance (24 months)", "$20,000"],
      ),
      p("What revenue should Quarry recognize from the contract for the year ended December 31, 20X5?"),
    ],
    choices: choices("$72,000", "$74,250", "$82,500", "$90,000"),
    answer: "B",
    explanation:
      "The $10,000 discount is allocated in proportion to standalone selling prices (90% of each): equipment $63,000, installation $9,000 and maintenance $18,000. The equipment and installation are satisfied on October 1, and maintenance is recognized over time: $18,000 x 3/24 = $2,250. Total $74,250. Using unallocated standalone prices gives $82,500, omitting maintenance gives $72,000, and recognizing the whole price up front gives $90,000.",
  },
  {
    id: "bar-variable-consideration-expected-value",
    blueprint: "II-C",
    skill: "Analysis",
    reference: `${assets}/revenue-recognition`,
    stem: [
      p("Rook Consulting agrees to perform a cost-reduction project for a fixed fee of $1,000,000 plus a bonus that depends on the savings the client achieves. Rook estimates the following outcomes:"),
      table(
        ["No bonus", "20% probability"],
        ["$100,000 bonus", "50% probability"],
        ["$200,000 bonus", "30% probability"],
      ),
      p("Rook has many similar contracts and concludes that the expected value method best predicts the consideration it will receive, and that it is probable that including this estimate will not result in a significant reversal of revenue. What is the transaction price?"),
    ],
    choices: choices("$1,000,000", "$1,100,000", "$1,110,000", "$1,200,000"),
    answer: "C",
    explanation:
      "The expected value is the probability-weighted sum: $0 x 20% + $100,000 x 50% + $200,000 x 30% = $110,000, so the transaction price is $1,110,000 (ASC 606-10-32-8). Because the constraint is met, the estimate is included. $1,100,000 uses the most likely amount, which suits binary outcomes; $1,000,000 ignores the bonus, and $1,200,000 assumes the maximum.",
  },
  {
    id: "bar-principal-agent-booking-commission",
    blueprint: "II-C",
    skill: "Analysis",
    reference: `${assets}/revenue-recognition`,
    stem: [
      p("Sable Travel runs a website on which travelers book hotel rooms. The hotels set room rates, provide the rooms, handle complaints and refunds, and bear the risk of unsold rooms. Sable collects the room price from the traveler, keeps a commission of 15% of the room price and remits the rest to the hotel. Sable's commission is earned and nonrefundable when a booking is made."),
      p("In March travelers made bookings with room prices totaling $400,000, of which $50,000 is for stays in April. How much revenue should Sable recognize for March?"),
    ],
    choices: choices("$52,500", "$60,000", "$350,000", "$400,000"),
    answer: "B",
    explanation:
      "Sable does not control the rooms before they transfer to travelers: the hotels are primarily responsible for fulfillment, bear inventory risk and set prices. Sable is an agent and recognizes its commission, net, when its performance obligation, arranging the booking, is satisfied: 15% x $400,000 = $60,000. Deferring commissions on April stays gives $52,500; $350,000 and $400,000 are gross amounts a principal would report.",
  },
  {
    id: "bar-symbolic-license-royalty",
    blueprint: "II-C",
    skill: "Analysis",
    reference: `${assets}/revenue-recognition`,
    stem: [
      p("On January 1, 20X5, Tern Brands granted a restaurant operator a five-year license to use the Tern name and logo in a region. Throughout the license period Tern will keep promoting and maintaining the brand, and those activities significantly affect the brand's value. The operator paid a nonrefundable upfront fee of $500,000 and also owes a royalty of 5% of its sales, which were $2,000,000 in 20X5."),
      p("What revenue should Tern recognize from the license in 20X5?"),
    ],
    choices: choices("$100,000", "$200,000", "$500,000", "$600,000"),
    answer: "B",
    explanation:
      "A brand license is symbolic intellectual property: the customer receives a right to access IP that Tern's ongoing activities support, so the fee is recognized over time, $500,000 / 5 = $100,000 a year. Under the sales-based royalty exception, the royalty is recognized as the operator's sales occur: 5% x $2,000,000 = $100,000. Total $200,000. Recognizing the upfront fee at a point in time gives $500,000 or $600,000.",
  },
  {
    id: "bar-contract-modification-not-ssp",
    blueprint: "II-C",
    skill: "Analysis",
    reference: `${assets}/revenue-recognition`,
    stem: [
      p("Umbra Co. contracted to deliver 1,000 identical units to a customer at $50 each; each unit is distinct and transfers at a point in time. After 400 units were delivered, the parties modified the contract to add 300 units at $45 each. The standalone selling price of a unit remains $50, and the $45 price does not reflect it."),
      p("What revenue should Umbra recognize for each of the 900 units still to be delivered?"),
    ],
    choices: choices("$45.00", "$47.50", "$48.33", "$50.00"),
    answer: "C",
    explanation:
      "The added units are distinct, but their price does not reflect standalone selling price, so the modification is not a separate contract. Because the remaining units are distinct from those already delivered, Umbra treats it as the termination of the old contract and the creation of a new one (ASC 606-10-25-13(a)): (600 x $50 + 300 x $45) / 900 = $43,500 / 900 = $48.33 per unit. A simple average of the two prices gives $47.50.",
  },
  {
    id: "bar-revenue-analytics-bill-and-hold",
    blueprint: "II-C",
    skill: "Analysis",
    reference: `${assets}/revenue-recognition`,
    stem: [
      p("An analyst reviews a dashboard of Vireo Co.'s fourth-quarter revenue, built from sales, shipping and contract data. Which pattern most likely indicates that revenue was recognized before control transferred to the customer?"),
    ],
    choices: choices(
      "Revenue that rose steadily each month, in line with order volumes, shipping records and customer acceptance dates.",
      "Larger average discounts on orders from long-standing customers with volume agreements.",
      "A December increase in sales that matches the seasonal pattern of the three prior years.",
      "A year-end spike in unrequested bill-and-hold sales, with the goods left in Vireo's general inventory.",
    ),
    answer: "D",
    explanation:
      "Under a bill-and-hold arrangement, control transfers only if, among other conditions, the arrangement has a substantive reason (such as a customer request) and the goods are identified separately as the customer's (ASC 606-10-55-83). Unrequested arrangements with goods left in general inventory, concentrated at year-end, signal premature revenue. Revenue that tracks shipments, discounts under existing agreements and a normal seasonal pattern are expected results.",
  },
  {
    id: "bar-right-of-return-revenue",
    blueprint: "II-C",
    skill: "Analysis",
    reference: `${assets}/revenue-recognition`,
    stem: [
      p("On December 20, Wren Co. sold 1,000 units to retailers for $200 each. The units cost Wren $120 each. Retailers may return unsold units for a full refund within 60 days, and based on extensive history Wren expects 5% of the units to be returned."),
      p("What revenue and gross profit should Wren recognize for the sale?"),
    ],
    choices: choices(
      "Revenue of $190,000 and gross profit of $70,000.",
      "Revenue of $200,000 and gross profit of $80,000.",
      "No revenue or gross profit until the return period ends.",
      "Revenue of $190,000 and gross profit of $76,000.",
    ),
    answer: "D",
    explanation:
      "Expected returns are variable consideration. Wren recognizes revenue for the units it expects to keep, 950 x $200 = $190,000, a $10,000 refund liability, and an asset of $6,000 for its right to recover the returned goods, so cost of sales is 950 x $120 = $114,000 and gross profit is $76,000. Charging the full $120,000 of cost gives $70,000; ignoring returns gives $80,000; and a reliable estimate means recognition need not wait for the return period to end.",
  },

  // II-D Stock compensation (share-based payments)
  {
    id: "bar-market-condition-award",
    blueprint: "II-D",
    skill: "Remembering and Understanding",
    reference: `${assets}/stock-compensation`,
    stem: [
      p("Under ASC 718, how does a market condition, such as a requirement that the entity's share price reach a target, affect an equity-classified award granted to employees?"),
    ],
    choices: choices(
      "It is reflected in grant-date fair value, and cost is recognized for employees who render the service even if the condition is never met.",
      "It is excluded from grant-date fair value, and cost is recognized only if meeting the condition becomes probable.",
      "It is reflected in grant-date fair value, but any cost already recognized is reversed if the condition is not met by the end of the service period.",
      "It causes the award to be classified as a liability and remeasured at fair value each reporting date.",
    ),
    answer: "A",
    explanation:
      "A market condition is built into the grant-date fair value, for example through a lattice or Monte Carlo model, so compensation cost is recognized as long as the requisite service is rendered, whether or not the market condition is satisfied. Excluding the condition from fair value and recognizing cost only when it is probable is the treatment for performance conditions. A market condition alone does not make the award a liability.",
  },
  {
    id: "bar-stock-options-forfeiture-revision",
    blueprint: "II-D",
    skill: "Application",
    reference: `${assets}/stock-compensation`,
    stem: [
      p("On January 1, 20X1, Alder Corp. granted 10,000 stock options to key employees. The options vest at the end of four years of service (cliff vesting), and their grant-date fair value is $12 per option. Alder estimates forfeitures rather than accounting for them as they occur. At grant it expected 10% of the options to be forfeited; at the end of 20X2 it revised the estimate to 15%."),
      p("What compensation cost should Alder recognize for 20X2?"),
    ],
    choices: choices("$24,000", "$25,500", "$27,000", "$30,000"),
    answer: "A",
    explanation:
      "Cost recognized in 20X1 was 10,000 x 90% x $12 x 1/4 = $27,000. A change in the forfeiture estimate is recognized through a cumulative catch-up: cumulative cost at the end of 20X2 is 10,000 x 85% x $12 x 2/4 = $51,000, so 20X2 cost is $51,000 - $27,000 = $24,000. $25,500 applies the new estimate to one year without the catch-up, and $30,000 ignores forfeitures.",
  },
  {
    id: "bar-cash-settled-sars",
    blueprint: "II-D",
    skill: "Application",
    reference: `${assets}/stock-compensation`,
    stem: [
      p("On January 1, 20X1, Birchwood Inc. granted 20,000 stock appreciation rights (SARs) that will be settled in cash and vest at the end of three years of service. All are expected to vest. The fair value of each SAR was $6 at December 31, 20X1, and $9 at December 31, 20X2."),
      p("What compensation cost should Birchwood recognize for 20X2?"),
    ],
    choices: choices("$40,000", "$60,000", "$80,000", "$120,000"),
    answer: "C",
    explanation:
      "Cash-settled SARs are liability-classified and remeasured at fair value each reporting date, with cost recognized for the portion of service rendered. Cumulative cost at the end of 20X2 is 20,000 x $9 x 2/3 = $120,000; less 20X1 cost of 20,000 x $6 x 1/3 = $40,000, 20X2 cost is $80,000. $60,000 ignores the catch-up for 20X1's service, and $120,000 is the year-end liability, not the year's cost.",
  },

  // II-E Research and development costs
  {
    id: "bar-rd-expense-classification",
    blueprint: "II-E",
    skill: "Application",
    reference: `${assets}/research-and-development-costs`,
    stem: [
      p("Corliss Co. incurred the following costs during the year:"),
      table(
        ["Salaries of scientists developing a new battery chemistry", "$420,000"],
        ["Materials used in that research", "$85,000"],
        ["Depreciation of lab equipment that has alternative future uses (cost $300,000)", "$60,000"],
        ["Design, construction and testing of a pre-production prototype", "$150,000"],
        ["Design of tools and molds involving new technology", "$40,000"],
        ["Research performed for a customer under contract, to be reimbursed", "$90,000"],
        ["Routine quality control testing of current production", "$70,000"],
        ["Market research for the new battery", "$55,000"],
      ),
      p("What amount should Corliss report as research and development expense?"),
    ],
    choices: choices("$755,000", "$845,000", "$880,000", "$995,000"),
    answer: "A",
    explanation:
      "R&D expense is $420,000 + $85,000 + $60,000 + $150,000 + $40,000 = $755,000 (ASC 730). Equipment with alternative future uses is capitalized, so only its depreciation is R&D ($995,000 expenses the full cost). Research performed for others under contract is outside ASC 730 ($845,000), and routine quality control and market research are not R&D ($880,000).",
  },
  {
    id: "bar-acquired-ipr-and-d",
    blueprint: "II-E",
    skill: "Application",
    reference: `${assets}/research-and-development-costs`,
    stem: [
      p("During 20X5 Delgado Pharma had these transactions:"),
      table(
        ["In-process R&D project acquired in a business combination, at fair value", "$2,000,000"],
        ["In-process R&D compound bought in an asset acquisition (not a business); no alternative future use", "$800,000"],
        ["Costs incurred after the business combination to continue the acquired project", "$500,000"],
      ),
      p("Neither project was completed or abandoned by year-end. What research and development expense should Delgado report for 20X5?"),
    ],
    choices: choices("$500,000", "$1,300,000", "$2,500,000", "$3,300,000"),
    answer: "B",
    explanation:
      "In-process R&D acquired in a business combination is recognized at fair value as an indefinite-lived intangible asset until the project is completed or abandoned (ASC 805 and 350-30). In-process R&D acquired in an asset acquisition is expensed unless it has an alternative future use (ASC 730). Costs incurred after the acquisition are R&D expense. Expense = $800,000 + $500,000 = $1,300,000.",
  },

  // II-F Business combinations
  {
    id: "bar-contingent-consideration-liability",
    blueprint: "II-F",
    skill: "Remembering and Understanding",
    reference: `${comb}/business-combinations`,
    stem: [
      p("In a business combination, the acquirer agrees to pay the former owners additional cash if the acquiree meets an earnings target over the next two years. How should the acquirer account for this contingent consideration?"),
    ],
    choices: choices(
      "Include its fair value in consideration transferred, then remeasure the liability each reporting date, with post-acquisition changes in earnings.",
      "Recognize it only when payment becomes probable, with a corresponding increase in goodwill at that time.",
      "Include its acquisition-date fair value in consideration transferred and adjust goodwill for every later change in its fair value, whenever it occurs.",
      "Disclose the arrangement in the notes and record compensation expense when a payment is made.",
    ),
    answer: "A",
    explanation:
      "Contingent consideration is measured at acquisition-date fair value as part of the consideration transferred (ASC 805-30-25-5). If classified as a liability, it is remeasured to fair value each reporting date; changes from events after the acquisition date go to earnings, and only measurement-period adjustments for facts that existed at the acquisition date adjust goodwill. Equity-classified contingent consideration is not remeasured.",
  },
  {
    id: "bar-goodwill-consideration-transferred",
    blueprint: "II-F",
    skill: "Application",
    reference: `${comb}/business-combinations`,
    stem: [
      p("On July 1, Jarvis Corp. acquired 100% of Kell Co. Jarvis paid $5,000,000 in cash and issued 100,000 of its common shares with a fair value of $30 per share. It also agreed to pay up to $1,000,000 more if Kell meets revenue targets; the acquisition-date fair value of this contingent consideration is $400,000. Jarvis paid $150,000 of legal and advisory fees for the acquisition. The fair value of Kell's identifiable net assets is $7,600,000."),
      p("What amount of goodwill should Jarvis recognize?"),
    ],
    choices: choices("$400,000", "$800,000", "$950,000", "$1,400,000"),
    answer: "B",
    explanation:
      "Consideration transferred = $5,000,000 + 100,000 x $30 + $400,000 fair value of the contingent consideration = $8,400,000. Goodwill = $8,400,000 - $7,600,000 = $800,000. Acquisition-related costs are expensed (ASC 805-10-25-23), so adding them gives $950,000; omitting the contingent consideration gives $400,000; using its $1,000,000 maximum gives $1,400,000.",
  },
  {
    id: "bar-bargain-purchase-gain",
    blueprint: "II-F",
    skill: "Application",
    reference: `${comb}/business-combinations`,
    stem: [
      p("Larson Co. acquired 100% of Mead Co. for $2,000,000 in cash. The fair value of Mead's identifiable net assets is $2,300,000. Larson reassessed whether it had identified all assets acquired and liabilities assumed and reviewed its measurement procedures, and the excess remains."),
      p("How should Larson account for the $300,000 excess?"),
    ],
    choices: choices(
      "Recognize a $300,000 gain in earnings on the acquisition date.",
      "Reduce the recorded amounts of the acquired noncurrent assets proportionately.",
      "Record a deferred credit and amortize it to income over the acquired assets' lives.",
      "Credit additional paid-in capital for $300,000.",
    ),
    answer: "A",
    explanation:
      "After the required reassessment, an excess of the net assets acquired over the consideration transferred is a bargain purchase gain recognized in earnings on the acquisition date and attributed to the acquirer (ASC 805-30-25-2). Reducing noncurrent assets and deferring the credit were superseded practices, and the gain is not a capital transaction.",
  },
  {
    id: "bar-goodwill-nci-fair-value",
    blueprint: "II-F",
    skill: "Application",
    reference: `${comb}/business-combinations`,
    stem: [
      p("Nolan Corp. acquired 80% of the voting shares of Orr Co. for $4,000,000 in cash. On the acquisition date, the fair value of the 20% noncontrolling interest was $1,050,000, and the fair value of Orr's identifiable net assets was $4,500,000. Nolan measures the noncontrolling interest at fair value."),
      p("What amounts of goodwill and noncontrolling interest should the consolidated balance sheet report on the acquisition date?"),
    ],
    choices: choices(
      "Goodwill $400,000; noncontrolling interest $900,000.",
      "Goodwill $500,000; noncontrolling interest $1,000,000.",
      "Goodwill $550,000; noncontrolling interest $900,000.",
      "Goodwill $550,000; noncontrolling interest $1,050,000.",
    ),
    answer: "D",
    explanation:
      "Under the acquisition method, goodwill = consideration transferred + fair value of the noncontrolling interest - fair value of identifiable net assets = $4,000,000 + $1,050,000 - $4,500,000 = $550,000, and the NCI is reported at its $1,050,000 fair value. The NCI's fair value is not simply 20% of the value implied by the parent's price ($1,000,000) because the parent's price includes a control premium. Measuring NCI at its share of net assets ($900,000) is not the stated policy.",
  },

  // II-G Consolidated financial statements
  {
    id: "bar-vie-primary-beneficiary",
    blueprint: "II-G",
    skill: "Remembering and Understanding",
    reference: `${comb}/consolidated-financial-statements`,
    stem: [p("Under ASC 810, which party is the primary beneficiary of a variable interest entity (VIE) and therefore consolidates it?")],
    choices: choices(
      "The party that holds a majority of the VIE's voting equity interests.",
      "The party that has made the largest equity investment in the VIE.",
      "The party that would absorb a majority of the VIE's expected losses, regardless of which party directs the VIE's activities.",
      "The party with power over the VIE's most significant activities and exposure to losses or benefits that could be significant to it.",
    ),
    answer: "D",
    explanation:
      "The primary beneficiary has both (1) the power to direct the activities that most significantly affect the VIE's economic performance and (2) the obligation to absorb losses of, or the right to receive benefits from, the VIE that could potentially be significant (ASC 810-10-25-38A). Voting interests do not determine control of a VIE, and the older test based solely on absorbing a majority of expected losses was replaced.",
  },
  {
    id: "bar-translation-adjustment-oci",
    blueprint: "II-G",
    skill: "Application",
    reference: `${comb}/foreign-currency-translation`,
    stem: [
      p("Pax Co., a U.S. company, owns 100% of a foreign subsidiary whose functional currency is its local currency (LC). The subsidiary's net assets were LC 1,000,000 at the beginning of the year. Its net income for the year was LC 200,000, and it paid no dividends. Exchange rates (U.S. dollars per LC):"),
      table(
        ["Beginning of year", "$1.20"],
        ["Average for the year", "$1.25"],
        ["End of year", "$1.30"],
      ),
      p("What translation adjustment arises for the year, and where is it reported?"),
    ],
    choices: choices(
      "A $100,000 gain in other comprehensive income.",
      "A $110,000 gain in other comprehensive income.",
      "A $110,000 gain in net income.",
      "A $120,000 gain in other comprehensive income.",
    ),
    answer: "B",
    explanation:
      "Ending net assets of LC 1,200,000 translate at the current rate to $1,560,000. Beginning net assets at the beginning rate ($1,200,000) plus income at the average rate ($250,000) total $1,450,000. The $110,000 difference is a translation gain reported in other comprehensive income (ASC 830-30-45-12). Only remeasurement gains and losses, which arise when the functional currency is the dollar, go to net income.",
  },
  {
    id: "bar-cta-reclassified-on-sale",
    blueprint: "II-G",
    skill: "Application",
    reference: `${comb}/foreign-currency-translation`,
    stem: [
      p("Quint Corp. sells its entire interest in a wholly owned foreign subsidiary whose functional currency is the euro. Accumulated other comprehensive income includes a $300,000 cumulative translation adjustment credit related to the subsidiary."),
      p("How should Quint report the $300,000?"),
    ],
    choices: choices(
      "Leave it in accumulated other comprehensive income until the consolidated group is liquidated.",
      "Transfer it directly to retained earnings without affecting net income.",
      "Report it as a prior-period adjustment to opening retained earnings.",
      "Reclassify it to net income as part of the gain or loss on the sale.",
    ),
    answer: "D",
    explanation:
      "When a parent sells its investment in a foreign entity, the accumulated translation adjustment for that entity is released from accumulated other comprehensive income and included in net income as part of the gain or loss on sale (ASC 830-30-40-1). This reclassification adjustment appears in other comprehensive income for the period. It is not transferred directly to retained earnings or treated as a prior-period adjustment.",
  },
  {
    id: "bar-nci-share-of-net-income",
    blueprint: "II-G",
    skill: "Application",
    reference: `${comb}/consolidated-financial-statements`,
    stem: [
      p("Reyes Corp. owns 70% of Stark Co. and measured the noncontrolling interest at fair value at acquisition. This year Stark reported net income of $500,000 and paid dividends of $100,000. Amortization of the acquisition-date fair value adjustment to Stark's building is $20,000 a year."),
      p("What amount of consolidated net income is attributable to the noncontrolling interest?"),
    ],
    choices: choices("$114,000", "$120,000", "$144,000", "$150,000"),
    answer: "C",
    explanation:
      "Because the NCI was measured at fair value, the fair value adjustments, and their amortization, belong to all owners in proportion to their interests. NCI net income = 30% x ($500,000 - $20,000) = $144,000. Dividends are distributions that reduce the NCI balance, not its share of income ($114,000 or $120,000), and ignoring the amortization gives $150,000.",
  },

  // II-H Derivatives and hedge accounting
  {
    id: "bar-derivative-defining-characteristics",
    blueprint: "II-H",
    skill: "Remembering and Understanding",
    reference: `${comb}/derivatives-and-hedge-accounting`,
    stem: [p("Under ASC 815, which of the following is a characteristic that a financial instrument must have to meet the definition of a derivative?")],
    choices: choices(
      "It requires an initial net investment approximately equal to the fair value of the underlying asset.",
      "It is traded on a regulated exchange that sets its terms.",
      "It is designated by management as a hedge of an identified risk exposure.",
      "It has one or more underlyings and one or more notional amounts or payment provisions.",
    ),
    answer: "D",
    explanation:
      "A derivative has (1) one or more underlyings and one or more notional amounts or payment provisions, (2) no initial net investment or one smaller than would be needed for contracts with a similar response to market factors, and (3) terms that require or permit net settlement (ASC 815-10-15-83). Many derivatives trade over the counter, and an instrument is a derivative whether or not it is designated as a hedge.",
  },
  {
    id: "bar-cash-flow-hedge-swap",
    blueprint: "II-H",
    skill: "Application",
    reference: `${comb}/derivatives-and-hedge-accounting`,
    stem: [
      p("On January 1, Tolland Co. borrowed $10,000,000 at a variable rate of SOFR plus 1%, reset annually. To fix its interest cost, it entered into a pay-fixed 5%, receive-SOFR interest rate swap on a $10,000,000 notional amount and designated it as a cash flow hedge that is highly effective. SOFR for the year was 4.5%. At year-end the swap was an asset with a fair value of $120,000."),
      p("What interest expense does Tolland recognize for the year, and how is the change in the swap's fair value reported?"),
    ],
    choices: choices(
      "Interest expense of $550,000; a $120,000 gain in net income.",
      "Interest expense of $600,000; a $120,000 gain in other comprehensive income.",
      "Interest expense of $600,000; a $120,000 gain in net income, offset by a $120,000 increase in the debt.",
      "Interest expense of $650,000; a $120,000 gain in other comprehensive income.",
    ),
    answer: "B",
    explanation:
      "Interest on the debt is 5.5% x $10,000,000 = $550,000, and the net swap settlement adds (5.0% - 4.5%) x $10,000,000 = $50,000, for $600,000, an effectively fixed 6%. In a cash flow hedge, the change in the hedging instrument's fair value is recorded in other comprehensive income and reclassified to earnings when the hedged interest affects earnings (ASC 815-30-35-3). Adjusting the debt's carrying amount is fair value hedge accounting.",
  },
  {
    id: "bar-fair-value-hedge-fixed-debt",
    blueprint: "II-H",
    skill: "Application",
    reference: `${comb}/derivatives-and-hedge-accounting`,
    stem: [
      p("Upton Corp. has $5,000,000 of 6% fixed-rate notes payable. It entered into a receive-fixed 6%, pay-SOFR interest rate swap on a $5,000,000 notional amount and designated it as a fair value hedge of the notes' benchmark interest rate risk. During the year benchmark rates rose. The swap's fair value fell by $80,000, to a liability, and the fair value of the notes attributable to the benchmark rate fell by $80,000."),
      p("What is the carrying amount of the notes at year-end, and what is the net effect of the two fair value changes on earnings?"),
    ],
    choices: choices(
      "$4,920,000, with no net effect on earnings.",
      "$4,920,000, with an $80,000 loss in earnings.",
      "$5,000,000, with an $80,000 loss in other comprehensive income.",
      "$5,080,000, with no net effect on earnings.",
    ),
    answer: "A",
    explanation:
      "In a fair value hedge, the derivative's change in fair value is recognized in earnings, and the hedged item's carrying amount is adjusted for the change in fair value attributable to the hedged risk, also through earnings, in the same income statement line (ASC 815-25-35-1). The $80,000 swap loss and the $80,000 gain from writing the notes down to $4,920,000 offset. Recording the swap loss in OCI is cash flow hedge accounting.",
  },

  // II-I Leases
  {
    id: "bar-lessor-sales-type-criterion",
    blueprint: "II-I",
    skill: "Remembering and Understanding",
    reference: `${comb}/leases`,
    stem: [p("Which of the following conditions, by itself, requires a lessor to classify a lease as a sales-type lease?")],
    choices: choices(
      "Lease payments plus a residual value guarantee from an unrelated third party equal substantially all of the asset's fair value.",
      "Collection of the lease payments and any residual value guarantee is not probable.",
      "The lease term is for the major part of the remaining economic life of the underlying asset.",
      "The lessee has an option to purchase the asset for its fair value on the exercise date.",
    ),
    answer: "C",
    explanation:
      "A lease is sales-type if it meets any of five criteria in ASC 842-10-25-2, including a lease term for the major part of the asset's remaining economic life. A third-party residual guarantee that brings the payments to substantially all of fair value leads to direct financing classification (if collectibility is probable), not sales-type. Collectibility does not create a sales-type lease, and a fair value purchase option is not reasonably certain to be exercised.",
  },
  {
    id: "bar-lessor-selling-profit",
    blueprint: "II-I",
    skill: "Application",
    reference: `${comb}/leases`,
    stem: [
      p("On January 1, Vance Equipment leased a machine with a carrying amount of $400,000 to a customer. The lease requires five annual payments of $120,000, due at the start of each year beginning January 1, and covers the machine's entire economic life; no residual value is expected. The rate implicit in the lease is 8%, and collectibility is probable."),
      table(
        ["Present value of an annuity due of $1, 8%, 5 periods", "4.3121"],
        ["Present value of an ordinary annuity of $1, 8%, 5 periods", "3.9927"],
      ),
      p("What selling profit should Vance recognize at lease commencement?"),
    ],
    choices: choices("$0", "$79,124", "$117,452", "$200,000"),
    answer: "C",
    explanation:
      "The lease covers the asset's whole economic life, so it is a sales-type lease. The net investment is the present value of the payments in advance: $120,000 x 4.3121 = $517,452. Selling profit = $517,452 - $400,000 carrying amount = $117,452. The ordinary annuity factor gives $79,124, undiscounted payments give $200,000, and $0 would be right only for an operating lease.",
  },
  {
    id: "bar-sale-leaseback-above-fair-value",
    blueprint: "II-I",
    skill: "Application",
    reference: `${comb}/leases`,
    stem: [
      p("Wilcox Co. sold an office building with a carrying amount of $1,500,000 to an unrelated investor for $2,100,000 and immediately leased it back for five years. The building's fair value is $2,000,000. The transfer qualifies as a sale under ASC 606, and the leaseback is an operating lease."),
      p("What gain should Wilcox recognize on the sale?"),
    ],
    choices: choices("$0", "$100,000", "$500,000", "$600,000"),
    answer: "C",
    explanation:
      "When the sale price exceeds fair value, the excess is additional financing from the buyer-lessor, recorded as a financial liability (ASC 842-40-30-2). The gain is measured using fair value: $2,000,000 - $1,500,000 = $500,000, recognized when control transfers. $600,000 ignores the off-market adjustment, and $0 would apply only to a failed sale.",
  },
  {
    id: "bar-substitution-right-no-lease",
    blueprint: "II-I",
    skill: "Analysis",
    reference: `${comb}/leases`,
    stem: [
      p("Yardley Co. signed a three-year contract with a logistics provider for the use of delivery vans. The contract specifies a type of van but not particular vehicles. The provider may substitute any comparable van at any time without Yardley's approval, keeps a large pool of vans at a nearby depot, and benefits economically from substituting vans as it reroutes its fleet. Yardley recorded a right-of-use asset and a lease liability."),
      p("How should Yardley account for the arrangement?"),
    ],
    choices: choices(
      "As a finance lease, because the contract runs for three years.",
      "As an operating lease, with a right-of-use asset and a lease liability measured at the present value of the payments.",
      "As a short-term lease, because no specific van is identified.",
      "As a service contract, expensing the payments as incurred, because the substitution right is substantive.",
    ),
    answer: "D",
    explanation:
      "A contract contains a lease only if there is an identified asset. A supplier's substitution right is substantive when the supplier has the practical ability to substitute throughout the period and would benefit economically from doing so (ASC 842-10-15-10). Both conditions are met, so there is no identified asset and no lease; Yardley should derecognize the right-of-use asset and liability. A three-year term is not short-term.",
  },
  {
    id: "bar-lessee-operating-classification",
    blueprint: "II-I",
    skill: "Analysis",
    reference: `${comb}/leases`,
    stem: [
      p("Zeller Co. leases equipment for five years. The equipment has a remaining economic life of eight years and a fair value of $500,000, and the present value of the lease payments is $425,000. Ownership does not transfer, there is no purchase option, and the equipment is not specialized. Zeller's controller classified the lease as a finance lease because the lease term exceeds half of the asset's life."),
      p("Which statement about Zeller's accounting is correct?"),
    ],
    choices: choices(
      "The classification is correct, because the five-year lease term exceeds 50% of the asset's remaining economic life.",
      "The lease is a finance lease, because the present value of the payments exceeds 75% of the asset's fair value.",
      "The lease is an operating lease, so Zeller should record rent expense only and no asset or liability.",
      "The lease is an operating lease, so Zeller should still recognize an asset and a liability but report a single straight-line lease cost.",
    ),
    answer: "D",
    explanation:
      "Using the common reference points in ASC 842-10-55-2, five of eight years (62.5%) is not a major part of the economic life (75% or more), and $425,000 is 85% of fair value, short of substantially all (90% or more). No other criterion is met, so the lease is an operating lease. A lessee still recognizes a right-of-use asset and a lease liability for an operating lease but reports a single lease cost on a straight-line basis.",
  },
  {
    id: "bar-lessee-rou-asset-measurement",
    blueprint: "II-I",
    skill: "Analysis",
    reference: `${comb}/leases`,
    stem: [
      p("Under a new office lease, Abbot Co. received a $10,000 cash incentive from the lessor and paid a broker a $5,000 commission that it would not have incurred without the lease. The present value of the lease payments at commencement is $200,000, and no payments were made at or before commencement. Abbot's accountant recorded a right-of-use asset of $215,000."),
      p("At what amount should Abbot have recorded the right-of-use asset?"),
    ],
    choices: choices("$185,000", "$195,000", "$205,000", "$215,000"),
    answer: "B",
    explanation:
      "The right-of-use asset equals the lease liability ($200,000), plus lease payments made at or before commencement ($0) and initial direct costs ($5,000), less lease incentives received ($10,000): $195,000 (ASC 842-20-30-5). The accountant added the incentive instead of deducting it. Deducting the commission gives $185,000, and ignoring the incentive gives $205,000.",
  },

  // II-J Public company reporting topics
  {
    id: "bar-segment-ten-percent-revenue-test",
    blueprint: "II-J",
    skill: "Remembering and Understanding",
    reference: `${comb}/public-company-reporting-topics`,
    stem: [
      p("Under ASC 280, an operating segment is a reportable segment if it meets any one of several quantitative thresholds. Which of the following is one of those thresholds?"),
    ],
    choices: choices(
      "Its revenue from sales to external customers alone, excluding intersegment sales, is at least 10% of consolidated revenue.",
      "Its operating cash flows are at least 10% of consolidated operating cash flows.",
      "Its employees make up at least 10% of the entity's total workforce.",
      "Its reported revenue, including intersegment sales, is at least 10% of the combined revenue of all operating segments.",
    ),
    answer: "D",
    explanation:
      "The three 10% tests compare a segment's reported revenue (external and intersegment), the absolute amount of its profit or loss, and its assets with the combined amounts for all operating segments (ASC 280-10-50-12). Cash flows and headcount are not tests. Separately, reportable segments must together account for at least 75% of consolidated revenue from external customers.",
  },
  {
    id: "bar-regulation-s-x-years-presented",
    blueprint: "II-J",
    skill: "Remembering and Understanding",
    reference: `${comb}/public-company-reporting-topics`,
    stem: [
      p("Under Regulation S-X, the annual report on Form 10-K of a large accelerated filer must include audited balance sheets as of the end of each of the most recent ___ fiscal years and audited statements of comprehensive income, cash flows and changes in stockholders' equity for each of the most recent ___ fiscal years."),
      p("Which pair of numbers completes the sentence?"),
    ],
    choices: choices("Two; two.", "Two; three.", "Three; three.", "Three; five."),
    answer: "B",
    explanation:
      "Rules 3-01 and 3-02 of Regulation S-X require audited balance sheets for the two most recent fiscal year-ends and audited statements of comprehensive income, cash flows and changes in equity for each of the three most recent fiscal years. Smaller reporting companies may present two years of each under Article 8, and five years is not required by either rule.",
  },
  {
    id: "bar-xbrl-purpose",
    blueprint: "II-J",
    skill: "Remembering and Understanding",
    reference: `${comb}/public-company-reporting-topics`,
    stem: [p("Which statement best describes the purpose of XBRL in SEC reporting?")],
    choices: choices(
      "It tags each amount and disclosure with an element from a standard taxonomy so that software can read and compare the data.",
      "It provides assurance that the tagged financial statements are free of material misstatement.",
      "It replaces the human-readable HTML filing, which the SEC no longer requires registrants to submit with their periodic reports.",
      "It requires every registrant to use the same chart of accounts in its general ledger.",
    ),
    answer: "A",
    explanation:
      "XBRL (eXtensible Business Reporting Language) attaches machine-readable tags from a taxonomy, such as the US GAAP Financial Reporting Taxonomy, to each fact in a filing so that users and software can extract, analyze and compare data. With Inline XBRL the tags are embedded in the human-readable HTML document, which is still the filing. Tagging gives no assurance and does not dictate a company's chart of accounts.",
  },

  // II-K Financial statements of employee benefit plans
  {
    id: "bar-db-plan-accumulated-benefits",
    blueprint: "II-K",
    skill: "Remembering and Understanding",
    reference: `${comb}/employee-benefit-plans`,
    stem: [
      p("Which of the following must a defined benefit pension plan present in its financial statements but a defined contribution pension plan need not?"),
    ],
    choices: choices(
      "Information about the actuarial present value of accumulated plan benefits.",
      "A statement of net assets available for benefits.",
      "A statement of changes in net assets available for benefits.",
      "A statement of cash flows prepared using the direct method.",
    ),
    answer: "A",
    explanation:
      "Both types of plan present a statement of net assets available for benefits and a statement of changes in net assets available for benefits. A defined benefit plan must also present the actuarial present value of accumulated plan benefits and the significant effects of changes in it (ASC 960-205-45). A defined contribution plan has no benefit obligation beyond account balances, and neither plan is required to present a statement of cash flows.",
  },
  {
    id: "bar-dc-plan-net-assets",
    blueprint: "II-K",
    skill: "Application",
    reference: `${comb}/employee-benefit-plans`,
    stem: [
      p("The Sterling Co. 401(k) Plan, a defined contribution plan, had net assets available for benefits of $12,000,000 at the beginning of the year. During the year:"),
      table(
        ["Employer contributions", "$900,000"],
        ["Participant contributions", "$600,000"],
        ["Net appreciation in the fair value of investments", "$750,000"],
        ["Interest and dividends", "$300,000"],
        ["Benefits paid to participants", "$1,100,000"],
        ["Administrative expenses", "$80,000"],
      ),
      p("What amount should the plan report as net assets available for benefits at year-end?"),
    ],
    choices: choices("$12,620,000", "$12,770,000", "$13,370,000", "$13,450,000"),
    answer: "C",
    explanation:
      "Additions are contributions of $1,500,000 and investment income of $1,050,000 (appreciation plus interest and dividends); deductions are benefits of $1,100,000 and administrative expenses of $80,000. Net assets = $12,000,000 + $2,550,000 - $1,180,000 = $13,370,000. Omitting the appreciation gives $12,620,000, omitting participant contributions gives $12,770,000, and omitting administrative expenses gives $13,450,000.",
  },
];
