import type { McqQuestion } from "~/exam/types";
import { choices, p, table } from "../build";

/**
 * TCP Area IV: Property Transactions (disposition of assets) (10-20% of the
 * section). Written for this project. Tax law: the Internal Revenue Code as
 * amended by H.R. 1 (P.L. 119-21), testable in TCP since July 1, 2026.
 */
const nontaxable = "/tcp/property-transactions/nontaxable-disposition-of-assets";
const gains = "/tcp/property-transactions/gains-and-losses-on-asset-disposition";
const review = "/tcp/property-transactions/reviewing-asset-disposition-schedules";
const related = "/tcp/property-transactions/related-party-transactions";

export const tcpArea4: McqQuestion[] = [
  // A. Nontaxable disposition of assets
  {
    id: "tcp-like-kind-exchange-liabilities",
    blueprint: "IV-A",
    skill: "Application",
    reference: nontaxable,
    stem: [
      p("Calder exchanges an apartment building he held for investment for an office building that he will also hold for investment. Details of the exchange:"),
      table(
        ["Apartment building given up", "Adjusted basis $260,000; FMV $520,000; $180,000 mortgage assumed by the other party"],
        ["Office building received", "FMV $430,000; $110,000 mortgage assumed by Calder"],
        ["Cash received by Calder", "$20,000"],
      ),
      p("What gain does Calder recognize on the exchange?"),
    ],
    choices: choices("$20,000", "$50,000", "$70,000", "$90,000"),
    answer: "D",
    explanation:
      "Calder realizes $260,000 of gain ($430,000 + $20,000 + $180,000 - $110,000 - $260,000) and recognizes it to the extent of boot (IRC §1031(b)). Liabilities assumed by each side are netted, so the net relief of $180,000 - $110,000 = $70,000 is boot, but cash received cannot be offset by liabilities he assumed. Boot is $70,000 + $20,000 = $90,000. $50,000 wrongly nets the cash against the liability relief. His basis in the office building is $430,000 - $170,000 of deferred gain = $260,000.",
  },
  {
    id: "tcp-condemnation-replacement-basis",
    blueprint: "IV-A",
    skill: "Application",
    reference: nontaxable,
    stem: [
      p("In 2026, the state condemned a warehouse that Winifred used in her business and paid her an award of $500,000. Her adjusted basis in the warehouse was $210,000. Within the replacement period she bought a replacement warehouse for $440,000 and elected to defer gain under IRC §1033."),
      p("What is Winifred's basis in the replacement warehouse?"),
    ],
    choices: choices("$150,000", "$210,000", "$270,000", "$440,000"),
    answer: "B",
    explanation:
      "Winifred realizes $290,000 of gain and recognizes it only to the extent the award exceeds the cost of the replacement: $500,000 - $440,000 = $60,000. The other $230,000 is deferred, so her basis in the replacement is $440,000 - $230,000 = $210,000 (IRC §1033(b)). $150,000 subtracts the entire realized gain, and $270,000 adds the recognized gain to her old basis.",
  },
  {
    id: "tcp-like-kind-exchange-qualification-review",
    blueprint: "IV-A",
    skill: "Analysis",
    reference: nontaxable,
    stem: [
      p("A reviewer is examining the supporting documents for four exchanges a client completed in 2026. Which one qualifies for nonrecognition under IRC §1031?"),
    ],
    choices: choices(
      "A rental house relinquished on February 1 through a qualified intermediary, with a rental condominium identified in writing on March 10 and acquired on June 30.",
      "A delivery van used in a business, exchanged directly with a dealer for a newer delivery van to be used in the same business.",
      "A rental duplex sold on April 1, with the seller receiving the cash proceeds herself and using them to buy a rental warehouse on May 15.",
      "A U.S. office building held for investment, exchanged directly for an office building in Mexico that will also be held for investment.",
    ),
    answer: "A",
    explanation:
      "Since 2018, §1031 applies only to real property held for business or investment. A deferred exchange qualifies if the replacement is identified within 45 days and received within 180 days, and a qualified intermediary keeps the taxpayer from receiving the proceeds; the rental house meets each test (37 and 149 days). Vans are personal property, actual receipt of the cash disqualifies the duplex, and U.S. and foreign real property are not like-kind (§1031(h)).",
  },
  {
    id: "tcp-involuntary-conversion-replacement-review",
    blueprint: "IV-A",
    skill: "Analysis",
    reference: nontaxable,
    stem: [
      p("Each of the following calendar-year taxpayers realized a gain on business property in the year it was destroyed, and none of the property was in a federally declared disaster area. Based on the supporting documents, which conversion qualifies for deferral of the gain under IRC §1033?"),
    ],
    choices: choices(
      "A warehouse destroyed by fire in January 2023 and replaced with a similar warehouse in March 2026.",
      "A rental building destroyed by a storm in 2025, with the insurance proceeds used in 2026 to buy vacant land held for investment.",
      "Business equipment destroyed by a flood in 2025, with the insurance proceeds used to buy 30% of the stock of a corporation that owns similar equipment.",
      "A factory destroyed by fire in March 2024 and replaced with a similar factory in August 2026.",
    ),
    answer: "D",
    explanation:
      "For a casualty, replacement property must be similar or related in service or use and must be bought within two years after the end of the first tax year in which gain is realized (IRC §1033(a)(2)(B)); for the factory, that is December 31, 2026. The warehouse deadline was December 31, 2025. The broader like-kind standard applies only to condemned real property (§1033(g)), so vacant land does not replace a rental building after a storm, and buying stock qualifies only if it gives control (80%) of a corporation that owns similar property.",
  },

  // B. Amount and character of gains and losses
  {
    id: "tcp-unrecaptured-1250-gain",
    blueprint: "IV-B",
    skill: "Application",
    reference: gains,
    stem: [
      p("In 2026, Lysander, an individual, sells for $1,050,000 a commercial building he used in his business. He bought it in 2012 for $900,000 and has deducted $310,000 of straight-line depreciation. Ignore the land."),
      p("How much of Lysander's gain is unrecaptured §1250 gain?"),
    ],
    choices: choices("$0", "$150,000", "$310,000", "$460,000"),
    answer: "C",
    explanation:
      "The gain is $1,050,000 - ($900,000 - $310,000) = $460,000. Because the building was depreciated using the straight-line method, there is no §1250 recapture as ordinary income, but the gain attributable to depreciation, $310,000, is unrecaptured §1250 gain taxed at a maximum rate of 25% (IRC §1(h)(6)). The remaining $150,000 is §1231 gain.",
  },
  {
    id: "tcp-section-1231-lookback-review",
    blueprint: "IV-B",
    skill: "Analysis",
    reference: review,
    stem: [
      p("Gwendolyn's draft 2026 return reports a net §1231 gain of $50,000, after all depreciation recapture, entirely as long-term capital gain. Her prior returns show a net §1231 loss of $45,000 in 2022 and a net §1231 gain of $10,000 in 2024, which was reported as ordinary income. She had no other §1231 gains or losses from 2021 through 2025."),
      p("How much of the 2026 net §1231 gain should be reported as long-term capital gain?"),
    ],
    choices: choices("$5,000", "$15,000", "$40,000", "$50,000"),
    answer: "B",
    explanation:
      "A net §1231 gain is ordinary income to the extent of net §1231 losses deducted in the previous five years that have not yet been recaptured (IRC §1231(c)). Of the $45,000 loss from 2022, $10,000 was recaptured in 2024, leaving $35,000. So $35,000 of the 2026 gain is ordinary and $15,000 is long-term capital gain. $5,000 forgets the 2024 recapture, and $40,000 recaptures only the 2024 amount.",
  },
  {
    id: "tcp-section-1244-stock-loss",
    blueprint: "IV-B",
    skill: "Application",
    reference: gains,
    stem: [
      p("Tobias and Mirela file a joint return for 2026. In 2021, Tobias bought newly issued stock of Corbel Tech Inc. directly from the corporation for $130,000, and the stock qualifies as §1244 stock. In 2026, he sold it to an unrelated buyer for $10,000."),
      p("How is the loss treated on their 2026 return?"),
    ],
    choices: choices(
      "A $120,000 capital loss.",
      "A $20,000 ordinary loss and a $100,000 capital loss.",
      "A $50,000 ordinary loss and a $70,000 capital loss.",
      "A $100,000 ordinary loss and a $20,000 capital loss.",
    ),
    answer: "D",
    explanation:
      "An individual who bought §1244 stock at original issue may treat up to $100,000 of loss on a joint return ($50,000 otherwise) as ordinary loss each year (IRC §1244(a), (b)). The other $20,000 of the $120,000 loss is a capital loss, which offsets capital gains and then up to $3,000 of ordinary income. $50,000 is the limit for a single filer.",
  },
  {
    id: "tcp-installment-sale-depreciation-recapture",
    blueprint: "IV-B",
    skill: "Application",
    reference: gains,
    stem: [
      p("In 2026, Perrin sells business equipment to an unrelated buyer for $400,000: $100,000 at closing and the rest, with adequate interest, in three equal annual payments beginning in 2027. He bought the equipment for $300,000 and has deducted $180,000 of depreciation."),
      p("How much gain must Perrin recognize in 2026?"),
    ],
    choices: choices("$70,000", "$180,000", "$205,000", "$280,000"),
    answer: "C",
    explanation:
      "Depreciation recapture is recognized in full in the year of sale, whatever the payments (IRC §453(i)): $180,000 of ordinary income under §1245. The recapture is added to basis in computing the gross profit percentage: ($400,000 - $120,000 - $180,000) / $400,000 = 25%. The 2026 payment of $100,000 adds $25,000, for a total of $205,000. $70,000 applies a 70% gross profit percentage and ignores §453(i).",
  },
  {
    id: "tcp-asset-disposition-schedule-review",
    blueprint: "IV-B",
    skill: "Analysis",
    reference: review,
    stem: [
      p("Isadora's draft schedule of 2026 asset dispositions reports $12,000 of ordinary income. The supporting documents show:"),
      table(
        ["Business equipment", "Cost $50,000; accumulated depreciation $30,000; sold for $32,000"],
        ["Office building", "Cost $400,000; straight-line depreciation $100,000; sold for $400,000 to a corporation in which Isadora owns 90% of the stock"],
        ["Delivery truck", "Adjusted basis $5,000 after $40,000 of depreciation; traded in for a $15,000 allowance toward a new truck"],
      ),
      p("What is the correct amount of ordinary income from these dispositions?"),
    ],
    choices: choices("$12,000", "$22,000", "$112,000", "$122,000"),
    answer: "D",
    explanation:
      "The equipment's $12,000 gain is §1245 recapture. Gain on selling depreciable property to a corporation more than 50% owned by the seller is ordinary income (IRC §1239), so all $100,000 of the building gain is ordinary rather than unrecaptured §1250 gain. A trade-in of a truck is not a like-kind exchange because §1031 now covers only real property, so the $10,000 gain is recognized as §1245 recapture. Total: $122,000. $22,000 misses §1239, and $112,000 defers the truck gain.",
  },
  {
    id: "tcp-closing-statement-diagnostic",
    blueprint: "IV-B",
    skill: "Analysis",
    reference: review,
    stem: [
      p("In 2026, Thurston sold land he had held for investment for 12 years. The settlement statement shows a gross sales price of $480,000, a broker's commission of $28,800, and payoff of his $150,000 mortgage, leaving net cash to Thurston of $301,200. His basis in the land is $260,000."),
      p("The draft return reports a $41,200 gain, and an automated diagnostic flags that the $480,000 of gross proceeds on Form 1099-S does not agree with the return. What is the correct gain?"),
    ],
    choices: choices("$41,200", "$162,400", "$191,200", "$220,000"),
    answer: "C",
    explanation:
      "The amount realized is the gross sales price less selling expenses, $480,000 - $28,800 = $451,200; paying off the mortgage from the proceeds does not reduce it (IRC §1001(b)). The gain is $451,200 - $260,000 = $191,200, a long-term capital gain. The draft used the net cash received, $162,400 deducts the commission twice, and $220,000 ignores the commission.",
  },

  // C. Related party transactions, including imputed interest
  {
    id: "tcp-related-party-identification",
    blueprint: "IV-C",
    skill: "Remembering and Understanding",
    reference: related,
    stem: [
      p("Under IRC §267, which of the following is related to Margit, so that a loss on her sale of property to that party would be disallowed?"),
    ],
    choices: choices(
      "A corporation in which her brother owns 60% of the stock.",
      "Her brother-in-law.",
      "Her aunt.",
      "A partnership in which she owns a 40% capital and profits interest.",
    ),
    answer: "A",
    explanation:
      "An individual and a corporation are related if the individual owns, directly or indirectly, more than 50% of its stock (IRC §267(b)(2)), and an individual is treated as owning stock owned by her siblings, spouse, ancestors, and lineal descendants (§267(c)(2), (4)). Margit therefore owns 60% of the corporation. In-laws, aunts, and uncles are not family members under §267, and a partner is related to a partnership only if she owns more than 50% (§707(b)(1)).",
  },
  {
    id: "tcp-constructive-ownership-percentage",
    blueprint: "IV-C",
    skill: "Application",
    reference: related,
    stem: [
      p("Felix owns 20% of the stock of Quintrell Corp. He also owns a 60% interest in a partnership that owns 30% of Quintrell. His wife owns 15% of Quintrell, and his wife's brother owns 10%."),
      p("Under the constructive ownership rules of IRC §267, what percentage of Quintrell's stock does Felix own directly and indirectly?"),
    ],
    choices: choices("35%", "53%", "63%", "65%"),
    answer: "B",
    explanation:
      "Felix owns 20% directly, 60% × 30% = 18% through the partnership (IRC §267(c)(1)), and his wife's 15% through family attribution (§267(c)(2)), for 53%. His wife's brother is not a member of Felix's family, and stock attributed to his wife from her brother cannot be attributed again to Felix (§267(c)(5)). Because Felix owns more than 50%, a sale of property at a loss between him and Quintrell would be disallowed.",
  },
  {
    id: "tcp-related-party-loss-later-sale",
    blueprint: "IV-C",
    skill: "Application",
    reference: related,
    stem: [
      p("In 2025, Celeste sold stock with a basis of $90,000 to her sister, Rosamund, for its fair market value of $60,000. In 2026, Rosamund sold the stock to an unrelated buyer for $95,000."),
      p("What gain does Rosamund recognize on the 2026 sale?"),
    ],
    choices: choices("$5,000", "$30,000", "$35,000", "$65,000"),
    answer: "A",
    explanation:
      "Celeste's $30,000 loss is disallowed because a sister is a related party (IRC §267(a)(1), (b)(1)). Rosamund's basis is her $60,000 cost, so she realizes $35,000 of gain, but she recognizes gain only to the extent it exceeds Celeste's disallowed loss (§267(d)): $35,000 - $30,000 = $5,000. The disallowed loss can reduce gain but cannot create a loss for Rosamund.",
  },
  {
    id: "tcp-imputed-interest-gift-loan",
    blueprint: "IV-C",
    skill: "Application",
    reference: related,
    stem: [
      p("On January 1, 2026, Hector lent his son, Dario, $90,000 interest-free on a demand note so that Dario could buy a home; the loan is not secured by the home. The loan was outstanding all year, Hector has made no other loans to Dario, and tax avoidance is not a principal purpose of the loan."),
      p("Dario's 2026 net investment income is $2,400, and the blended annual applicable federal rate for 2026 is 4%. How much interest income must Hector report for 2026 because of the loan?"),
    ],
    choices: choices("$0", "$1,400", "$2,400", "$3,600"),
    answer: "C",
    explanation:
      "Forgone interest on the gift loan is $90,000 × 4% = $3,600. For gift loans between individuals of $100,000 or less, the interest imputed to the lender is limited to the borrower's net investment income, and is zero if that income is $1,000 or less (IRC §7872(d)(1)). Dario's net investment income is $2,400, so Hector reports $2,400 of interest income. The $1,000 is a threshold, not an amount subtracted.",
  },
  {
    id: "tcp-related-installment-sale-resale",
    blueprint: "IV-C",
    skill: "Application",
    reference: related,
    stem: [
      p("In March 2025, Lionel sold investment land with a basis of $40,000 to his daughter, Saoirse, for $200,000: $40,000 at closing and a $160,000 note, with adequate interest, due in full in 2030. Lionel reported the sale on the installment method. In November 2026, Saoirse sold the land to an unrelated buyer for $210,000."),
      p("How much gain must Lionel recognize in 2026?"),
    ],
    choices: choices("$0", "$128,000", "$136,000", "$160,000"),
    answer: "B",
    explanation:
      "When a related buyer resells installment-sale property within two years of the first sale, the original seller is treated as receiving the amount realized on the resale, up to the total contract price, less the payments already received (IRC §453(e)): $200,000 - $40,000 = $160,000. Lionel's gross profit percentage is $160,000 / $200,000 = 80%, so he recognizes $128,000 in 2026. $136,000 uses the $210,000 resale price without the contract price limit.",
  },
];
