import type { TbsQuestion } from "~/exam/simulation/types";
import {
  ANY_TIMES,
  SCROLL,
  cell,
  exhibit,
  fields,
  grid,
  head,
  num,
  ol,
  p,
  pick,
  picker,
  review,
  rfields,
  rp,
  segment,
  table,
  ul,
} from "../build";

const REVISE =
  "To revise the document, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].";

/* ---- TBS-REG-00021: wash sales ------------------------------------------- */

const HOLDING = [
  "Begins the day after the shares were bought",
  "Includes the holding period of the shares sold",
  "Begins on the date of the loss sale",
];
const holding = picker(HOLDING);

/* ---- TBS-REG-00024: capital gains and losses ----------------------------- */

const CHARACTER = [
  "Short-term capital gain or loss",
  "Long-term capital gain or loss, 28% group",
  "Long-term capital gain or loss, 0%/15%/20% group",
  "Ordinary income",
  "Nondeductible loss",
  "Not a taxable event",
];
const character = picker(CHARACTER);

/* ---- TBS-REG-00025: Schedule K-1 ----------------------------------------- */

const WHERE = [
  "Schedule B",
  "Schedule D",
  "Form 4797",
  "Schedule A",
  "Schedule E, Part II",
  "Schedule SE",
  "Form 1040, line 2a, as tax-exempt interest",
  "Not reported as income or deduction; reduces stock basis",
];
const where = picker(WHERE);

/* ---- TBS-REG-00028: QBI deduction ---------------------------------------- */

const BUSINESS = [
  "Qualified trade or business, not an SSTB",
  "Specified service trade or business (SSTB)",
  "Not a qualified trade or business",
];
const business = picker(BUSINESS);

/* ---- TBS-REG-00029: loss limitations ------------------------------------- */

const BASKET = ["Active (nonpassive)", "Passive", "Portfolio"];
const basket = picker(BASKET);

/* ---- TBS-REG-00030: filing status and dependents ------------------------- */

const STATUS = [
  "Single",
  "Married filing jointly",
  "Married filing separately",
  "Head of household",
  "Qualifying surviving spouse",
];
const status = picker(STATUS);

const DEPENDENT = ["Qualifying child", "Qualifying relative", "Not a dependent"];
const dependent = picker(DEPENDENT);

export const simulations: TbsQuestion[] = [
  {
    kind: "tbs",
    id: "TBS-REG-00021",
    title: "Wash sales: recognized loss, basis and holding period of replacement stock",
    blueprint: "III-A",
    skill: "Application",
    reference: "/reg/property-transactions/determination-of-basis",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "activity",
        "Brokerage Account Activity",
        p("**Northgate Securities**\n**Account activity: Marisol Vance, individual taxable account**\n**January 1 through December 31, 2026**", "center"),
        table(
          ["Date", "Activity", "Security", "Shares", "Price per share ($)", "Amount ($)"],
          [
            ["01/22/2026", "Buy", "Dunmore Foods Inc.", "150", "60.00", "(9,000)"],
            ["07/09/2026", "Sell", "Eastlake Software Corp.", "100", "82.00", "8,200"],
            ["07/21/2026", "Buy", "Eastlake Software Corp.", "100", "80.00", "(8,000)"],
            ["08/05/2026", "Sell", "Dunmore Foods Inc.", "150", "44.00", "6,600"],
            ["09/14/2026", "Sell", "Arbor Grain Co.", "400", "35.00", "14,000"],
            ["09/21/2026", "Buy", "Granary Hill Mills Inc.", "200", "41.00", "(8,200)"],
            ["10/02/2026", "Buy", "Arbor Grain Co.", "300", "37.00", "(11,100)"],
            ["11/03/2026", "Buy", "Cinder Rail Inc.", "250", "53.00", "(13,250)"],
            ["11/20/2026", "Sell", "Cinder Rail Inc.", "250", "50.00", "12,500"],
            ["12/15/2026", "Dividend", "Juniper Water Works Inc.", "", "", "410"],
          ],
          { align: ["left", "left", "left", "right", "right", "right"] },
        ),
        p("Northgate charges no commissions. Amounts in parentheses are payments for purchases."),
      ),
      exhibit(
        "lots",
        "Lots Held at January 1, 2026",
        p("**Northgate Securities**\n**Open lots: Marisol Vance, individual taxable account**\n**As of January 1, 2026**", "center"),
        table(
          ["Security", "Shares", "Date acquired", "Cost ($)"],
          [
            ["Arbor Grain Co.", "400", "03/03/2023", "24,000"],
            ["Cinder Rail Inc.", "250", "06/10/2025", "20,000"],
            ["Eastlake Software Corp.", "100", "02/14/2024", "5,000"],
            ["Juniper Water Works Inc.", "200", "08/19/2019", "8,000"],
          ],
          { align: ["left", "right", "left", "right"] },
        ),
      ),
      exhibit(
        "email",
        "Email from Marisol Vance",
        fields(
          ["From:", "Marisol Vance"],
          ["To:", "Tax senior"],
          ["Sent:", "January 21, 2027"],
          ["Subject:", "RE: Questions on my 2026 trades"],
        ),
        p("Thanks for the list of questions. Here are my answers."),
        ol(
          "**Cinder Rail.** When I sold 250 shares on November 20, I told Northgate in writing to sell the shares I bought in June 2025, and the trade confirmation shows that lot.",
          "**Dunmore Foods.** I sold because the price kept falling, but I still like the company, so on August 19 I had my traditional IRA at Pinecrest Trust Company buy 150 Dunmore shares for $6,750. Neither account has bought or sold any other Dunmore shares.",
          "**Granary Hill Mills.** Granary Hill is Arbor's biggest competitor. I bought it in September because I thought it would recover faster than Arbor.",
          "**Other accounts.** Apart from the IRA purchase, I did not buy or sell any of these stocks anywhere but Northgate.",
          "**Plans.** I am thinking of selling all of my Arbor, Cinder and Eastlake shares on February 10, 2027. Will those sales be long-term?",
        ),
      ),
    ],
    body: [
      p(
        "Marisol Vance, a single individual, invests through a taxable brokerage account at Northgate Securities and a traditional IRA at Pinecrest Trust Company. You are preparing her 2026 Form 1040. The exhibits show her 2026 brokerage activity, the lots she held at the start of the year, and an email in which she answers your questions about the trades.",
      ),
      p("**Part 1.** For each sale in column A, enter in column B the gain or loss that Marisol recognizes on her 2026 return."),
      ul(
        "Enter a recognized loss as a negative number, using a leading minus sign.",
        "If no gain or loss is recognized, enter 0.",
        "Enter whole numbers.",
      ),
      grid("sales", [430, 270], [
        [head("Sale"), head("Gain or (loss) recognized for 2026 ($)")],
        [
          cell("Arbor Grain Co., 400 shares sold on September 14, 2026"),
          num(
            -2500,
            "The loss is $24,000 - $14,000 = $10,000, or $25 a share. Buying 300 identical shares on October 2, 18 days after the sale, makes the loss on 300 shares a wash sale: 300 × $25 = $7,500 is disallowed. The loss on the other 100 shares, $2,500, is recognized as a long-term capital loss. Granary Hill Mills is a different company, so its stock is not substantially identical to Arbor's and its purchase changes nothing.",
          ),
        ],
        [
          cell("Cinder Rail Inc., 250 shares sold on November 20, 2026"),
          num(
            0,
            "Marisol identified the June 2025 lot as the shares sold, so the loss is $20,000 - $12,500 = $7,500. She bought 250 identical shares on November 3, 17 days before the sale. The wash sale window runs 30 days before as well as 30 days after a sale, so the whole loss is disallowed and none is recognized.",
          ),
        ],
        [
          cell("Dunmore Foods Inc., 150 shares sold on August 5, 2026"),
          num(
            0,
            "The $2,400 loss ($9,000 - $6,600) is disallowed, because Marisol's IRA bought 150 identical shares 14 days after the sale, and a purchase by the taxpayer's own IRA triggers the wash sale rule. Under Rev. Rul. 2008-5, the disallowed loss is not added to the basis of the IRA's shares or to her basis in the IRA, so she never deducts it.",
          ),
        ],
        [
          cell("Eastlake Software Corp., 100 shares sold on July 9, 2026"),
          num(
            3200,
            "The wash sale rule applies only to losses. The sale produced a gain of $8,200 - $5,000 = $3,200, a long-term gain because she had held the shares since February 2024, and it is recognized in full even though she bought identical shares 12 days later.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Marisol still owns the shares in column A on December 31, 2026. For each block, enter in column B her basis in the shares, and select in column C how their holding period is measured. " +
          ANY_TIMES,
      ),
      grid("replacement", [290, 150, 270], [
        [head("Shares held on December 31, 2026"), head("Basis ($)"), head("Holding period")],
        [
          cell("Arbor Grain Co., 300 shares bought on October 2, 2026"),
          num(
            18600,
            "Under §1091(d), the disallowed loss is added to the cost of the replacement shares: $11,100 + $7,500 = $18,600. Only the disallowed part is added; the $2,500 recognized on the 100 shares not replaced is not.",
          ),
          holding(
            "Includes the holding period of the shares sold",
            "The holding period of the shares sold in a wash sale tacks on to the replacement shares (§1223). Marisol held the old Arbor shares from March 2023, so a sale on February 10, 2027, would be long-term although she bought these shares in October 2026.",
          ),
        ],
        [
          cell("Cinder Rail Inc., 250 shares bought on November 3, 2026"),
          num(
            20750,
            "The shares bought on November 3 are the replacement shares for the November 20 sale, so they take the $7,500 disallowed loss: $13,250 + $7,500 = $20,750. Replacement shares bought before the loss sale are adjusted just like shares bought after it.",
          ),
          holding(
            "Includes the holding period of the shares sold",
            "The period for which Marisol held the 2025 lot, from June 2025 to November 2026, tacks on to the replacement shares, so a sale on February 10, 2027, would be long-term. Counting only from November 3, 2026, would wrongly make it short-term.",
          ),
        ],
        [
          cell("Eastlake Software Corp., 100 shares bought on July 21, 2026"),
          num(
            8000,
            "No loss was disallowed, because the July 9 sale was at a gain, so the new shares' basis is their $8,000 cost.",
          ),
          holding(
            "Begins the day after the shares were bought",
            "Tacking applies only to replacement shares in a wash sale, and there was no loss to disallow. The holding period begins on July 22, 2026, so a sale on February 10, 2027, would be short-term.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-REG-00022",
    title: "Section 197 amortization and depreciation of real property",
    blueprint: "III-B",
    skill: "Application",
    reference: "/reg/property-transactions/cost-recovery-depreciation-and-amortization",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "agreement",
        "Asset Purchase Agreement (Excerpt)",
        p("**Asset Purchase Agreement**\n**Tallgrass Outfitters, Inc. and Hollis Creek Supply**", "center"),
        ol(
          "**Parties.** Tallgrass Outfitters, Inc. (Buyer) buys substantially all of the operating assets of Hollis Creek Supply, a sole proprietorship owned by Dale Hollis (Seller).",
          "**Closing.** The closing takes place on April 14, 2026. Buyer takes possession of, and begins using, all of the assets on that date.",
          "**Price.** Buyer pays $3,000,000 in cash at closing and assumes no liabilities of Seller.",
          "**Covenant not to compete.** For four years after the closing, Seller will not own or operate an outdoor-goods retail business within 50 miles of the store.",
          "**Allocation.** Buyer and Seller will allocate the price under §1060, using the fair market values in the appraisal attached as Schedule A, and will each report the allocation on Form 8594.",
        ),
      ),
      exhibit(
        "appraisal",
        "Appraisal Summary",
        p("**Schedule A: Appraisal of Hollis Creek Supply assets**\n**Fair market values at April 14, 2026**", "center"),
        table(
          ["Asset", "Fair market value ($)", "Seller's adjusted basis ($)"],
          [
            ["Accounts receivable", "180,000", "180,000"],
            ["Inventory", "420,000", "365,000"],
            ["Land", "300,000", "90,000"],
            ["Warehouse and showroom building", "1,170,000", "410,000"],
            ["Customer list", "270,000", "0"],
            ["Covenant not to compete (4 years)", "120,000", "0"],
            ["Hollis Creek trade name", "90,000", "0"],
            ["**Total**", "**2,550,000**", "**1,045,000**"],
          ],
          { align: ["left", "right", "right"] },
        ),
        p("The appraiser did not value goodwill or going-concern value."),
      ),
      exhibit(
        "memo",
        "Controller's Memo on Real Property",
        fields(
          ["To:", "Tax department"],
          ["From:", "Controller, Tallgrass Outfitters, Inc."],
          ["Date:", "January 18, 2027"],
          ["Subject:", "Other 2026 real property activity"],
        ),
        ol(
          "**Fenwick Street building.** On July 9, 2026, we bought a three-story building on Fenwick Street for $1,650,000 and began renting it that day. An appraisal allocates $275,000 of the price to the land. The building has ten apartments above a ground-floor café. From July through December 2026, the apartments brought in $68,000 of rent and the café $12,000.",
          "**Ridge Road store.** Our former store on Ridge Road was placed in service in May 2017. The building cost $702,000, and the land under it $150,000. We moved into the Hollis Creek building and sold the Ridge Road property on September 22, 2026, for $1,040,000.",
          "**Book treatment.** For our financial statements, goodwill is not amortized; it is tested for impairment each year.",
        ),
      ),
    ],
    body: [
      p(
        "Tallgrass Outfitters, Inc., a calendar-year C corporation, sells outdoor gear and owns rental real estate. In 2026 it bought the operating assets of Hollis Creek Supply, a competing retailer, bought a rental building, and sold its old store. You are preparing the depreciation and amortization for Tallgrass's 2026 Form 1120.",
      ),
      p("For each item in column A, enter the amount in column B, using the facts in the exhibits."),
      ul(
        "Allocate the price paid for the Hollis Creek assets under the residual method of §1060.",
        "Compute depreciation and amortization directly, without the IRS percentage tables, and round each amount to the nearest dollar.",
        "None of these assets is eligible for bonus depreciation or section 179 expensing.",
      ),
      grid("recovery", [450, 250], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Tax basis of the goodwill acquired from Hollis Creek"),
          num(
            450000,
            "Under the residual method, each class of identifiable assets takes its fair market value, and what is left of the price goes to Class VII, goodwill and going-concern value: $3,000,000 - $2,550,000 = $450,000. The seller's bases do not affect the buyer's allocation.",
          ),
        ],
        [
          cell("2026 amortization of the customer list"),
          num(
            13500,
            "A customer list acquired with a business is a §197 intangible, amortized straight-line over 15 years (180 months) beginning with the month of acquisition. April through December is 9 months: $270,000 ÷ 180 × 9 = $13,500.",
          ),
        ],
        [
          cell("2026 amortization of the covenant not to compete"),
          num(
            6000,
            "A covenant not to compete entered into in connection with buying a business is a §197 intangible, amortized over 15 years even though its term is 4 years: $120,000 ÷ 180 × 9 = $6,000. Amortizing it over its 4-year term would give $22,500.",
          ),
        ],
        [
          cell("2026 amortization of the Hollis Creek trade name"),
          num(4500, "A trade name is a §197 intangible: $90,000 ÷ 180 × 9 = $4,500."),
        ],
        [
          cell("2026 amortization of the goodwill"),
          num(
            22500,
            "For tax, goodwill acquired with a business is a §197 intangible amortized over 15 years, whatever its book treatment: $450,000 ÷ 180 × 9 = $22,500.",
          ),
        ],
        [
          cell("2026 depreciation of the warehouse and showroom building acquired from Hollis Creek"),
          num(
            21250,
            "A store and warehouse is 39-year nonresidential real property, depreciated straight-line under the mid-month convention. Placed in service in April, it gets half of April plus May through December, 8.5 months: $1,170,000 ÷ 39 = $30,000 × 8.5/12 = $21,250. The land is not depreciable.",
          ),
        ],
        [
          cell("2026 depreciation of the Fenwick Street building"),
          num(
            22917,
            "Rent from dwelling units is $68,000 ÷ $80,000 = 85% of the building's gross rental income, at least 80%, so the whole building, café included, is 27.5-year residential rental property. Its basis is $1,650,000 - $275,000 = $1,375,000, and $1,375,000 ÷ 27.5 = $50,000 a year. Placed in service in July, it gets 5.5 months: $50,000 × 5.5/12 = $22,917.",
          ),
        ],
        [
          cell("2026 depreciation of the Ridge Road store building sold in 2026"),
          num(
            12750,
            "The mid-month convention also applies in the year of disposition: a building sold in September is treated as sold in the middle of September, so 2026 gets January through August plus half of September, 8.5 months. $702,000 ÷ 39 = $18,000 × 8.5/12 = $12,750. The sale price affects the gain, not the depreciation.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-REG-00023",
    title: "Gross income: inclusions and exclusions",
    blueprint: "IV-A",
    skill: "Application",
    reference: "/reg/taxation-of-individuals/gross-income",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "organizer",
        "Client Organizer Notes",
        p("**Corinne and Tomas Ledesma: 2026 organizer notes**\n**Prepared from the clients' documents and a meeting on February 4, 2027**", "center"),
        table(
          ["Item", "Details"],
          [
            [
              "Interest",
              "City of Marlow general obligation bonds, $2,300. Certificate of deposit at Fairhaven Bank, $1,400. U.S. Treasury notes, $600.",
            ],
            [
              "Gift",
              "In May 2026, Tomas's grandfather gave Tomas $25,000 in cash.",
            ],
            [
              "State tax refund",
              "In June 2026, the Ledesmas received a $2,400 refund of their 2025 state income tax. On their 2025 joint return they itemized deductions of $33,100, including $14,200 of state and local taxes, below the 2025 cap of $40,000. The 2025 standard deduction for a joint return was $31,500.",
            ],
            [
              "Lawsuit settlement",
              "In August 2026, Corinne received $65,000 to settle her lawsuit over a 2025 car accident in which she broke her leg: $37,000 for medical costs and pain and suffering, $8,000 for wages lost while she recovered, and $20,000 of punitive damages. The Ledesmas deducted none of the medical costs on any return.",
            ],
          ],
          { widths: [150, null] },
        ),
      ),
      exhibit(
        "insurer",
        "Letter from Bellweather Mutual Life",
        fields(
          ["Date:", "February 2, 2026"],
          ["To:", "Corinne Ledesma"],
          ["Re:", "Policy 44-81920, insured Alma Ruiz (deceased)"],
        ),
        p(
          "As the beneficiary of the policy on the life of your aunt, Alma Ruiz, who died on December 9, 2025, you are entitled to the death benefit of $180,000. As you elected, we will pay the benefit with interest in 10 equal annual installments of $21,600. The first installment is enclosed. Each later installment will be paid on February 2.",
        ),
      ),
      exhibit(
        "employer",
        "Benefits Statement from Kestrel Home Goods",
        p("**Kestrel Home Goods, Inc.**\n**2026 benefits statement: Corinne Ledesma**", "center"),
        ul(
          "**Group-term life insurance.** Kestrel provided $200,000 of group-term life coverage on your life all year and paid premiums of $640 for it. You paid nothing toward the coverage. You were 46 at the end of 2026; the IRS uniform premium for ages 45 through 49 is $0.15 per $1,000 of coverage per month.",
          "**Employee purchase.** On March 3, you bought a refrigerator that Kestrel sells to customers for $3,600, paying the employee price of $2,160. Kestrel's gross profit percentage on its retail sales for the prior year was 30%.",
          "**Holiday gifts.** In December, every employee received a $200 Kestrel gift card and a holiday ham worth about $75.",
          "**Service award.** At the October awards dinner, you received a watch that cost Kestrel $380 in recognition of 15 years of service. Kestrel has no qualified award plan. Your previous service award was for 10 years of service, in 2021.",
        ),
      ),
      exhibit(
        "scholarship",
        "Scholarship Award Letter",
        fields(
          ["From:", "Office of Financial Aid, Pell River University"],
          ["To:", "Tomas Ledesma"],
          ["Date:", "December 1, 2025"],
          ["Subject:", "2026 Dean's Fellowship"],
        ),
        p(
          "Congratulations. For calendar year 2026 you will receive a Dean's Fellowship of $22,000 while you are enrolled full time in the Master of Business Administration program. The fellowship covers tuition and required fees of $15,000, required books of $1,200, and $5,800 toward room and board. The fellowship requires no teaching, research, or other services.",
        ),
      ),
    ],
    body: [
      p(
        "Corinne and Tomas Ledesma file a joint return for 2026. Corinne is a sales manager at Kestrel Home Goods, Inc., an appliance retailer, and her $88,000 salary is reported on her Form W-2 and already entered on the return. Tomas is a full-time candidate for a graduate degree and has no job. You are deciding how much of each item below belongs in their 2026 gross income. None of the items is included in Corinne's $88,000 salary.",
      ),
      p("For each item in column A, select in column B the amount the Ledesmas include in gross income on their 2026 return."),
      grid("income", [470, 220], [
        [head("Item"), head("Amount included in 2026 gross income")],
        [
          cell("Interest received on the bonds, certificate of deposit and Treasury notes"),
          pick(
            ["$1,400", "$2,000", "$3,700", "$4,300"],
            "$2,000",
            "Interest on state and local bonds is excluded under §103, but interest on a certificate of deposit and on U.S. Treasury obligations is taxable for federal purposes: $1,400 + $600 = $2,000. Treasury interest is exempt only from state income tax.",
          ),
        ],
        [
          cell("Cash gift from Tomas's grandfather"),
          pick(
            ["$0", "$6,000", "$25,000"],
            "$0",
            "Gifts are excluded from the recipient's gross income under §102, whatever their size. The annual gift tax exclusion matters only to the donor, so subtracting it from the gift ($6,000) mixes up the gift tax with the income tax.",
          ),
        ],
        [
          cell("Refund of 2025 state income tax"),
          pick(
            ["$0", "$800", "$1,600", "$2,400"],
            "$1,600",
            "Under the tax benefit rule, a recovery is income only to the extent the earlier deduction reduced tax. Itemizing gave the Ledesmas $33,100 - $31,500 = $1,600 more than the standard deduction, and their taxes were under the SALT cap, so the taxable part of the refund is the lesser of $2,400 or $1,600.",
          ),
        ],
        [
          cell("Lawsuit settlement received by Corinne"),
          pick(
            ["$0", "$20,000", "$28,000", "$65,000"],
            "$20,000",
            "Compensatory damages received on account of a personal physical injury are excluded under §104(a)(2), including the part for lost wages, so $37,000 + $8,000 is excluded. Punitive damages are always taxable: $20,000. The medical costs were never deducted, so no part of the settlement is a taxable recovery.",
          ),
        ],
        [
          cell("First installment of the life insurance death benefit"),
          pick(
            ["$0", "$3,600", "$18,000", "$21,600"],
            "$3,600",
            "Life insurance paid because of the insured's death is excluded, but when it is paid in installments, only the amount payable at death, prorated over the payments, is excluded: $180,000 ÷ 10 = $18,000 a year. The rest of each installment is interest: $21,600 - $18,000 = $3,600.",
          ),
        ],
        [
          cell("Tomas's Dean's Fellowship"),
          pick(
            ["$0", "$5,800", "$7,000", "$22,000"],
            "$5,800",
            "A degree candidate excludes a scholarship used for tuition, required fees, and required books, supplies and equipment (§117). The $5,800 for room and board is taxable. Treating the books as taxable too would give $7,000.",
          ),
        ],
        [
          cell("Group-term life insurance provided by Kestrel"),
          pick(
            ["$0", "$270", "$360", "$640"],
            "$270",
            "Section 79 excludes the cost of the first $50,000 of coverage. The cost of the other $150,000 is taxable, measured by the IRS uniform premium table rather than the premium Kestrel paid: 150 × $0.15 × 12 = $270. Using all $200,000 of coverage would give $360.",
          ),
        ],
        [
          cell("Discount on the refrigerator"),
          pick(
            ["$0", "$360", "$1,080", "$1,440"],
            "$360",
            "A qualified employee discount on merchandise is excluded only up to the employer's gross profit percentage times the price charged to customers: 30% × $3,600 = $1,080. The discount was $3,600 - $2,160 = $1,440, so $1,440 - $1,080 = $360 is taxable wages.",
          ),
        ],
        [
          cell("Holiday gifts and the service award"),
          pick(
            ["$0", "$200", "$580", "$655"],
            "$200",
            "A gift card is a cash equivalent and never a de minimis fringe, so the $200 is taxable. The ham is an excluded de minimis fringe. The $380 watch is an excluded employee achievement award: tangible personal property for length of service, given at a meaningful presentation, under the $400 limit for a nonqualified plan, and her last service award was more than four years earlier.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-REG-00024",
    title: "Capital gains and losses: netting, collectibles and digital assets",
    blueprint: "IV-A",
    skill: "Application",
    reference: "/reg/property-transactions/gains-and-losses",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "brokerage",
        "Form 1099-B Summary",
        p("**Harbor Point Brokerage**\n**2026 Form 1099-B summary: Wendell Ashby**", "center"),
        table(
          ["Security", "Date acquired", "Date sold", "Proceeds ($)", "Cost basis ($)"],
          [
            ["300 sh. Halden Robotics Inc.", "02/10/2026", "09/22/2026", "21,500", "15,000"],
            ["500 sh. Corvan Biotech Inc.", "04/29/2025", "04/29/2026", "9,000", "23,000"],
            ["400 sh. Mercer Bancorp", "05/12/2015", "06/15/2026", "11,000", "16,000"],
          ],
          { align: ["left", "left", "left", "right", "right"] },
        ),
        p("Proceeds are net of commissions, and basis includes commissions paid on purchase."),
      ),
      exhibit(
        "digital",
        "Form 1099-DA and Wallet Records",
        p("**Tessera Exchange**\n**2026 Form 1099-DA summary: Wendell Ashby**", "center"),
        table(
          ["Digital asset", "Date acquired", "Date of disposition", "Gross proceeds ($)", "Cost basis reported ($)"],
          [
            ["2 units of Token A, sold for U.S. dollars", "Not reported", "08/18/2026", "52,000", "Not reported"],
            ["10 units of Token B, exchanged for Token C", "01/07/2026", "06/03/2026", "6,000", "9,000"],
          ],
          { align: ["left", "left", "left", "right", "right"] },
        ),
        p(
          "**Wendell's own records.** He bought the 2 units of Token A on Tessera on March 4, 2024, for $40,000, including fees. The 10 units of Token B were his only Token B. On June 3, 2026, he received Token C worth $6,000 for them, and on June 9 he moved all of his Token C from Tessera to his own hardware wallet. Starting in July, he staked the Token C from his hardware wallet and received additional Token C worth $1,200 when he gained control of it in November 2026.",
        ),
      ),
      exhibit(
        "notes",
        "Client Notes",
        fields(
          ["Client:", "Wendell Ashby"],
          ["Prepared by:", "Tax staff"],
          ["Date:", "February 11, 2027"],
          ["Subject:", "Other 2026 gains and losses"],
        ),
        ul(
          "**Gold coins.** In March 2026, Wendell sold to a dealer a collection of gold coins he bought in 2019 as an investment. He paid $12,000 for them and sold them for $30,000.",
          "**Car.** In October 2026, he sold the car he drove to work and on vacations for $9,000. He bought it in 2021 for $31,000.",
          "**Carryover.** His 2025 Capital Loss Carryover Worksheet shows no short-term capital loss carryover and a long-term capital loss carryover of $4,000 to 2026.",
          "**Other income.** Wendell's salary is $142,000. He also received $650 of interest on a savings account.",
        ),
      ),
    ],
    body: [
      p(
        "Wendell Ashby, who files as single, sold stock, digital assets and a collection of gold coins in 2026. You are preparing his Form 8949 and Schedule D. The exhibits show his Form 1099-B, his Form 1099-DA with his own records of his digital assets, and your notes on his other transactions.",
      ),
      p(
        "**Part 1.** For each item in column A, select in column B how it is treated on Wendell's 2026 return. " +
          ANY_TIMES,
      ),
      grid("character", [400, 320], [
        [head("Item"), head("Treatment")],
        [
          cell("Sale of the Corvan Biotech Inc. stock"),
          character(
            "Short-term capital gain or loss",
            "The holding period begins the day after purchase, April 30, 2025, and includes the day of sale. On April 29, 2026, Wendell had held the stock exactly one year, and long-term requires more than one year. His $14,000 loss ($9,000 - $23,000) is short-term.",
          ),
        ],
        [
          cell("Sale of the gold coins"),
          character(
            "Long-term capital gain or loss, 28% group",
            "Gold coins held as an investment are collectibles, and a long-term gain on collectibles, here $30,000 - $12,000 = $18,000, falls in the 28% group rather than the 0%/15%/20% group.",
          ),
        ],
        [
          cell("Exchange of Token B for Token C"),
          character(
            "Short-term capital gain or loss",
            "Exchanging one digital asset for another is a taxable disposition, and §1031 does not apply because it covers only real property. Wendell realized $6,000 on units with a $9,000 basis, a $3,000 loss, short-term because he held Token B for less than a year.",
          ),
        ],
        [
          cell("Token C received as staking rewards"),
          character(
            "Ordinary income",
            "Staking rewards are ordinary income equal to their fair market value when the taxpayer gains dominion and control over them (Rev. Rul. 2023-14), here $1,200, which becomes the basis of the units received. They are not capital gains.",
          ),
        ],
        [
          cell("Move of Token C from Tessera to Wendell's hardware wallet"),
          character(
            "Not a taxable event",
            "Moving digital assets between one's own wallets or accounts is not a sale, exchange or other disposition, so no gain or loss is realized.",
          ),
        ],
        [
          cell("Sale of the car"),
          character(
            "Nondeductible loss",
            "The car was personal-use property. A $22,000 loss ($9,000 - $31,000) on personal-use property is never deductible; only a gain on it would be taxed.",
          ),
        ],
        [
          cell("Sale of the Token A units"),
          character(
            "Long-term capital gain or loss, 0%/15%/20% group",
            "Token A was held as an investment from March 2024 to August 2026, more than one year. A digital asset is property, not a collectible like the gold coins, so the $52,000 - $40,000 = $12,000 gain falls in the 0%/15%/20% group. The 1099-DA leaves out basis because the units were bought before 2026, so Wendell's records supply it.",
          ),
        ],
      ]),
      p("**Part 2.** Net Wendell's 2026 capital gains and losses, and enter the amounts in column B."),
      ul(
        "Enter a net loss as a negative number, using a leading minus sign.",
        "If an amount is zero, enter 0.",
        "Enter whole numbers.",
      ),
      grid("netting", [470, 250], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Net short-term capital gain or (loss) for 2026, before netting with long-term items"),
          num(
            -10500,
            "Short-term items: Halden $21,500 - $15,000 = $6,500 gain, Corvan $14,000 loss, and the Token B exchange $3,000 loss: $6,500 - $14,000 - $3,000 = ($10,500).",
          ),
        ],
        [
          cell("Net capital gain taxed at a maximum rate of 28%"),
          num(
            3500,
            "The 28% group starts with the $18,000 collectibles gain, and a long-term capital loss carryover is netted in the 28% group first: $18,000 - $4,000 = $14,000. A net short-term capital loss offsets the 28% group before the 0%/15%/20% group: $14,000 - $10,500 = $3,500.",
          ),
        ],
        [
          cell("Net capital gain taxed at a maximum rate of 0%, 15% or 20%"),
          num(
            7000,
            "The 0%/15%/20% group nets the $12,000 Token A gain and the $5,000 Mercer loss ($11,000 - $16,000) to $7,000. The short-term loss and the carryover were used up in the 28% group, so all $7,000 stays here. Check: total net capital gain is $3,500 + $7,000 = $10,500, which equals $21,000 of net long-term gain less the $10,500 net short-term loss. The staking income and the car do not enter the netting.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-REG-00025",
    title: "Reporting Schedule K-1 items from an S corporation on Form 1040",
    blueprint: "IV-B",
    skill: "Application",
    reference: "/reg/taxation-of-individuals/pass-through-entity-reporting",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "k1",
        "Schedule K-1 (Form 1120-S)",
        p("**Schedule K-1 (Form 1120-S), 2026**\n**Shareholder's share of income, deductions, credits, etc.**", "center"),
        fields(
          ["Corporation:", "Coldwater Ridge Builders, Inc. (calendar year)"],
          ["Shareholder:", "Imogen Strand"],
          ["Shareholder's percentage of stock ownership for the year:", "30%"],
        ),
        table(
          ["Box", "Description", "Amount ($)"],
          [
            ["1", "Ordinary business income (loss)", "142,000"],
            ["4", "Interest income", "1,800"],
            ["5a", "Ordinary dividends", "3,000"],
            ["5b", "Qualified dividends", "2,400"],
            ["7", "Net short-term capital gain (loss)", "(2,500)"],
            ["8a", "Net long-term capital gain (loss)", "9,000"],
            ["9", "Net section 1231 gain (loss)", "4,200"],
            ["11", "Section 179 deduction", "6,000"],
            ["12A", "Charitable contributions, cash (60%)", "3,600"],
            ["16A", "Tax-exempt interest income", "1,100"],
            ["16C", "Nondeductible expenses", "700"],
            ["16D", "Distributions", "40,000"],
            ["17V", "Section 199A information", "See statement"],
          ],
          { widths: [60, null, 130], align: ["left", "left", "right"] },
        ),
      ),
      exhibit(
        "email",
        "Email from Imogen Strand",
        fields(
          ["From:", "Imogen Strand"],
          ["To:", "Tax preparer"],
          ["Sent:", "March 2, 2027"],
          ["Subject:", "My 2026 tax documents"],
        ),
        p(
          "Attached are my K-1 from Coldwater Ridge and my other forms. As you know, I have owned 30% of Coldwater since 2019 and work there full time as construction manager; my 2026 Form W-2 from Coldwater shows wages of $85,000. My other 2026 income is $650 of interest on my credit union savings account and $1,300 of dividends from my brokerage account, of which $1,100 are qualified dividends. I have no other businesses, no other section 179 deductions, and no section 1231 gains or losses of my own, now or in the past five years. I will itemize my deductions again this year. Coldwater's distributions to me were less than my stock basis.",
        ),
      ),
    ],
    body: [
      p(
        "Imogen Strand, a calendar-year individual, owns 30% of the stock of Coldwater Ridge Builders, Inc., an S corporation, and works for it full time. Coldwater has been an S corporation since it was formed and has no accumulated earnings and profits. You are preparing her 2026 Form 1040 from the Schedule K-1 and the other information in the exhibits.",
      ),
      p(
        "**Part 1.** For each K-1 item in column A, select in column B where Imogen reports it on her 2026 return. " +
          ANY_TIMES,
      ),
      grid("placement", [400, 320], [
        [head("Schedule K-1 item"), head("Where reported")],
        [
          cell("Box 8a, net long-term capital gain, $9,000"),
          where(
            "Schedule D",
            "Capital gains keep their character when they pass through and are separately stated so that the shareholder can net them with her own capital gains and losses and apply the preferential rates. They go on Schedule D, on its line for gains and losses from partnerships, S corporations, estates and trusts.",
          ),
        ],
        [
          cell("Box 9, net section 1231 gain, $4,200"),
          where(
            "Form 4797",
            "Section 1231 items are netted at the owner level with the owner's own §1231 items and her five-year lookback on Form 4797. Only the net result then goes to Schedule D, as a long-term capital gain when it is a net gain.",
          ),
        ],
        [
          cell("Box 12A, cash charitable contributions, $3,600"),
          where(
            "Schedule A",
            "A charitable contribution passes through as a separately stated item because each shareholder's deduction depends on her own situation. Imogen itemizes, so she deducts it on Schedule A, subject to her own AGI-based limits and the 0.5%-of-AGI floor. It never reduces ordinary business income.",
          ),
        ],
        [
          cell("Box 16A, tax-exempt interest income, $1,100"),
          where(
            "Form 1040, line 2a, as tax-exempt interest",
            "Tax-exempt interest keeps its character: it is reported on line 2a of Form 1040 but not taxed. It also increases Imogen's stock basis, so that it is not taxed later when she sells the stock.",
          ),
        ],
        [
          cell("Box 16C, nondeductible expenses, $700"),
          where(
            "Not reported as income or deduction; reduces stock basis",
            "Nondeductible expenses, such as penalties and the disallowed part of meals, are not deductible by the shareholder. They are shown on the K-1 only because they reduce her stock basis.",
          ),
        ],
        [
          cell("Box 16D, distributions, $40,000"),
          where(
            "Not reported as income or deduction; reduces stock basis",
            "A distribution from an S corporation with no accumulated earnings and profits is not income to the extent of stock basis; it reduces basis. Imogen is taxed on her share of the corporation's income whether or not it is distributed.",
          ),
        ],
      ]),
      p("**Part 2.** Enter in column B the amount for each item on Imogen's 2026 return. Enter whole numbers, and enter 0 if the amount is zero."),
      grid("amounts", [470, 250], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Taxable interest (Form 1040, line 2b)"),
          num(
            2450,
            "The K-1's interest income is portfolio income, separately stated and reported on Schedule B with her own interest: $1,800 + $650 = $2,450. The $1,100 of tax-exempt interest is not taxable.",
          ),
        ],
        [
          cell("Qualified dividends (Form 1040, line 3a)"),
          num(
            3500,
            "Qualified dividends from the K-1 (box 5b) and from her brokerage account are taxed at capital gain rates: $2,400 + $1,100 = $3,500. Ordinary dividends would be $3,000 + $1,300 = $4,300.",
          ),
        ],
        [
          cell("Net income from Coldwater Ridge on Schedule E, Part II, after the section 179 deduction"),
          num(
            136000,
            "Ordinary business income of $142,000 is reported on Schedule E, Part II, as nonpassive income because Imogen materially participates. The separately stated §179 deduction is figured on Form 4562 and claimed in the Schedule E line for the corporation: $142,000 - $6,000 = $136,000. Her W-2 wages are reported as wages, not on Schedule E.",
          ),
        ],
        [
          cell("Net earnings from self-employment from Coldwater Ridge (Schedule SE)"),
          num(
            0,
            "An S corporation shareholder's share of the corporation's income is not self-employment income, even when she works in the business. Her pay for the work is W-2 wages, subject to payroll taxes, so she has no Schedule SE income from Coldwater.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-REG-00026",
    title: "Adjustments to income: educator expenses, HSA, self-employment tax and student loan interest",
    blueprint: "IV-C",
    skill: "Application",
    reference: "/reg/taxation-of-individuals/adjustments-and-deductions",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "forms",
        "Information Returns",
        p("**Mara and Julian Ashgrove: 2026 information returns (excerpts)**", "center"),
        table(
          ["Form", "Issued by", "Recipient", "Box and amount"],
          [
            ["W-2", "Linden Falls School District", "Mara", "Box 1 wages $71,800; box 2 federal tax withheld $6,900; box 12, code W, employer contributions to HSA $2,000; box 12, code DD, cost of employer-sponsored health coverage $18,400"],
            ["1099-INT", "Fairhaven Bank", "Mara and Julian", "Box 1 interest income $1,150; box 2 early withdrawal penalty $180"],
            ["1098-E", "Keystone Loan Servicing", "Julian", "Box 1 student loan interest received by lender $3,100"],
            ["5498-SA", "Ridgeline HSA Bank", "Julian", "Box 2 total contributions made in 2026 $7,900"],
            ["5498-SA", "Ridgeline HSA Bank", "Mara", "Box 2 total contributions made in 2026 $2,000"],
          ],
          { widths: [80, 170, 110, null] },
        ),
      ),
      exhibit(
        "schedc",
        "Schedule C Summary",
        p("**Julian Ashgrove, sole proprietor: Ashgrove Design Studio**\n**Profit or loss from business, 2026**", "center"),
        table(
          ["Line", "Amount ($)"],
          [
            ["Gross receipts", "98,400"],
            ["Advertising", "(2,100)"],
            ["Software subscriptions and supplies", "(9,700)"],
            ["Contract labor", "(14,600)"],
            ["Office expense and utilities (home office)", "(5,500)"],
            ["**Net profit**", "**66,500**"],
          ],
          { align: ["left", "right"] },
        ),
        p("Julian has no wages, and no other self-employment income or loss."),
      ),
      exhibit(
        "email",
        "Email from Mara Ashgrove",
        fields(
          ["From:", "Mara Ashgrove"],
          ["To:", "Tax preparer"],
          ["Sent:", "February 22, 2027"],
          ["Subject:", "Answers to your questions"],
        ),
        ol(
          "I teach seventh grade full time at Linden Falls Middle School and worked about 1,100 hours during the school year. I spent $410 on classroom supplies in 2026. The school reimbursed $90 of it under its accountable plan, and the reimbursement is not in my W-2 wages.",
          "Our health plan through the school district is a high-deductible health plan with family coverage for both of us, all year. Neither of us had any other health coverage, and neither of us is on Medicare. I am 44, and Julian turned 56 in 2026. The school district put $2,000 into my HSA; I made no contributions of my own. Julian put $7,900 into his own HSA during 2026. We agree to divide the family limit so that Julian can contribute as much as the law allows.",
          "Julian's student loan paid for his own graduate degree, and he used it for nothing else. You told us our modified AGI is below the phase-out range for the student loan interest deduction.",
          "I also paid $600 of union dues in 2026. We will take the standard deduction.",
        ),
      ),
    ],
    body: [
      p(
        "Mara and Julian Ashgrove, both under 65, file a joint return for 2026. Mara is a public school teacher, and Julian runs a graphic design business as a sole proprietor. You are computing the adjustments to income on their Schedule 1 and their adjusted gross income (AGI).",
      ),
      p("Use these 2026 amounts as needed:"),
      ul(
        "HSA contribution limit: $4,400 for self-only coverage and $8,750 for family coverage, plus a $1,000 catch-up contribution for an eligible individual who is 55 or older.",
        "Educator expense adjustment: up to $350 per eligible educator.",
        "Social Security wage base: $184,500.",
      ),
      p("**Part 1.** For each item in column A, enter the amount in column B."),
      ul(
        "Round each amount to the nearest dollar, and compute the deduction for one-half of self-employment tax from the rounded self-employment tax.",
        "If an amount is zero, enter 0.",
      ),
      grid("adjustments", [470, 250], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Educator expenses adjustment"),
          num(
            320,
            "Mara is an eligible educator: a K-12 teacher with at least 900 hours in the school year. Only unreimbursed expenses count: $410 - $90 = $320, which is under the $350 cap, so the whole $320 is an adjustment.",
          ),
        ],
        [
          cell("Health savings account deduction"),
          num(
            7750,
            "When either spouse has family HDHP coverage, the spouses share one family limit, reduced by employer contributions. Julian may contribute $8,750 - $2,000 = $6,750, plus his own $1,000 catch-up because he is 55 or older: $7,750. He deducts $7,750 of his $7,900. Mara's employer contribution was excluded from her wages, so it is not deducted again.",
          ),
        ],
        [
          cell("Julian's self-employment tax (Schedule SE)"),
          num(
            9396,
            "SE tax is 15.3% of 92.35% of net earnings from self-employment, which here are below the $184,500 wage base: $66,500 × 92.35% = $61,412.75, and × 15.3% = $9,396.",
          ),
        ],
        [
          cell("Deduction for one-half of self-employment tax"),
          num(4698, "Half of the self-employment tax is an adjustment to income: $9,396 × 50% = $4,698."),
        ],
        [
          cell("Penalty on early withdrawal of savings"),
          num(
            180,
            "Interest forfeited for withdrawing a certificate of deposit early is an adjustment to income in full (§62(a)(9)), even though the $1,150 of interest is reported in gross income.",
          ),
        ],
        [
          cell("Student loan interest deduction"),
          num(
            2500,
            "Interest on a qualified education loan is deductible up to $2,500 a year, a statutory amount, when the taxpayers file jointly and their MAGI is below the phase-out range. Julian paid $3,100, so the deduction is $2,500.",
          ),
        ],
        [
          cell("Adjusted gross income"),
          num(
            124002,
            "Gross income: wages $71,800 + Schedule C $66,500 + interest $1,150 = $139,450. Adjustments: $320 + $7,750 + $4,698 + $180 + $2,500 = $15,448. AGI = $139,450 - $15,448 = $124,002. Union dues are not deductible, and the self-employment tax itself is not an adjustment; only half of it is.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each item in column A, select in column B its treatment on the Ashgroves' 2026 return.",
      ),
      grid("hsa", [400, 320], [
        [head("Item"), head("Treatment")],
        [
          cell("The $2,000 the school district contributed to Mara's HSA"),
          pick(
            [
              "Excluded from gross income and not deducted",
              "Included in gross income and deducted as an adjustment",
              "Included in gross income and not deducted",
              "Deducted as an itemized medical expense",
            ],
            "Excluded from gross income and not deducted",
            "Employer contributions to an employee's HSA are excluded from the employee's income (they are not in box 1 of the W-2), so allowing an adjustment for them too would deduct them twice. They still count against the family limit.",
          ),
        ],
        [
          cell("The part of Julian's 2026 HSA contributions that exceeds his limit"),
          pick(
            [
              "Subject to a 6% excise tax for each year it stays in the account, unless it and its earnings are withdrawn by the due date of the return",
              "Deducted as an itemized medical expense",
              "Included in gross income and subject to the 20% additional tax",
              "Disregarded, because the catch-up contribution covers it",
            ],
            "Subject to a 6% excise tax for each year it stays in the account, unless it and its earnings are withdrawn by the due date of the return",
            "Julian contributed $7,900 against a limit of $7,750, already counting his catch-up. The $150 excess is not deductible and bears a 6% excise tax for each year it remains in the HSA, unless he withdraws it, with its earnings, by the due date of the return, including extensions. The 20% additional tax applies to distributions not used for medical expenses, not to excess contributions.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-REG-00027",
    title: "Itemized deductions: reviewing a draft Schedule A memo",
    blueprint: "IV-C",
    skill: "Analysis",
    reference: "/reg/taxation-of-individuals/adjustments-and-deductions",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "organizer",
        "Client Organizer: Itemized Deductions",
        p("**Owen and Lena Bramwell: 2026 itemized deduction items**", "center"),
        table(
          ["Item", "Amount ($)"],
          [
            ["**Medical (all paid in 2026)**", ""],
            ["Physicians, surgeon and hospital for Owen's knee surgery", "21,700"],
            ["Prescription drugs", "2,200"],
            ["Dental and vision insurance premiums, paid with after-tax dollars", "1,900"],
            ["Medical insurance premiums withheld from Owen's pay before tax under his employer's cafeteria plan", "6,000"],
            ["Lena's elective cosmetic procedure", "7,000"],
            ["Over-the-counter medicines", "600"],
            ["Insurance reimbursement received in 2026 for the hospital bills", "2,600"],
            ["**Taxes**", ""],
            ["State income tax withheld from wages during 2026", "18,600"],
            ["Balance of 2025 state income tax, paid with the 2025 state return in April 2026", "2,900"],
            ["Fourth-quarter 2026 state estimated tax, paid January 14, 2027", "4,000"],
            ["Real property tax on the Bramwells' home, paid in 2026", "22,800"],
            ["Annual state vehicle tax, based on the car's value", "700"],
            ["Federal income tax withheld from wages during 2026", "41,000"],
            ["**Charitable**", ""],
            ["Cash to St. Brendan's Church, with a written acknowledgment", "6,000"],
            ["Hartwell Corp. stock given to Larchmont University (see letter)", ""],
            ["Lena's volunteer work at the Eastside Food Bank: 120 hours; her consulting rate is $25 an hour", ""],
          ],
          { widths: [null, 120], align: ["left", "right"] },
        ),
      ),
      exhibit(
        "loans",
        "Mortgage Interest Statements",
        p("**Copperline Mortgage Company**\n**2026 Forms 1098 and loan details: Owen and Lena Bramwell**", "center"),
        table(
          ["Loan", "Secured by", "Date of loan", "Amount borrowed ($)", "Average 2026 balance ($)", "2026 interest paid ($)"],
          [
            ["First mortgage", "Main home", "06/18/2021", "1,000,000", "960,000", "48,000"],
            ["Home equity line of credit", "Main home", "03/10/2025", "50,000", "50,000", "3,100"],
          ],
          { align: ["left", "left", "left", "right", "right", "right"] },
        ),
        p(
          "**Client's note:** We used the first mortgage to buy our home in June 2021. We used the home equity line to pay off our credit cards and to pay for a family trip. We have no other loans.",
        ),
      ),
      exhibit(
        "letter",
        "Letter from Larchmont University",
        fields(
          ["From:", "Office of Gift Records, Larchmont University"],
          ["To:", "Owen and Lena Bramwell"],
          ["Date:", "November 9, 2026"],
        ),
        p(
          "Thank you for your gift of 400 shares of Hartwell Corp. common stock, received on November 2, 2026. The shares were worth $20,000 on that date. Larchmont University is a public charity described in §170(b)(1)(A). No goods or services were provided in exchange for your gift.",
        ),
        p("**Client's note:** We bought the Hartwell shares in 2019 for $8,000."),
      ),
    ],
    body: [
      p(
        "Owen and Lena Bramwell file a joint return for 2026. Their adjusted gross income is $240,000, which is also their modified AGI. A staff accountant has drafted the memo below on their 2026 itemized deductions, and you are reviewing it against the client documents in the exhibits.",
      ),
      p("Use these 2026 amounts as needed:"),
      ul(
        "Standard deduction for a joint return: $32,200.",
        "Cap on state and local taxes: $40,400, reduced by 30% of modified AGI above $505,000, but not below $10,000.",
        "Qualified residence interest: deductible on up to $750,000 of acquisition debt incurred after December 15, 2017.",
        "Charitable contributions: deductible only to the extent they exceed 0.5% of AGI.",
        "The 37% bracket for a joint return begins at taxable income of $768,700.",
      ),
      p(REVISE),
      review(
        "memo",
        rfields(
          ["To:", "Tax manager"],
          ["From:", "Staff accountant"],
          ["Date:", "March 4, 2027"],
          ["Subject:", "Owen and Lena Bramwell, 2026 Schedule A (DRAFT)"],
        ),
        rp("Owen and Lena's 2026 AGI is $240,000, which is also their modified AGI. My computation of their itemized deductions follows."),
        rp(
          "**Medical and dental expenses.** ",
          segment(
            "medical",
            "Qualifying medical expenses total $39,400: the payments to physicians, the surgeon and the hospital, prescription drugs, the dental and vision premiums, the medical premiums withheld from Owen's pay, Lena's cosmetic procedure, and over-the-counter medicines.",
            [
              "Qualifying medical expenses total $23,200: the payments to physicians, the surgeon and the hospital, prescription drugs, and the dental and vision premiums, less the $2,600 insurance reimbursement.",
              "Qualifying medical expenses total $25,800: the payments to physicians, the surgeon and the hospital, prescription drugs, and the dental and vision premiums.",
              "Qualifying medical expenses total $29,200: the payments to physicians, the surgeon and the hospital, prescription drugs, the dental and vision premiums, and the premiums withheld from Owen's pay, less the $2,600 insurance reimbursement.",
            ],
            "Qualifying medical expenses total $23,200: the payments to physicians, the surgeon and the hospital, prescription drugs, and the dental and vision premiums, less the $2,600 insurance reimbursement.",
            "Only unreimbursed medical care counts: $21,700 + $2,200 + $1,900 - $2,600 = $23,200. Premiums paid before tax through a cafeteria plan were never taxed, so they are not deductible; elective cosmetic surgery and over-the-counter medicines other than insulin are not medical care.",
          ),
          " ",
          segment(
            "floor",
            "Only the amount above 7.5% of AGI ($18,000) is deductible, so the medical deduction is $5,200.",
            [
              "Only the amount above 10% of AGI ($24,000) is deductible, so no medical deduction is allowed.",
              "The full amount is deductible because the Bramwells itemize, so the medical deduction is $23,200.",
            ],
            "original",
            "Medical expenses are deductible only above 7.5% of AGI: $240,000 × 7.5% = $18,000, and $23,200 - $18,000 = $5,200. The 10% floor applies to personal casualty losses, not medical expenses.",
          ),
        ),
        rp(
          "**Taxes.** ",
          segment(
            "income-tax",
            "State income taxes are the $18,600 withheld, the $2,900 balance for 2025 paid in April 2026, and the $4,000 fourth-quarter estimate for 2026 paid on January 14, 2027, a total of $25,500.",
            [
              "State income taxes are the $18,600 withheld and the $2,900 balance for 2025 paid in April 2026, a total of $21,500.",
              "State income taxes are the $18,600 withheld and the $4,000 fourth-quarter estimate for 2026 paid on January 14, 2027, a total of $22,600.",
              "State income taxes are the $18,600 withheld during 2026, a total of $18,600.",
            ],
            "State income taxes are the $18,600 withheld and the $2,900 balance for 2025 paid in April 2026, a total of $21,500.",
            "A cash-method individual deducts taxes in the year paid. The 2025 balance paid in April 2026 is a 2026 deduction, and the estimate paid in January 2027 is a 2027 deduction, even though it is for 2026 tax: $18,600 + $2,900 = $21,500.",
          ),
          " ",
          segment(
            "federal",
            "The $41,000 of federal income tax withheld is also deductible.",
            [
              "Half of the $41,000 of federal income tax withheld is also deductible.",
              "The $41,000 of federal income tax withheld is deductible without regard to the cap.",
            ],
            "delete",
            "Federal income tax is never deductible, in whole or in part, so the sentence does not belong in the memo.",
          ),
          " ",
          segment(
            "cap",
            "With the $22,800 of real property tax and the $700 vehicle tax, taxes total $49,000, but the cap is $10,000, so the deduction for taxes is $10,000.",
            [
              "With the $22,800 of real property tax and the $700 vehicle tax, taxes total $45,000, which is limited to the 2026 cap of $40,400.",
              "With the $22,800 of real property tax and the $700 vehicle tax, taxes total $45,000, which is limited to the cap less 30% of AGI above $200,000, or $28,400.",
              "With the $22,800 of real property tax and the $700 vehicle tax, taxes total $45,000, all of which is deductible because the cap does not apply to a joint return.",
            ],
            "With the $22,800 of real property tax and the $700 vehicle tax, taxes total $45,000, which is limited to the 2026 cap of $40,400.",
            "A personal property tax based on value is deductible like real property tax, so taxes are $21,500 + $22,800 + $700 = $45,000. The cap for 2026 is $40,400, the same for single and joint filers, and it is reduced only for modified AGI above $505,000. The Bramwells' $240,000 is far below that, so $40,400 is deductible. The $10,000 cap applied before 2025.",
          ),
        ),
        rp(
          "**Interest.** ",
          segment(
            "mortgage",
            "All $48,000 of interest on the first mortgage is deductible, because the loan was used to buy the main home and is secured by it.",
            [
              "Because the first mortgage's average balance of $960,000 exceeds the $750,000 limit, only $48,000 × $750,000 ÷ $960,000 = $37,500 is deductible.",
              "Because the first mortgage's original principal of $1,000,000 exceeds the $750,000 limit, only $48,000 × $750,000 ÷ $1,000,000 = $36,000 is deductible.",
              "All $48,000 of interest on the first mortgage is deductible, because acquisition debt of up to $1,000,000 qualifies.",
            ],
            "Because the first mortgage's average balance of $960,000 exceeds the $750,000 limit, only $48,000 × $750,000 ÷ $960,000 = $37,500 is deductible.",
            "The mortgage is acquisition debt incurred in 2021, after December 15, 2017, so the $750,000 limit applies; the $1,000,000 limit is only for older debt. When the debt exceeds the limit, the deductible share of the interest is the limit over the average balance for the year, not over the original principal: $48,000 × $750,000 ÷ $960,000 = $37,500.",
          ),
          " ",
          segment(
            "heloc",
            "The $3,100 of interest on the home equity line of credit is also deductible, because the line is secured by the main home.",
            [
              "The $3,100 of interest on the home equity line of credit is not deductible, because its proceeds were not used to buy, build or substantially improve the home.",
              "The $3,100 of interest on the home equity line of credit is deductible as investment interest.",
              "The $3,100 of interest on the home equity line of credit is deductible, because home equity debt of up to $100,000 qualifies.",
            ],
            "The $3,100 of interest on the home equity line of credit is not deductible, because its proceeds were not used to buy, build or substantially improve the home.",
            "Home equity debt counts as acquisition debt only when its proceeds buy, build or substantially improve the home that secures it. Paying off credit cards and a family trip are personal uses, so the interest is nondeductible personal interest. The $100,000 home equity debt rule ended after 2017.",
          ),
        ),
        rp(
          "**Charitable contributions.** ",
          segment(
            "stock",
            "The Hartwell Corp. stock given to Larchmont University counts at its $8,000 basis.",
            [
              "The Hartwell Corp. stock given to Larchmont University counts at its $20,000 fair market value, because it is long-term capital gain property given to a public charity.",
              "The Hartwell Corp. stock given to Larchmont University counts at its $20,000 fair market value, but the deduction for it is limited to 20% of AGI.",
              "The Hartwell Corp. stock given to Larchmont University counts at its $20,000 fair market value, and the $12,000 of appreciation is taxed as a long-term capital gain.",
            ],
            "The Hartwell Corp. stock given to Larchmont University counts at its $20,000 fair market value, because it is long-term capital gain property given to a public charity.",
            "Stock held more than one year is long-term capital gain property, and a gift of it to a public charity is deducted at fair market value, $20,000, within the 30%-of-AGI limit ($72,000). Giving it does not trigger tax on the appreciation. The 20% limit applies to such gifts to private nonoperating foundations.",
          ),
          " ",
          segment(
            "volunteer",
            "Lena's 120 volunteer hours at the Eastside Food Bank, valued at her $25 consulting rate, add $3,000.",
            [
              "Lena's 120 volunteer hours at the Eastside Food Bank, valued at half of her consulting rate, add $1,500.",
              "Lena's 120 volunteer hours at the Eastside Food Bank add $3,000, subject to the 30% limit.",
            ],
            "delete",
            "The value of services donated to a charity is never deductible, however much the volunteer could have earned in that time. Only unreimbursed out-of-pocket costs of volunteering are, and the Bramwells report none, so the sentence comes out.",
          ),
          " ",
          segment(
            "charity-floor",
            "Total contributions of $26,000 are deductible only to the extent they exceed 0.5% of AGI ($1,200), so the charitable deduction is $24,800.",
            [
              "Total contributions of $26,000 are deductible only to the extent they exceed 1% of AGI ($2,400), so the charitable deduction is $23,600.",
              "Total contributions of $26,000 are deductible in full, because they are less than 60% of AGI.",
            ],
            "original",
            "Contributions are the $6,000 of cash plus the $20,000 of stock, $26,000. Starting in 2026, an individual's itemized charitable deductions are allowed only above 0.5% of AGI: $240,000 × 0.5% = $1,200, leaving $24,800. The 1% floor is the corporate rule.",
          ),
        ),
        rp(
          "**Total.** Itemized deductions total $107,900, more than the $32,200 standard deduction, so the Bramwells should itemize. Their taxable income is far below the start of the 37% bracket, so the overall limit on itemized deductions does not apply.",
        ),
      ),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-REG-00028",
    title: "Qualified business income deduction inside the phase-in range",
    blueprint: "IV-C",
    skill: "Application",
    reference: "/reg/taxation-of-individuals/adjustments-and-deductions",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "k1",
        "Schedule K-1 from Halvard Cabinetry",
        p("**Schedule K-1 (Form 1120-S), 2026: Halvard Cabinetry, Inc.**\n**Shareholder: Ansel Kerrigan, 40% of the stock all year**", "center"),
        table(
          ["Box", "Description", "Amount ($)"],
          [
            ["1", "Ordinary business income (loss)", "250,000"],
            ["4", "Interest income", "3,000"],
            ["8a", "Net long-term capital gain (loss)", "2,500"],
            ["16D", "Distributions", "120,000"],
            ["17V", "Section 199A information: shareholder's share of W-2 wages", "80,000"],
            ["17V", "Section 199A information: shareholder's share of UBIA of qualified property", "600,000"],
          ],
          { widths: [60, null, 130], align: ["left", "left", "right"] },
        ),
        p("Halvard designs and manufactures custom kitchen cabinets. Box 1 is computed after deducting Ansel's salary."),
      ),
      exhibit(
        "practice",
        "Kerrigan Advisory Summary",
        p("**Ruth Kerrigan, sole proprietor: Kerrigan Advisory**\n**Summary of 2026 Schedule C and related items**", "center"),
        table(
          ["Item", "Amount ($)"],
          [
            ["Gross receipts from management consulting engagements", "312,000"],
            ["Wages paid to Ruth's one employee, an analyst", "(30,000)"],
            ["Rent, travel, software and other expenses", "(112,000)"],
            ["**Net profit (Schedule C, line 31)**", "**170,000**"],
            ["Unadjusted basis of qualified property (computers and office furniture placed in service in 2024)", "24,000"],
            ["Schedule 1 deduction for one-half of self-employment tax, all from the practice", "12,010"],
            ["Schedule 1 self-employed health insurance deduction, for a plan established under the practice", "7,990"],
          ],
          { widths: [null, 130], align: ["left", "right"] },
        ),
      ),
      exhibit(
        "draft",
        "Draft Return Notes",
        fields(
          ["Clients:", "Ansel and Ruth Kerrigan, married filing jointly"],
          ["Prepared by:", "Tax senior"],
          ["Date:", "March 10, 2027"],
        ),
        ul(
          "Ansel's 2026 Form W-2 from Halvard reports wages of $95,000 for his work as its production manager.",
          "Taxable income before the QBI deduction is $463,500. It includes $14,000 of net capital gain (with the $2,500 from Halvard's K-1) and $6,000 of qualified dividends.",
          "The Kerrigans itemize deductions of $54,500 and claim the child tax credit for their two children.",
          "Neither spouse has other business income, qualified REIT dividends, or a QBI loss carried over from an earlier year.",
          "Halvard offers no health plan. The Kerrigans were covered all year by a health plan established under Ruth's practice.",
        ),
      ),
    ],
    body: [
      p(
        "Ansel and Ruth Kerrigan file a joint return for 2026. Ansel owns 40% of Halvard Cabinetry, Inc., an S corporation, and works there as an employee. Ruth runs a management consulting practice as a sole proprietor. You are computing their qualified business income (QBI) deduction under §199A.",
      ),
      p("Use these 2026 amounts for a joint return: the threshold is taxable income of $403,500 before the QBI deduction, and the limits phase in over the next $150,000, so they apply in full above $553,500."),
      p(
        "**Part 1.** For each activity in column A, select in column B how it is treated for the QBI deduction. " +
          ANY_TIMES,
      ),
      grid("activities", [400, 320], [
        [head("Activity"), head("Treatment under §199A")],
        [
          cell("Halvard's design and manufacture of kitchen cabinets"),
          business(
            "Qualified trade or business, not an SSTB",
            "Manufacturing is not one of the specified service fields, so Halvard is a qualified trade or business whose income is subject only to the W-2 wage and property limit at the Kerrigans' income.",
          ),
        ],
        [
          cell("Ruth's management consulting practice"),
          business(
            "Specified service trade or business (SSTB)",
            "Consulting is listed among the specified service trades or businesses, along with health, law, accounting and the others, so its QBI is phased out as taxable income moves through the range.",
          ),
        ],
        [
          cell("Ansel's work for Halvard as its production manager"),
          business(
            "Not a qualified trade or business",
            "Performing services as an employee is not a trade or business for §199A, so Ansel's $95,000 of wages is not QBI, and reasonable compensation paid to an S corporation shareholder is excluded from QBI in any case.",
          ),
        ],
      ]),
      p("**Part 2.** Enter each amount in column B."),
      ul(
        "Enter whole numbers, and enter the percentage as a whole number (for 25%, enter 25).",
        "If an amount is zero, enter 0.",
      ),
      grid("qbi", [470, 250], [
        [head("Item"), head("Amount")],
        [
          cell("Percentage of the phase-in range that the Kerrigans' taxable income has reached (%)"),
          num(
            40,
            "Taxable income before the QBI deduction is $463,500 - $403,500 = $60,000 above the threshold, and $60,000 ÷ $150,000 = 40% of the way through the range.",
          ),
        ],
        [
          cell("QBI from Halvard Cabinetry ($)"),
          num(
            250000,
            "QBI is the ordinary business income in box 1, $250,000. Ansel's wages, the K-1's interest and capital gain, and distributions are not QBI.",
          ),
        ],
        [
          cell("QBI from Kerrigan Advisory ($)"),
          num(
            150000,
            "QBI from a sole proprietorship is net profit less the deductions on the owner's return that are attributable to the business: one-half of self-employment tax and self-employed health insurance. $170,000 - $12,010 - $7,990 = $150,000.",
          ),
        ],
        [
          cell("QBI component for Halvard Cabinetry after the W-2 wage and property limit ($)"),
          num(
            46000,
            "20% × $250,000 = $50,000. The limit is the greater of 50% × $80,000 = $40,000 or 25% × $80,000 + 2.5% × $600,000 = $35,000, so $40,000. Inside the range, only 40% of the $10,000 shortfall applies: $50,000 - $4,000 = $46,000. Above the range, the component would be $40,000.",
          ),
        ],
        [
          cell("QBI component for Kerrigan Advisory after the SSTB and W-2 wage limits ($)"),
          num(
            14400,
            "For an SSTB inside the range, only the applicable percentage, 100% - 40% = 60%, of QBI, W-2 wages and UBIA counts: $90,000, $18,000 and $14,400. 20% × $90,000 = $18,000. The limit is the greater of 50% × $18,000 = $9,000 or 25% × $18,000 + 2.5% × $14,400 = $4,860, so $9,000. 40% of the $9,000 shortfall is $3,600: $18,000 - $3,600 = $14,400. Treating the practice as a non-SSTB would give $24,000.",
          ),
        ],
        [
          cell("Overall limit: 20% of taxable income before the QBI deduction, less net capital gain ($)"),
          num(
            88700,
            "For §199A, net capital gain includes qualified dividends: $14,000 + $6,000 = $20,000. 20% × ($463,500 - $20,000) = $88,700.",
          ),
        ],
        [
          cell("QBI deduction ($)"),
          num(
            60400,
            "The combined QBI amount is $46,000 + $14,400 = $60,400, less than the $88,700 overall limit, so the deduction is $60,400. It reduces taxable income but not AGI, whether or not the Kerrigans itemize.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-REG-00029",
    title: "Loss limitations: basis, at-risk and passive activity rules in order",
    blueprint: "IV-D",
    skill: "Application",
    reference: "/reg/taxation-of-individuals/loss-limitations",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "brightline",
        "Schedule K-1 from Brightline Freight LP",
        p("**Schedule K-1 (Form 1065), 2026: Brightline Freight LP**\n**Partner: Nadia Castellane, limited partner**", "center"),
        table(
          ["Item", "Amount ($)"],
          [
            ["Box 1, ordinary business income (loss)", "(60,000)"],
            ["Box 19A, distributions of cash", "3,000"],
            ["Item K, share of liabilities at year end: nonrecourse", "25,000"],
            ["Item K, share of liabilities at year end: qualified nonrecourse financing", "0"],
            ["Item K, share of liabilities at year end: recourse", "0"],
          ],
          { widths: [null, 130], align: ["left", "right"] },
        ),
        p("Brightline operates a regional trucking business. Its only debt is a loan secured by its trucks, for which no partner is personally liable."),
      ),
      exhibit(
        "worksheet",
        "Basis and At-Risk Worksheet",
        p("**Nadia Castellane: Brightline Freight LP**\n**Prior-year worksheet, carried forward to 2026**", "center"),
        table(
          ["Item", "Amount ($)"],
          [
            ["Outside basis at January 1, 2026 (including $25,000 share of the nonrecourse truck loan)", "45,000"],
            ["Amount at risk at January 1, 2026", "20,000"],
            ["Losses suspended under the basis, at-risk or passive activity rules from earlier years", "0"],
          ],
          { widths: [null, 130], align: ["left", "right"] },
        ),
        p("On June 1, 2026, Nadia contributed $5,000 of her own cash to Brightline. Her share of the truck loan did not change during 2026."),
      ),
      exhibit(
        "notes",
        "Client Notes",
        fields(
          ["Client:", "Nadia Castellane"],
          ["Prepared by:", "Tax staff"],
          ["Date:", "March 6, 2027"],
        ),
        ul(
          "Nadia is a civil engineer and earned wages of $182,000 in 2026. She also received $1,400 of dividends from her own brokerage account.",
          "She does not work in Brightline's business or in the business of Saltmarsh Brewing LLC, in which she also owns an interest. Her 2026 Schedule K-1 from Saltmarsh reports ordinary business income of $9,000 and interest income of $1,500, earned on Saltmarsh's spare cash. Her basis and amount at risk in Saltmarsh are well above any of its items.",
          "She owns a condominium that she rents to tenants. She approves the tenants and sets the rent but hires a manager for repairs. For 2026, the condominium's rent was $18,000 and its expenses, including depreciation, were $29,000.",
          "Her modified AGI for the rental real estate allowance is well over $150,000.",
        ),
      ),
    ],
    body: [
      p(
        "Nadia Castellane, who files as single, is preparing her 2026 return with your help. She holds a limited partnership interest in Brightline Freight LP, a membership interest in Saltmarsh Brewing LLC (taxed as a partnership), and a rental condominium. You are applying the loss limitations, in order, to her 2026 losses.",
      ),
      p(
        "**Part 1.** For each item in column A, select in column B the category of income or loss it belongs to under the passive activity rules. " +
          ANY_TIMES,
      ),
      grid("baskets", [420, 300], [
        [head("Item"), head("Category")],
        [
          cell("Interest income from Saltmarsh Brewing LLC"),
          basket(
            "Portfolio",
            "Interest earned on an activity's spare cash is portfolio income even when a passive activity earns it, so it cannot absorb passive losses. That is why the K-1 states it separately from ordinary business income.",
          ),
        ],
        [
          cell("Ordinary business income from Saltmarsh Brewing LLC"),
          basket(
            "Passive",
            "Nadia does not materially participate in Saltmarsh's business, so its ordinary income is passive income, the only income that passive losses can offset.",
          ),
        ],
        [
          cell("Net loss from the rental condominium"),
          basket(
            "Passive",
            "A rental activity is passive however much the owner participates, unless the owner is a real estate professional, which a full-time engineer cannot be. Active participation only opens the $25,000 allowance, and at her income the allowance is gone.",
          ),
        ],
      ]),
      p(
        "**Part 2.** Apply the basis and at-risk limits to Nadia's $60,000 share of Brightline's 2026 loss, and enter the amounts in column B. Enter whole numbers, and enter 0 if an amount is zero.",
      ),
      grid("brightline-loss", [470, 250], [
        [head("Brightline loss"), head("Amount ($)")],
        [
          cell("Loss suspended under the basis limit"),
          num(
            13000,
            "Basis is increased by contributions and reduced by distributions before the loss is applied: $45,000 + $5,000 - $3,000 = $47,000. A partner's basis includes her share of all partnership liabilities, nonrecourse included. The loss is allowed up to basis, so $60,000 - $47,000 = $13,000 is suspended until she has more basis.",
          ),
        ],
        [
          cell("Loss suspended under the at-risk limit"),
          num(
            25000,
            "Nonrecourse debt that is not qualified nonrecourse financing is not at risk, and a loan secured by trucks is not real estate financing. Her amount at risk is $20,000 + $5,000 - $3,000 = $22,000. Of the $47,000 that passes the basis test, $47,000 - $22,000 = $25,000 is suspended under §465.",
          ),
        ],
        [
          cell("Loss that passes the at-risk limit and is subject to the passive activity rules"),
          num(
            22000,
            "The $22,000 that clears both the basis and at-risk limits is a passive loss, because Nadia is a limited partner who does not materially participate in Brightline's business.",
          ),
        ],
      ]),
      p("**Part 3.** Apply the passive activity rules to all of Nadia's activities, and enter the amounts in column B. Enter whole numbers, and enter 0 if an amount is zero."),
      grid("passive", [470, 250], [
        [head("Item"), head("Amount ($)")],
        [
          cell("Total passive losses deductible on Nadia's 2026 return"),
          num(
            9000,
            "Passive losses are Brightline's $22,000 and the condominium's $18,000 - $29,000 = $11,000 loss, $33,000 in all. Her modified AGI is over $150,000, so the $25,000 rental allowance is fully phased out. Passive losses can offset only passive income, Saltmarsh's $9,000; wages, dividends and interest do not count. So $9,000 is deductible.",
          ),
        ],
        [
          cell("Brightline passive loss suspended and carried forward"),
          num(
            16000,
            "The $33,000 - $9,000 = $24,000 of disallowed passive loss is allocated among the loss activities in proportion to their losses: $24,000 × $22,000 ÷ $33,000 = $16,000 to Brightline.",
          ),
        ],
        [
          cell("Rental condominium passive loss suspended and carried forward"),
          num(
            8000,
            "$24,000 × $11,000 ÷ $33,000 = $8,000. The suspended losses carry forward indefinitely and are released when Nadia has passive income or sells her entire interest in the activity in a fully taxable sale to an unrelated party.",
          ),
        ],
        [
          cell("Nadia's outside basis in Brightline at December 31, 2026"),
          num(
            0,
            "Basis is reduced by the loss allowed under the basis limit, $47,000, even though the at-risk and passive rules defer most of it, so her basis falls from $47,000 to $0. The $13,000 suspended under the basis limit does not reduce basis.",
          ),
        ],
      ]),
    ],
  },
  {
    kind: "tbs",
    id: "TBS-REG-00030",
    title: "Filing status and dependents",
    blueprint: "IV-E",
    skill: "Application",
    reference: "/reg/taxation-of-individuals/filing-status",
    directions: SCROLL,
    exhibits: [
      exhibit(
        "clients",
        "Client Summaries",
        p("**New individual clients: notes from intake interviews, January 2027**", "center"),
        ol(
          "**Abel Quint.** Abel's wife, Rosa, died in March 2025, and he filed a joint return for 2025. He has not remarried. His daughter, Ivy, age 8, lived with him all of 2026, and he paid all the costs of their home. His son, Owen, age 20, is a full-time college student who lives in a dormitory during the school year and at home in the summer. Owen earned $12,000 at a summer job in 2026 and did not provide more than half of his own support.",
          "**Bettina Rourke.** Bettina's divorce from Kurt became final on December 29, 2026. Their son, Leo, age 10, lived with Bettina all year and spent two weekends a month with Kurt. Bettina paid all the costs of her home. She signed Form 8332, releasing her claim to Leo as a dependent to Kurt for 2026.",
          "**Cyrus Dade.** Cyrus is married to Joanna, who moved out of their home on August 3, 2026. They have no decree of divorce or separate maintenance, and Joanna will not sign a joint return. Their daughter, Mia, age 12, lived with Cyrus all year, and he paid all the costs of the home.",
          "**Delia Marsh.** Delia has never married. Her mother, Agnes, age 74, lives in an assisted living facility, and Delia pays more than half of the cost of it and of Agnes's support. Agnes's 2026 income was $4,800 of interest on a savings account and $16,000 of Social Security benefits, none of them taxable. Delia's nephew, Rhys, age 25, a full-time graduate student, lived with Delia all of 2026 and earned $9,000 of wages; Delia provided more than half of his support.",
          "**Emmett Fairley.** Emmett has never married and has no children. Sloane, his girlfriend, lived in his home as a member of his household all of 2026, had no income, and was supported entirely by Emmett. He paid all the costs of the home.",
          "**Glen Ostrow.** Glen's wife, Farrah, died on October 12, 2026. Glen has not remarried and has no children. Farrah's executor has agreed to join in a joint return for 2026.",
        ),
      ),
    ],
    body: [
      p(
        "Your firm has six new individual clients, all U.S. citizens, whose 2026 returns you will prepare. The exhibit summarizes their family situations. For 2026, the gross income limit for a qualifying relative is $5,300.",
      ),
      p(
        "**Part 1.** For each client in column A, select in column B the most favorable filing status available for 2026. " +
          ANY_TIMES,
      ),
      grid("status", [420, 300], [
        [head("Client"), head("Filing status for 2026")],
        [
          cell("Abel Quint"),
          status(
            "Qualifying surviving spouse",
            "Abel's wife died in 2025, one of the two preceding years; he has not remarried; and his home was the main home all year of his dependent child, Ivy, whose costs he paid. He keeps the joint rates and standard deduction for 2026 and 2027 as a qualifying surviving spouse, more favorable than head of household.",
          ),
        ],
        [
          cell("Bettina Rourke"),
          status(
            "Head of household",
            "Marital status is set on December 31, and Bettina's divorce was final on December 29, so she is unmarried. Leo, her qualifying child, lived with her more than half the year in a home whose costs she paid. Releasing the dependency claim to Kurt on Form 8332 does not take away the custodial parent's head of household status.",
          ),
        ],
        [
          cell("Cyrus Dade"),
          status(
            "Married filing separately",
            "Cyrus is married on December 31, and Joanna will not file jointly. He is not considered unmarried, because Joanna lived in the home during the last six months of the year (July 1 to August 3), so head of household is not available.",
          ),
        ],
        [
          cell("Delia Marsh"),
          status(
            "Head of household",
            "A dependent parent is a qualifying person even when the parent does not live with the taxpayer, if the taxpayer pays more than half the cost of the parent's main home, which includes an assisted living facility. Agnes is Delia's qualifying relative, so Delia files as head of household.",
          ),
        ],
        [
          cell("Emmett Fairley"),
          status(
            "Single",
            "Sloane is Emmett's dependent as a member of his household, but a person who qualifies only through the household test is not related to the taxpayer and never makes the taxpayer a head of household.",
          ),
        ],
        [
          cell("Glen Ostrow"),
          status(
            "Married filing jointly",
            "A taxpayer whose spouse dies during the year is treated as married for that year and may file a joint return with the decedent if he does not remarry by year-end. Qualifying surviving spouse status applies only in the two years after the year of death, and it requires a dependent child.",
          ),
        ],
      ]),
      p(
        "**Part 2.** For each person in column A, select in column B whether the person is a dependent of the client named, and if so, under which test. " +
          ANY_TIMES,
      ),
      grid("dependents", [420, 300], [
        [head("Person"), head("Dependency status")],
        [
          cell("Owen, for Abel Quint"),
          dependent(
            "Qualifying child",
            "Owen is Abel's son, under 24 and a full-time student, younger than Abel, and did not provide more than half of his own support. Time away at school is a temporary absence, so he meets the residency test. A qualifying child has no gross income limit, so his $12,000 of wages does not matter.",
          ),
        ],
        [
          cell("Agnes, for Delia Marsh"),
          dependent(
            "Qualifying relative",
            "A parent is a listed relative who need not live with the taxpayer. Nontaxable Social Security benefits are not gross income for the test, so Agnes's gross income is the $4,800 of interest, under $5,300, and Delia provides more than half of her support.",
          ),
        ],
        [
          cell("Rhys, for Delia Marsh"),
          dependent(
            "Not a dependent",
            "At 25, Rhys is too old to be a qualifying child, even as a full-time student, because the student rule stops at age 24. As a nephew he is a listed relative, but his $9,000 of gross income is not less than $5,300, so he fails the qualifying relative test as well.",
          ),
        ],
        [
          cell("Sloane, for Emmett Fairley"),
          dependent(
            "Qualifying relative",
            "A person who is not related to the taxpayer can be a qualifying relative by living with the taxpayer all year as a member of the household. Sloane had no gross income and received all of her support from Emmett, so she qualifies.",
          ),
        ],
      ]),
    ],
  },
];
