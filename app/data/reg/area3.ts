import type { McqQuestion } from "~/exam/types";
import { choices, p, table } from "../build";

/**
 * REG Area III: Federal Taxation of Property Transactions (5-15% of the
 * section). Written for this project.
 */
const ch = "/reg/property-transactions";
const basis = `${ch}/determination-of-basis`;
const recovery = `${ch}/cost-recovery-depreciation-and-amortization`;
const review = `${ch}/reviewing-a-depreciation-schedule`;

export const regArea3: McqQuestion[] = [
  {
    id: "reg-purchased-machine-basis",
    blueprint: "III-A",
    skill: "Application",
    reference: basis,
    stem: [
      p("In 2026, Kerr Manufacturing bought a new machine for its factory and incurred the following costs:"),
      table(
        ["Purchase price", "$80,000"],
        ["Sales tax", "$6,400"],
        ["Freight to the factory", "$1,800"],
        ["Installation and testing before first use", "$3,200"],
        ["Training employees to operate the machine", "$2,500"],
        ["First-year maintenance contract", "$1,200"],
      ),
      p("What is Kerr's initial basis in the machine?"),
    ],
    choices: choices("$88,200", "$91,400", "$93,900", "$95,100"),
    answer: "B",
    explanation:
      "The basis of purchased property is its cost plus all costs to acquire it and get it ready for its intended use, including sales tax, freight and installation and testing: $80,000 + $6,400 + $1,800 + $3,200 = $91,400. Employee training and the maintenance contract are separate costs deducted or amortized on their own, not added to the machine's basis.",
  },
  {
    id: "reg-gift-dual-basis-no-gain-or-loss",
    blueprint: "III-A",
    skill: "Application",
    reference: basis,
    stem: [
      p("In 2026, Ruth received shares of stock as a gift from her uncle. The uncle's adjusted basis in the shares was $30,000, and their fair market value on the date of the gift was $22,000. No gift tax was paid. Later in 2026, Ruth sold the shares to an unrelated buyer for $25,000."),
      p("What gain or loss does Ruth recognize on the sale?"),
    ],
    choices: choices("$8,000 loss", "$5,000 loss", "No gain or loss", "$3,000 gain"),
    answer: "C",
    explanation:
      "When the fair market value of gifted property is less than the donor's basis at the date of the gift, the donee uses the donor's basis ($30,000) to measure gain and the fair market value ($22,000) to measure loss (IRC §1015(a)). A $25,000 sale produces no gain using $30,000 and no loss using $22,000, so no gain or loss is recognized.",
  },
  {
    id: "reg-inherited-stock-alternate-valuation",
    blueprint: "III-A",
    skill: "Application",
    reference: basis,
    stem: [
      p("Elena died on February 10, 2026, owning stock with an adjusted basis of $40,000 and a fair market value of $120,000. Her executor properly elected the alternate valuation date for the estate. On June 10, 2026, when its fair market value was $110,000, the executor distributed the stock to Elena's son. The stock's fair market value on August 10, 2026, was $105,000."),
      p("What is the son's basis in the stock?"),
    ],
    choices: choices("$40,000", "$105,000", "$110,000", "$120,000"),
    answer: "C",
    explanation:
      "Inherited property generally takes a basis equal to its fair market value at the date of death (IRC §1014). When the executor elects the alternate valuation date, property is valued six months after death, except that property distributed or sold within the six months is valued on the date of distribution or sale (§2032(a)(1)). The stock was distributed on June 10, so its basis is $110,000.",
  },
  {
    id: "reg-wash-sale-replacement-basis",
    blueprint: "III-A",
    skill: "Application",
    reference: basis,
    stem: [
      p("On November 20, 2026, Gil sold 200 shares of Talon Corp. common stock for $9,000. He had bought the shares in 2023 for $12,000. On December 5, 2026, Gil bought 150 shares of Talon Corp. common stock for $7,050."),
      p("What is Gil's basis in the 150 shares bought on December 5, 2026?"),
    ],
    choices: choices("$7,050", "$9,000", "$9,300", "$10,050"),
    answer: "C",
    explanation:
      "Gil bought substantially identical stock within 30 days after the loss sale, so the wash sale rule of IRC §1091 disallows the loss on the 150 replaced shares: $3,000 × 150/200 = $2,250. The disallowed loss is added to the basis of the new shares: $7,050 + $2,250 = $9,300. The remaining $750 of loss on the 50 shares not replaced is recognized.",
  },
  {
    id: "reg-converted-residence-depreciable-basis",
    blueprint: "III-A",
    skill: "Application",
    reference: basis,
    stem: [
      p("On July 1, 2026, Ana converted her former personal residence to a rental property. On that date, her adjusted basis was $50,000 for the land and $200,000 for the house. The fair market values were $70,000 for the land and $180,000 for the house."),
      p("What is Ana's basis for depreciating the house?"),
    ],
    choices: choices("$180,000", "$200,000", "$230,000", "$250,000"),
    answer: "A",
    explanation:
      "When personal-use property is converted to business or rental use, the basis for depreciation is the lower of the property's adjusted basis or its fair market value on the date of conversion (Reg. §1.168(i)-4(b)). The house's fair market value of $180,000 is lower than its $200,000 adjusted basis. Land is not depreciable.",
  },
  {
    id: "reg-startup-cost-amortization",
    blueprint: "III-B",
    skill: "Application",
    reference: recovery,
    stem: [
      p("Lark LLC, a calendar-year business, incurred $53,000 of start-up costs before it began business on October 1, 2026. It made no election to forgo the deduction."),
      p("What is Lark's total deduction for start-up costs in 2026?"),
    ],
    choices: choices("$883", "$2,850", "$5,400", "$5,800"),
    answer: "B",
    explanation:
      "IRC §195 allows an immediate deduction of up to $5,000 of start-up costs, reduced dollar for dollar by costs above $50,000: $5,000 - $3,000 = $2,000. The remaining $51,000 is amortized ratably over 180 months beginning with the month business begins: $51,000 / 180 × 3 months = $850. Total: $2,000 + $850 = $2,850.",
  },
  {
    id: "reg-mid-quarter-convention-review",
    blueprint: "III-B",
    skill: "Analysis",
    reference: review,
    stem: [
      p("You are reviewing the 2026 depreciation schedule of Birch Co., a calendar-year corporation. Birch placed the following 7-year MACRS property in service in 2026 and elected out of bonus depreciation for 7-year property. It made no §179 election and placed no other depreciable property in service."),
      table(
        ["February 10", "$100,000"],
        ["July 22", "$40,000"],
        ["November 15", "$120,000"],
      ),
      p("The preparer applied the half-year convention to all three assets and reported first-year depreciation of $37,154. First-year MACRS rates for 7-year property are:"),
      table(
        ["Half-year convention", "14.29%"],
        ["Mid-quarter, first quarter", "25.00%"],
        ["Mid-quarter, second quarter", "17.85%"],
        ["Mid-quarter, third quarter", "10.71%"],
        ["Mid-quarter, fourth quarter", "3.57%"],
      ),
      p("What is the correct 2026 MACRS depreciation for these assets?"),
    ],
    choices: choices("$24,290", "$33,568", "$36,424", "$37,154"),
    answer: "B",
    explanation:
      "The mid-quarter convention applies when more than 40% of the depreciable basis of property placed in service during the year (other than real property) is placed in service in the last quarter. The November asset is $120,000 / $260,000 = 46%, so all three assets use mid-quarter rates: $100,000 × 25.00% + $40,000 × 10.71% + $120,000 × 3.57% = $25,000 + $4,284 + $4,284 = $33,568. The $36,424 option treats the July asset as second-quarter property.",
  },
  {
    id: "reg-bonus-depreciation-eligibility-review",
    blueprint: "III-B",
    skill: "Analysis",
    reference: review,
    stem: [
      p("A staff accountant prepared the 2026 depreciation schedule for Cove Co., a calendar-year distributor. Cove contracted for, acquired and placed in service each asset below in 2026 and did not elect out of bonus depreciation. The staff accountant claimed 100% bonus depreciation on each asset."),
      p("Which asset should the reviewer flag as not eligible for bonus depreciation?"),
    ],
    choices: choices(
      "A used delivery truck bought from an unrelated dealer, which Cove had never used before.",
      "Qualified improvement property installed in the interior of Cove's leased office space.",
      "Off-the-shelf computer software bought for Cove's accounting department.",
      "A newly built office building that houses Cove's administrative staff.",
    ),
    answer: "D",
    explanation:
      "Bonus depreciation under IRC §168(k) is available for MACRS property with a recovery period of 20 years or less, qualified improvement property and off-the-shelf software, and OBBBA made it 100% for property acquired after January 19, 2025. Used property qualifies if the taxpayer did not use it before and did not buy it from a related party. Buildings (39-year nonresidential real property) are not eligible, and office space is excluded from the separate election for qualified production property.",
  },
  {
    id: "reg-listed-property-low-business-use",
    blueprint: "III-B",
    skill: "Analysis",
    reference: review,
    stem: [
      p("While reviewing a 2026 depreciation schedule for a sole proprietor, you find a passenger automobile bought new in 2026. The mileage log shows 45% business use and 55% personal use. The preparer claimed bonus depreciation on 45% of the car's cost, subject to the first-year limit for passenger automobiles."),
      p("What correction should the reviewer require?"),
    ],
    choices: choices(
      "Depreciate the business portion under the alternative depreciation system using straight-line, with no bonus or §179.",
      "No correction, because bonus depreciation is allowed on the business-use portion of any automobile.",
      "Replace the bonus depreciation with a §179 deduction on the business portion of the car's cost.",
      "Remove all depreciation, because a car used 50% or less for business cannot be depreciated at all.",
    ),
    answer: "A",
    explanation:
      "A passenger automobile is listed property. If qualified business use is 50% or less, the taxpayer must depreciate the business-use portion under the alternative depreciation system using the straight-line method (IRC §280F(b)(1)), and neither bonus depreciation nor the §179 deduction is available. Depreciation on the business portion is still allowed.",
  },
  {
    id: "reg-section-179-income-limit-review",
    blueprint: "III-B",
    skill: "Analysis",
    reference: review,
    stem: [
      p("In 2026, Dell Co., a calendar-year C corporation, replaced the roof of its office building for $300,000 and elected to expense the full cost under §179. It placed no other property in service. Dell's taxable income from the active conduct of its business, computed before the §179 deduction, was $180,000. The 2026 §179 dollar limit is $2,560,000 and the phase-out threshold is $4,090,000."),
      p("The draft return shows a $300,000 §179 deduction. How should the reviewer correct it?"),
    ],
    choices: choices(
      "No change is needed, because the roof cost is well below the dollar limit.",
      "Limit the deduction to $180,000; the $120,000 excess is permanently lost.",
      "Remove the deduction, because a roof is part of a building and is not §179 property.",
      "Limit the deduction to $180,000 and carry the $120,000 excess forward to 2027.",
    ),
    answer: "D",
    explanation:
      "Roofs on nonresidential buildings are qualified real property eligible for §179 (IRC §179(f)). However, the deduction cannot exceed taxable income from the active conduct of a trade or business (§179(b)(3)(A)), so 2026 is limited to $180,000. The $120,000 disallowed by the income limit carries forward indefinitely (§179(b)(3)(B)).",
  },
];
