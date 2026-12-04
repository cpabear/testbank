import type { McqQuestion } from "~/exam/types";
import { choices, p, table, ul } from "../build";

/**
 * FAR Area II: Select Balance Sheet Accounts (30-40% of the section).
 * Written for this project.
 */
const assets = "/far/assets";
const liab = "/far/liabilities";
const recon = "/far/accounting-basics/reconciliations-and-rollforwards";

export const farArea2: McqQuestion[] = [
  {
    id: "far-cash-and-cash-equivalents",
    blueprint: "II-A",
    skill: "Application",
    reference: `${assets}/cash-and-receivables`,
    stem: [
      p("At December 31, Year 1, Linden Co.'s records show the following:"),
      table(
        ["Checking account at First Bank", "$120,000"],
        ["Overdraft in a checking account at Second Bank, where Linden has no other accounts", "$10,000"],
        ["Petty cash", "$2,000"],
        ["Money market fund", "$25,000"],
        ["U.S. Treasury bill bought December 1, Year 1, maturing February 15, Year 2", "$50,000"],
        ["Certificate of deposit bought November 1, Year 1, maturing April 30, Year 2", "$80,000"],
        ["Customer's check dated January 10, Year 2", "$5,000"],
      ),
      p("What amount should Linden report as cash and cash equivalents?"),
    ],
    choices: choices("$147,000", "$172,000", "$187,000", "$197,000"),
    answer: "D",
    explanation:
      "Cash equivalents are short-term, highly liquid investments with original maturities of three months or less (ASC 230-10-20). $120,000 + $2,000 + $25,000 + $50,000 (the Treasury bill's original maturity is about 2.5 months) = $197,000. The certificate of deposit had a six-month original maturity, so it is a short-term investment, and the postdated check is a receivable. An overdraft can be offset only against other accounts at the same bank, so it is a current liability. $187,000 nets the overdraft, $172,000 omits the money market fund, and $147,000 omits the Treasury bill.",
  },
  {
    id: "far-bank-reconciliation-adjustment",
    blueprint: "II-A",
    skill: "Analysis",
    reference: `${assets}/cash-and-receivables`,
    stem: [
      p("Rowe Co.'s general ledger shows cash of $46,340 at December 31, Year 1, and the bank statement shows $48,000. While reconciling the two, you find:"),
      ul(
        "Deposits in transit of $6,500.",
        "Outstanding checks of $9,200.",
        "A $40 bank service charge that Rowe has not recorded.",
        "A $1,200 customer check, deposited in December, that the bank returned for insufficient funds. Rowe has not recorded the return.",
        "A check written for $560 of supplies was recorded in the cash disbursements journal as $650.",
        "Interest of $110 credited by the bank that Rowe has not recorded.",
      ),
      p("What net adjustment should Rowe make to the cash account in its general ledger?"),
    ],
    choices: choices("$1,040 decrease", "$1,150 decrease", "$1,220 decrease", "$1,330 decrease"),
    answer: "A",
    explanation:
      "The correct balance is $48,000 + $6,500 - $9,200 = $45,300. On the book side, $46,340 - $40 - $1,200 + $90 (the check was over-recorded by $90) + $110 = $45,300, so the ledger needs a net decrease of $1,040. Deposits in transit and outstanding checks are bank-side timing items that need no entry. $1,220 reverses the $90 correction, $1,150 omits the interest, and $1,330 makes both mistakes.",
  },
  {
    id: "far-allowance-credit-losses-aging",
    blueprint: "II-B",
    skill: "Analysis",
    reference: `${assets}/cash-and-receivables`,
    stem: [
      p("Moreau Co. measures its allowance for credit losses on trade receivables with an aging schedule. The loss rates reflect historical experience adjusted for current conditions and reasonable and supportable forecasts. At December 31, Year 1:"),
      table(
        ["0 to 30 days", "$400,000 at 1%"],
        ["31 to 60 days", "$90,000 at 5%"],
        ["61 to 90 days", "$30,000 at 20%"],
        ["Over 90 days", "$15,000 at 50%"],
      ),
      p("Before adjustment, the allowance has a $3,000 debit balance because write-offs during the year exceeded the estimate. Credit sales for Year 1 were $1,200,000, and losses have historically run at about 2% of credit sales. The draft adjusting entry records credit loss expense of $22,000. What amount of credit loss expense should Moreau recognize for Year 1?"),
    ],
    choices: choices("$19,000", "$22,000", "$24,000", "$25,000"),
    answer: "D",
    explanation:
      "The allowance must end at $4,000 + $4,500 + $6,000 + $7,500 = $22,000 (ASC 326-20-30). Bringing a $3,000 debit balance up to a $22,000 credit balance takes $25,000 of expense. The draft records the required balance as the expense, $19,000 treats the debit balance as a credit, and $24,000 applies a percentage of sales that does not establish the balance the aging requires.",
  },
  {
    id: "far-transfer-receivables-secured-borrowing",
    blueprint: "II-B",
    skill: "Application",
    reference: `${assets}/cash-and-receivables`,
    stem: [
      p("Kessler Co. transfers $500,000 of trade receivables to a bank for cash. Which of the following facts would require Kessler to account for the transfer as a secured borrowing rather than a sale?"),
    ],
    choices: choices(
      "The bank takes legal title to the receivables and may pledge or sell them.",
      "Kessler continues to collect the receivables from customers as servicer, for a fee.",
      "An agreement both entitles and obligates Kessler to buy the receivables back before they mature.",
      "The transfer is with recourse, and Kessler measures the recourse obligation at fair value.",
    ),
    answer: "C",
    explanation:
      "A transfer is a sale only if the assets are isolated from the transferor, the transferee can pledge or exchange them, and the transferor does not keep effective control (ASC 860-10-40-5). An agreement that both entitles and obligates the transferor to repurchase the assets before maturity keeps effective control, so the transfer is a secured borrowing. Recourse and servicing do not by themselves prevent sale accounting.",
  },
  {
    id: "far-receivables-rollforward",
    blueprint: "II-B",
    skill: "Analysis",
    reference: recon,
    stem: [
      p("You are preparing a rollforward of Vance Co.'s trade receivables for Year 1 from the following data:"),
      table(
        ["Balance, January 1", "$300,000"],
        ["Credit sales", "$2,400,000"],
        ["Cash collected on account", "$2,250,000"],
        ["Accounts written off", "$35,000"],
        ["Credit memos for returned goods", "$40,000"],
      ),
      p("The cash collected includes $5,000 from a customer whose account was written off in Year 0. Vance reinstated the account before recording the collection. What should the December 31, Year 1, balance of trade receivables, before the allowance, be?"),
    ],
    choices: choices("$370,000", "$375,000", "$380,000", "$420,000"),
    answer: "C",
    explanation:
      "Reinstating the account debits receivables for $5,000, and the collection, which is inside the $2,250,000, then credits them: $300,000 + $2,400,000 + $5,000 - $2,250,000 - $35,000 - $40,000 = $380,000. $375,000 omits the reinstatement, $370,000 subtracts it, and $420,000 omits the credit memos.",
  },
  {
    id: "far-receivables-subledger-credit-memo",
    blueprint: "II-B",
    skill: "Analysis",
    reference: recon,
    stem: [
      p("At December 31, Year 1, the total of Tolland Co.'s customer subledger is $4,500 lower than the accounts receivable control account in the general ledger. You find that a credit memo for merchandise a customer returned in December was posted to the customer's subledger account but never recorded in the general ledger. The returned goods were correctly added back to inventory."),
      p("What should Tolland do?"),
    ],
    choices: choices(
      "Record a $4,500 entry that debits sales returns and allowances and credits accounts receivable.",
      "Reverse the credit memo in the customer's subledger account so that the two records agree.",
      "Make no entry, because the difference will reverse when the customer next pays its account.",
      "Record a $4,500 entry that debits the allowance for credit losses and credits accounts receivable.",
    ),
    answer: "A",
    explanation:
      "The subledger reflects a valid return, so the general ledger is wrong: the return reduces revenue and the receivable. Reversing the credit memo would charge the customer for goods it returned, and the difference is an error, not a timing item that reverses. Debiting the allowance would treat the return as a write-off of an uncollectible account.",
  },
  {
    id: "far-lcnrv-item-by-item",
    blueprint: "II-C",
    skill: "Application",
    reference: `${assets}/inventory`,
    stem: [
      p("Bristow Co. uses FIFO and applies the lower of cost and net realizable value item by item. At December 31, Year 1:"),
      table(
        ["Item X", "Cost $50,000; selling price $60,000; costs to complete and sell $12,000"],
        ["Item Y", "Cost $30,000; selling price $45,000; costs to complete and sell $5,000"],
        ["Item Z", "Cost $20,000; selling price $22,000; costs to complete and sell $4,000"],
      ),
      p("Bristow's normal profit margin is 10% of selling price. What amount should Bristow report as inventory?"),
    ],
    choices: choices("$87,800", "$96,000", "$100,000", "$106,000"),
    answer: "B",
    explanation:
      "Net realizable value is selling price less costs to complete and sell: X $48,000, Y $40,000, Z $18,000. The lower of cost and NRV is $48,000 + $30,000 + $18,000 = $96,000 (ASC 330-10-35-1B). The normal profit margin matters only under lower of cost or market, which applies to LIFO and the retail method; deducting it gives $87,800. $100,000 is cost and $106,000 is total NRV.",
  },
  {
    id: "far-weighted-average-periodic",
    blueprint: "II-C",
    skill: "Application",
    reference: `${assets}/inventory`,
    stem: [
      p("Carver Co. uses a periodic inventory system. Its records for Year 1 show:"),
      table(
        ["Beginning inventory", "1,000 units at $10"],
        ["March purchase", "2,000 units at $12"],
        ["August purchase", "3,000 units at $13"],
        ["Units sold during the year", "4,500"],
      ),
      p("What is Carver's ending inventory under the weighted-average method?"),
    ],
    choices: choices("$16,000", "$18,250", "$18,900", "$19,500"),
    answer: "B",
    explanation:
      "Goods available cost $10,000 + $24,000 + $39,000 = $73,000 for 6,000 units, or $12.1667 a unit. Ending inventory is 1,500 units x $12.1667 = $18,250. $16,000 is periodic LIFO, $19,500 is FIFO, and $18,900 leaves beginning inventory out of the average.",
  },
  {
    id: "far-inventory-count-cutoff",
    blueprint: "II-C",
    skill: "Analysis",
    reference: `${assets}/inventory`,
    stem: [
      p("Hollis Co.'s physical count on December 31, Year 1, valued the goods in its warehouse at $400,000. Your review of cutoff finds:"),
      ul(
        "Goods costing $25,000, bought FOB shipping point, were shipped by the supplier on December 29 and received January 3. They were not counted.",
        "Goods costing $18,000, sold FOB destination, left the warehouse December 30 and reached the customer January 2. They were not counted.",
        "The count included $30,000 of goods Hollis holds on consignment for a supplier.",
        "Goods costing $12,000 that Hollis consigned to a retailer were not counted.",
      ),
      p("What amount should Hollis report as inventory?"),
    ],
    choices: choices("$400,000", "$407,000", "$413,000", "$425,000"),
    answer: "D",
    explanation:
      "Hollis owns the goods in transit bought FOB shipping point (+$25,000), the goods sold FOB destination until they arrive (+$18,000) and its goods out on consignment (+$12,000), but not the goods it holds for a consignor (-$30,000): $400,000 + $25,000 + $18,000 - $30,000 + $12,000 = $425,000. $413,000 omits the consigned-out goods, $407,000 omits the FOB destination sale, and $400,000 omits the purchase in transit.",
  },
  {
    id: "far-land-cost",
    blueprint: "II-D",
    skill: "Application",
    reference: `${assets}/property-plant-and-equipment`,
    stem: [
      p("Pryor Co. bought a parcel with an old building on it, intending to tear the building down and construct a new office building. Which of the following costs should Pryor include in the cost of the land?"),
    ],
    choices: choices(
      "Architect's fees for designing the new office building.",
      "Paving and lighting for the employee parking lot.",
      "Interest on the construction loan during construction.",
      "The cost of razing the old building, less salvage proceeds.",
    ),
    answer: "D",
    explanation:
      "The cost of land includes every cost of getting it ready for its intended use: the price, closing costs, back taxes assumed, clearing and grading, and razing an existing building, net of any salvage. Architect's fees and capitalized interest are costs of the new building, and a parking lot is a land improvement that is depreciated separately.",
  },
  {
    id: "far-impairment-held-for-use",
    blueprint: "II-D",
    skill: "Analysis",
    reference: `${assets}/property-plant-and-equipment`,
    stem: [
      p("After losing a major customer, Delacroix Co. tests a group of equipment held and used for impairment at December 31, Year 3. The equipment cost $1,200,000 and has accumulated depreciation of $400,000. The undiscounted future net cash flows from its use and eventual disposal are $750,000. Its fair value is $620,000, and selling it would cost $20,000."),
      p("A draft entry records an impairment loss of $50,000. What impairment loss should Delacroix recognize?"),
    ],
    choices: choices("$50,000", "$180,000", "$200,000", "$580,000"),
    answer: "B",
    explanation:
      "The $800,000 carrying amount exceeds the $750,000 of undiscounted cash flows, so the asset is not recoverable. The loss is then measured as carrying amount less fair value: $800,000 - $620,000 = $180,000 (ASC 360-10-35-17). The draft uses the recoverability test to measure the loss, $200,000 deducts costs to sell, which apply only to assets held for sale, and $580,000 starts from cost instead of carrying amount.",
  },
  {
    id: "far-held-for-sale-criteria",
    blueprint: "II-D",
    skill: "Application",
    reference: `${assets}/property-plant-and-equipment`,
    stem: [
      p("On December 15, Year 1, the board of Quarry Co. approved a plan to sell its distribution warehouse. Which of the following facts would prevent Quarry from classifying the warehouse as held for sale at December 31, Year 1?"),
    ],
    choices: choices(
      "The sale is expected to close in October, Year 2.",
      "The warehouse is listed with a broker at a price close to its current fair value.",
      "Several buyers have shown interest, but no purchase contract has been signed.",
      "Quarry will use the warehouse, and not transfer it, until a new one is built in Year 2.",
    ),
    answer: "D",
    explanation:
      "Held-for-sale classification requires, among other things, that the asset be available for immediate sale in its present condition (ASC 360-10-45-9). An entity that will keep using the asset and not hand it over until a replacement is ready fails that criterion. A sale expected within one year, active marketing at a reasonable price and an active search for a buyer are all required conditions, and a signed contract is not.",
  },
  {
    id: "far-ppe-sale-correcting-entry",
    blueprint: "II-D",
    skill: "Analysis",
    reference: recon,
    stem: [
      p("Accumulated depreciation in Grafton Co.'s fixed asset register is $25,000 lower than in the general ledger. You find that a delivery truck sold in October for $9,000 was removed from the register, but the bookkeeper recorded the sale by debiting cash and crediting gain on sale of equipment for $9,000. The truck cost $40,000 and had accumulated depreciation of $25,000 on the date of sale."),
      p("Which entry corrects the general ledger?"),
    ],
    choices: choices(
      "Debit accumulated depreciation $25,000, gain on sale $9,000 and loss on sale $6,000; credit equipment $40,000.",
      "Debit accumulated depreciation $25,000; credit equipment $16,000 and gain on sale $9,000.",
      "Debit accumulated depreciation $25,000 and gain on sale $9,000; credit equipment $34,000.",
      "Debit gain on sale $9,000; credit accumulated depreciation $9,000.",
    ),
    answer: "A",
    explanation:
      "The truck's carrying amount was $40,000 - $25,000 = $15,000, so selling it for $9,000 produced a $6,000 loss, not a $9,000 gain. The correction removes the truck's cost and accumulated depreciation, reverses the gain and records the loss. The other entries leave part of the truck's cost on the books or misstate the result of the sale.",
  },
  {
    id: "far-accumulated-depreciation-rollforward",
    blueprint: "II-D",
    skill: "Analysis",
    reference: recon,
    stem: [
      p("You are preparing a rollforward of Sutter Co.'s accumulated depreciation for Year 1. The balance was $600,000 on January 1 and $655,000 on December 31. During the year, Sutter sold equipment that cost $90,000 and had a carrying amount of $20,000 on the date of sale. There were no other disposals and no impairments."),
      p("What amount of depreciation expense should the rollforward show for Year 1?"),
    ],
    choices: choices("$55,000", "$75,000", "$125,000", "$145,000"),
    answer: "C",
    explanation:
      "Beginning balance + depreciation expense - accumulated depreciation on disposals = ending balance. The equipment sold carried $90,000 - $20,000 = $70,000 of accumulated depreciation, so expense = $655,000 - $600,000 + $70,000 = $125,000. $55,000 ignores the disposal, $75,000 adds back the carrying amount, and $145,000 adds back the cost.",
  },
  {
    id: "far-investment-income-in-net-income",
    blueprint: "II-E-1",
    skill: "Application",
    reference: `${assets}/investments`,
    stem: [
      p("On January 2, Year 1, Ingram Co. bought 1,000 shares of a listed company's common stock, a 2% interest, for $40,000. It also bought a debt security at its $100,000 face amount and classified it as available for sale."),
      p("During Year 1, Ingram received dividends of $1,500 on the stock and interest of $5,000 on the debt security. At December 31, Year 1, the stock's fair value was $46,000 and the debt security's was $104,000. No credit losses are expected."),
      p("What total amount of income from these investments should Ingram include in Year 1 net income?"),
    ],
    choices: choices("$6,500", "$7,500", "$12,500", "$16,500"),
    answer: "C",
    explanation:
      "Equity securities with readily determinable fair values are measured at fair value through net income (ASC 321-10-35-1), so the $6,000 increase and the $1,500 of dividends go to net income. For the available-for-sale debt security, interest of $5,000 goes to net income and the $4,000 unrealized gain goes to other comprehensive income. $1,500 + $6,000 + $5,000 = $12,500. $6,500 treats the stock's gain as OCI, $7,500 omits the interest, and $16,500 adds the AFS gain to net income.",
  },
  {
    id: "far-investment-fair-value-required",
    blueprint: "II-E-1",
    skill: "Remembering and Understanding",
    reference: `${assets}/investments`,
    stem: [
      p("If the fair value option is not elected, which of the following investments must be measured at fair value, with changes in fair value reported in net income?"),
    ],
    choices: choices(
      "A corporate bond that the investor has the positive intent and ability to hold to maturity.",
      "30% of the voting common stock of an investee over which the investor has significant influence.",
      "A corporate bond that the investor has classified as available for sale.",
      "5% of the common stock of a company whose shares trade on a national exchange.",
    ),
    answer: "D",
    explanation:
      "Equity securities with readily determinable fair values that are not accounted for by the equity method or consolidated are measured at fair value through net income (ASC 321-10-35-1). Held-to-maturity debt is carried at amortized cost, an investment with significant influence uses the equity method, and available-for-sale debt is at fair value with unrealized changes in other comprehensive income.",
  },
  {
    id: "far-htm-amortized-cost",
    blueprint: "II-E-2",
    skill: "Analysis",
    reference: `${assets}/investments`,
    stem: [
      p("On January 1, Year 1, Prentice Co. paid $479,499 for $500,000 face amount of 6% bonds that mature in five years and pay interest each December 31. The price gives a yield of 7%. Prentice classifies the bonds as held to maturity."),
      p("A staff accountant amortized the discount on a straight-line basis. What carrying amount should Prentice report for the investment at December 31, Year 1?"),
    ],
    choices: choices("$483,064", "$483,599", "$484,499", "$500,000"),
    answer: "A",
    explanation:
      "Under the effective interest method, interest income is $479,499 x 7% = $33,565, of which $30,000 is received in cash, so $3,565 of discount is amortized: $479,499 + $3,565 = $483,064. Straight-line amortization ($20,501 / 5 = $4,100) gives $483,599 and is acceptable only when its results do not differ materially from the interest method. $484,499 applies 7% to the face amount, and $500,000 is face.",
  },
  {
    id: "far-htm-expected-credit-losses",
    blueprint: "II-E-2",
    skill: "Application",
    reference: `${assets}/investments`,
    stem: [
      p("On December 1, Year 1, Calder Co. bought corporate bonds at their face amount of $2,000,000 and classified them as held to maturity. At December 31, Year 1, the issuer's credit quality is unchanged and the bonds' fair value is $1,990,000. Calder estimates expected credit losses over the bonds' remaining life at $30,000."),
      p("How should Calder report the bonds at December 31, Year 1?"),
    ],
    choices: choices(
      "At amortized cost of $2,000,000 less a $30,000 allowance for credit losses, with $30,000 of credit loss expense.",
      "At amortized cost of $2,000,000, because the issuer's credit quality has not declined since purchase.",
      "At fair value of $1,990,000, with a $10,000 unrealized loss in other comprehensive income.",
      "At amortized cost less a $10,000 allowance, limited to the excess of amortized cost over fair value.",
    ),
    answer: "A",
    explanation:
      "Held-to-maturity debt securities are in the scope of the current expected credit loss model (ASC 326-20). An allowance for lifetime expected credit losses is recognized from the date of purchase, through net income, whether or not credit quality has changed. Carrying HTM bonds at fair value is wrong, and limiting the allowance to the excess of amortized cost over fair value is the rule for available-for-sale debt (ASC 326-30).",
  },
  {
    id: "far-equity-method-carrying-amount",
    blueprint: "II-E-3",
    skill: "Analysis",
    reference: `${assets}/investments`,
    stem: [
      p("On January 1, Year 1, Brandt Co., a public company, paid $900,000 for 30% of the common stock of Lorne Co. and gained significant influence. Lorne's net assets had a carrying amount of $2,500,000. The fair value of Lorne's equipment exceeded its carrying amount by $200,000, and the equipment had a remaining life of 10 years. The rest of the excess purchase price was goodwill."),
      p("For Year 1, Lorne reported net income of $400,000 and paid dividends of $150,000. A draft schedule shows the investment at $1,020,000 at December 31, Year 1. What carrying amount should Brandt report?"),
    ],
    choices: choices("$864,000", "$960,000", "$969,000", "$1,020,000"),
    answer: "C",
    explanation:
      "$900,000 + 30% x $400,000 - 30% x $150,000 - 30% x $200,000 / 10 = $900,000 + $120,000 - $45,000 - $6,000 = $969,000. Dividends reduce the investment, and Brandt's share of the extra depreciation on the equipment reduces its share of income. The $90,000 of equity method goodwill ($900,000 - 30% x $2,500,000 - $60,000) is not amortized. The draft omits the dividends and the extra depreciation, $960,000 also amortizes the goodwill, and $864,000 deducts all of Lorne's dividends instead of Brandt's 30%.",
  },
  {
    id: "far-equity-method-significant-influence",
    blueprint: "II-E-3",
    skill: "Remembering and Understanding",
    reference: `${assets}/investments`,
    stem: [
      p("In which of the following situations would the investor most likely account for its investment by the equity method?"),
    ],
    choices: choices(
      "It holds 15% of the voting stock, fills two of seven board seats and supplies the investee's key technology.",
      "It holds 25% of the voting stock, and the holder of the other 75% runs the investee without regard to its views.",
      "It holds 30% of the investee's nonvoting, nonconvertible preferred stock.",
      "It holds 60% of the investee's voting stock and elects a majority of the board.",
    ),
    answer: "A",
    explanation:
      "The equity method applies when an investor can exercise significant influence. Board representation, participation in policy making and technological dependency can show significant influence below 20% (ASC 323-10-15-6). The 20% presumption can be overcome when a majority owner operates the investee without regard to the investor (ASC 323-10-15-10). Nonvoting preferred stock gives no influence, and a 60% voting interest calls for consolidation.",
  },
  {
    id: "far-intangible-capitalized-cost",
    blueprint: "II-F",
    skill: "Application",
    reference: `${assets}/intangible-assets`,
    stem: [
      p("Which of the following costs should be capitalized as an intangible asset?"),
    ],
    choices: choices(
      "An initial fee paid to a franchisor for a 10-year franchise right.",
      "Salaries of engineers designing and testing a prototype of a new product.",
      "Advertising to build customer recognition of an internally developed brand.",
      "Start-up costs incurred to open a new regional sales office.",
    ),
    answer: "A",
    explanation:
      "An intangible asset acquired from another party, such as a franchise right, is recognized at its cost (ASC 350-30-25). Research and development costs, including design and testing of prototypes, are expensed (ASC 730-10-25). Costs of internally developing or maintaining a brand are expensed (ASC 350-30-25-3), and start-up costs are expensed as incurred (ASC 720-15-25).",
  },
  {
    id: "far-patent-impairment",
    blueprint: "II-F",
    skill: "Analysis",
    reference: `${assets}/intangible-assets`,
    stem: [
      p("On January 1, Year 1, Ashby Co. bought a patent for $360,000. The patent had 20 years of legal life left, but Ashby estimated its useful life at 12 years and amortizes it on a straight-line basis."),
      p("At December 31, Year 4, after recording the year's amortization, Ashby tested the patent for impairment because a competitor launched a superior product. The undiscounted future cash flows from the patent are $200,000, and its fair value is $170,000. What impairment loss should Ashby recognize for Year 4?"),
    ],
    choices: choices("$40,000", "$70,000", "$100,000", "$118,000"),
    answer: "B",
    explanation:
      "Amortization is $360,000 / 12 = $30,000 a year, so the carrying amount after four years is $240,000. That exceeds the $200,000 of undiscounted cash flows, so the patent is not recoverable, and the loss is $240,000 - $170,000 = $70,000 (ASC 360-10-35-17). $40,000 measures the loss against undiscounted cash flows, $100,000 omits the Year 4 amortization, and $118,000 amortizes over the 20-year legal life.",
  },
  {
    id: "far-cloud-computing-implementation-costs",
    blueprint: "II-F",
    skill: "Analysis",
    reference: `${assets}/intangible-assets`,
    stem: [
      p("On July 1, Year 1, Merritt Co. began using accounting software hosted by a vendor under a three-year service contract. Merritt cannot take possession of the software. To implement it, Merritt paid $20,000 to evaluate competing vendors, $150,000 to configure, code and test interfaces, and $25,000 to train employees."),
      p("A draft balance sheet reports a $195,000 intangible asset for the software. How should Merritt account for the costs?"),
    ],
    choices: choices(
      "Capitalize the $150,000 of configuration and testing costs, present them like prepaid hosting fees, and amortize them over the hosting term from July 1.",
      "Capitalize all $195,000 as an intangible asset and amortize it over the software's estimated useful life.",
      "Capitalize the $170,000 of evaluation, configuration and testing costs and amortize them over the hosting term.",
      "Expense all $195,000 as incurred, because a hosting arrangement that is a service contract creates no asset.",
    ),
    answer: "A",
    explanation:
      "A customer in a hosting arrangement that is a service contract applies the internal-use software stages to implementation costs (ASC 350-40, as amended by ASU 2018-15). Application development costs, such as configuration, coding and testing, are capitalized. Preliminary project costs, such as evaluating vendors, and training are expensed. The capitalized costs are presented in the same line as prepaid hosting fees, not as an intangible, and are amortized over the hosting term once the software is ready for use. ASU 2025-06, which removes the stages, is not testable until 2028.",
  },
  {
    id: "far-aro-year-one-expense",
    blueprint: "II-G",
    skill: "Application",
    reference: `${liab}/current-liabilities-and-contingencies`,
    stem: [
      p("On January 1, Year 1, Halcyon Energy placed in service a production platform that it is legally required to dismantle at the end of its 10-year life. Its probability-weighted estimate of the dismantling cost in 10 years is $1,000,000. Its credit-adjusted risk-free rate is 8%, and the present value of $1 for 10 periods at 8% is 0.4632. Halcyon uses straight-line depreciation with no residual value."),
      p("What total expense related to the asset retirement obligation should Halcyon recognize for Year 1?"),
    ],
    choices: choices("$37,056", "$46,320", "$83,376", "$100,000"),
    answer: "C",
    explanation:
      "The obligation is recognized at its present value, $1,000,000 x 0.4632 = $463,200, and the same amount is added to the platform's cost (ASC 410-20-25-5). Year 1 expense is accretion of $463,200 x 8% = $37,056 plus depreciation of the added cost, $463,200 / 10 = $46,320, for $83,376. $37,056 and $46,320 are each half the answer, and $100,000 spreads the undiscounted cost over 10 years.",
  },
  {
    id: "far-self-insurance-liability",
    blueprint: "II-G",
    skill: "Application",
    reference: `${liab}/current-liabilities-and-contingencies`,
    stem: [
      p("Stanton Co. self-insures its employees' medical claims. Which amount should Stanton report as its self-insurance liability at year-end?"),
    ],
    choices: choices(
      "Claims that employees have submitted and that Stanton has approved for payment.",
      "The premium a commercial insurer would charge for the coming year's coverage.",
      "Claims expected to arise from medical services employees will receive next year.",
      "Claims for services already received, including those incurred but not yet reported.",
    ),
    answer: "D",
    explanation:
      "A self-insured entity accrues a loss for claims arising from events that occurred by the balance sheet date when the loss is probable and can be reasonably estimated, which includes an estimate of claims incurred but not yet reported (ASC 450-20). Approved claims alone understate the obligation. Claims from future services and the cost of commercial coverage relate to future events and are not liabilities at year-end.",
  },
  {
    id: "far-one-time-termination-benefits",
    blueprint: "II-G",
    skill: "Application",
    reference: `${liab}/current-liabilities-and-contingencies`,
    stem: [
      p("On November 1, Year 1, Ferris Co. communicated to employees a plan to close a plant on April 30, Year 2. Affected employees will receive one-time termination benefits of $300,000 in total, but only if they stay until the plant closes. No legal notification period applies, so the minimum retention period is 60 days."),
      p("How should Ferris recognize the liability for the termination benefits?"),
    ],
    choices: choices(
      "In full on November 1, Year 1, the date the plan was communicated to employees.",
      "In full on April 30, Year 2, the date the employees are terminated.",
      "Ratably over the period from November 1, Year 1, to April 30, Year 2.",
      "In full on the date the board approved the plan, before it was communicated.",
    ),
    answer: "C",
    explanation:
      "Because employees must render service beyond the minimum retention period to receive the benefits, the liability is measured at the communication date and recognized ratably over the future service period (ASC 420-10-25-9), so $100,000 (two of six months) is accrued at December 31, Year 1. Recognition in full at communication applies only when employees need not work beyond the minimum retention period. Board approval alone creates no liability, and waiting until termination ignores the service already rendered.",
  },
  {
    id: "far-accounts-payable-unrecorded-liability",
    blueprint: "II-G",
    skill: "Analysis",
    reference: recon,
    stem: [
      p("At December 31, Year 1, Kittredge Co.'s accounts payable subledger totals $312,000, and the control account in the general ledger shows $318,000. You find:"),
      ul(
        "A $6,000 vendor invoice for supplies received in December was recorded in the general ledger by a journal entry but never entered in the subledger.",
        "Inventory costing $14,000, bought FOB shipping point, was shipped by the vendor on December 28 and received January 4. The invoice arrived January 6 and has not been recorded anywhere.",
      ),
      p("What amount should Kittredge report as accounts payable at December 31, Year 1?"),
    ],
    choices: choices("$312,000", "$318,000", "$326,000", "$332,000"),
    answer: "D",
    explanation:
      "The $6,000 invoice is a valid liability already in the general ledger, so it is posted to the subledger with no ledger entry. Title to the FOB shipping point purchase passed on December 28, so Kittredge accrues $14,000 (debit inventory, credit accounts payable): $318,000 + $14,000 = $332,000. $312,000 and $318,000 are the unadjusted records, and $326,000 adds the unrecorded purchase to the subledger total, which lacks the $6,000 invoice.",
  },
  {
    id: "far-bond-issue-price",
    blueprint: "II-H-1",
    skill: "Application",
    reference: `${liab}/long-term-liabilities-and-bonds`,
    stem: [
      p("On January 1, Year 1, Ellery Corp. issued $1,000,000 of 10-year bonds with a stated rate of 5%, paying interest semiannually on June 30 and December 31. The bonds were priced to yield 6%. Present value factors are:"),
      table(
        ["Present value of $1, 20 periods at 3%", "0.553676"],
        ["Present value of an ordinary annuity of $1, 20 periods at 3%", "14.877475"],
        ["Present value of $1, 10 periods at 6%", "0.558395"],
        ["Present value of an ordinary annuity of $1, 10 periods at 6%", "7.360087"],
      ),
      p("What were the proceeds from the bond issue?"),
    ],
    choices: choices("$553,676", "$925,613", "$926,399", "$1,000,000"),
    answer: "B",
    explanation:
      "With semiannual payments, discount 20 periods at 3%: $1,000,000 x 0.553676 + $25,000 x 14.877475 = $553,676 + $371,937 = $925,613. $926,399 wrongly uses annual periods and payments, $553,676 is the present value of the principal alone, and $1,000,000 ignores the discount that a 6% yield on a 5% bond requires.",
  },
  {
    id: "far-bond-carrying-amount-issue-costs",
    blueprint: "II-H-1",
    skill: "Analysis",
    reference: `${liab}/long-term-liabilities-and-bonds`,
    stem: [
      p("On January 1, Year 1, Pinto Co. issued $2,000,000 of 6% bonds, with interest paid each December 31, for $1,940,000 and paid $40,000 of debt issuance costs. The effective interest rate, taking the issuance costs into account, is 6.5%."),
      p("A draft schedule computes Year 1 interest expense on $1,940,000. What carrying amount should Pinto report for the bonds at December 31, Year 1?"),
    ],
    choices: choices("$1,896,500", "$1,900,000", "$1,903,500", "$1,946,100"),
    answer: "C",
    explanation:
      "Debt issuance costs are a direct deduction from the carrying amount of the debt (ASC 835-30-45-1A), so the bonds start at $1,900,000. Interest expense is $1,900,000 x 6.5% = $123,500, cash interest is $120,000, and $3,500 of discount and costs is amortized: $1,903,500. $1,946,100 is the draft's result, which ignores the issuance costs, $1,900,000 omits the amortization, and $1,896,500 subtracts it.",
  },
  {
    id: "far-modification-or-extinguishment",
    blueprint: "II-H-1",
    skill: "Remembering and Understanding",
    reference: `${liab}/long-term-liabilities-and-bonds`,
    stem: [
      p("A borrower that is not experiencing financial difficulty agrees with its lender to change the terms of a term loan. Under U.S. GAAP, when should the borrower account for the change as an extinguishment of the original debt rather than as a modification?"),
    ],
    choices: choices(
      "When the new stated interest rate differs from the original rate by more than 10%.",
      "When the maturity date is extended by more than one year.",
      "When the fair value of the new debt differs from the old debt's carrying amount by more than 10%.",
      "When the present value of the new cash flows differs by at least 10% from that of the remaining original cash flows.",
    ),
    answer: "D",
    explanation:
      "New terms are substantially different, and the change is an extinguishment, when the present value of the cash flows under the new terms, discounted at the original effective rate, differs by at least 10% from the present value of the remaining cash flows under the original terms (ASC 470-50-40-10). The test does not look at the change in the stated rate, the extension of maturity or the fair value of the new debt by themselves.",
  },
  {
    id: "far-troubled-debt-restructuring",
    blueprint: "II-H-1",
    skill: "Application",
    reference: `${liab}/long-term-liabilities-and-bonds`,
    stem: [
      p("Which of the following changes to a borrower's debt is a troubled debt restructuring for the borrower?"),
    ],
    choices: choices(
      "A creditworthy borrower refinances its loan at today's lower market rate so that it will not move to another lender.",
      "A borrower in default persuades its lender to reduce the loan's interest rate below the market rate for similar debt.",
      "A borrower in financial difficulty settles its loan by transferring land whose fair value exceeds the lender's recorded investment.",
      "A borrower that is not in financial difficulty extends its loan's maturity by two years at a market interest rate.",
    ),
    answer: "B",
    explanation:
      "A restructuring is troubled when the creditor, for reasons related to the debtor's financial difficulties, grants a concession it would not otherwise consider (ASC 470-60-15-5). A defaulting borrower that gets a below-market rate meets both conditions. Borrowers that are not in difficulty do not have TDRs, and a settlement whose fair value at least equals the creditor's recorded investment involves no concession (ASC 470-60-15-9).",
  },
  {
    id: "far-debt-covenant-current-ratio",
    blueprint: "II-H-2",
    skill: "Analysis",
    reference: `${liab}/long-term-liabilities-and-bonds`,
    stem: [
      p("Crane Co.'s loan agreement requires a current ratio of at least 1.5 at each December 31. Crane's draft balance sheet at December 31, Year 1, reports current assets of $900,000 and current liabilities of $560,000."),
      p("Your review finds that $25,000 of December wages and utilities has not been accrued, and that the $50,000 principal installment due on the loan in June, Year 2, is included in long-term debt. What is Crane's corrected current ratio, and does it comply with the covenant?"),
    ],
    choices: choices(
      "1.42; not in compliance.",
      "1.48; not in compliance.",
      "1.54; in compliance.",
      "1.61; in compliance.",
    ),
    answer: "A",
    explanation:
      "Corrected current liabilities are $560,000 + $25,000 + $50,000 = $635,000, and $900,000 / $635,000 = 1.42, below the required 1.5. 1.61 is the draft ratio, 1.54 adds only the accrual, and 1.48 adds only the current portion of the loan.",
  },
  {
    id: "far-treasury-stock-reissue-below-cost",
    blueprint: "II-I",
    skill: "Application",
    reference: "/far/equity/stockholders-equity",
    stem: [
      p("At the start of Year 1, Merrill Corp. had no treasury stock and no paid-in capital from treasury stock transactions. During Year 1, it recorded the following transactions by the cost method:"),
      ul(
        "Bought 5,000 shares of its own $10 par common stock for $30 per share.",
        "Reissued 2,000 of the shares for $36 per share.",
        "Reissued another 2,000 shares for $22 per share.",
      ),
      p("By what amount should Merrill reduce retained earnings as a result of these transactions?"),
    ],
    choices: choices("$0", "$4,000", "$12,000", "$16,000"),
    answer: "B",
    explanation:
      "The first reissue credits paid-in capital from treasury stock for 2,000 x ($36 - $30) = $12,000. The second falls short of cost by 2,000 x ($30 - $22) = $16,000, which is charged first against that $12,000 of paid-in capital and then, for the remaining $4,000, against retained earnings. No gain or loss is ever recognized on treasury stock. $16,000 ignores the paid-in capital, and $0 assumes it absorbs the whole shortfall.",
  },
  {
    id: "far-large-stock-dividend",
    blueprint: "II-I",
    skill: "Application",
    reference: "/far/equity/stockholders-equity",
    stem: [
      p("Darrow Corp. has 100,000 shares of $5 par common stock outstanding. When the market price is $40 per share, it declares and distributes a 30% stock dividend. How should Darrow record the dividend?"),
    ],
    choices: choices(
      "As a memo entry only, in the same way as a stock split.",
      "At the par value of the shares distributed, transferred from retained earnings to common stock.",
      "At the market value of the shares distributed, transferred from retained earnings to paid-in capital.",
      "At the market value of the shares, with a liability recorded until the shares are distributed.",
    ),
    answer: "B",
    explanation:
      "A stock dividend of more than 20% to 25% of the shares outstanding is a large stock dividend, recorded at par (or the legal minimum) by transferring that amount from retained earnings to common stock, here $150,000 (ASC 505-20-30-3 and 30-4). Market value is used for small stock dividends. A stock split needs only a memo entry, and a stock dividend never creates a liability.",
  },
  {
    id: "far-partnership-bonus-admission",
    blueprint: "II-I",
    skill: "Application",
    reference: "/far/equity/partnerships",
    stem: [
      p("Avery and Blake are partners with capital balances of $150,000 and $90,000. They share profits and losses 60% and 40%. They admit Cole with a one-fourth interest in capital in exchange for an investment of $100,000, and they use the bonus method."),
      p("What is Avery's capital balance after Cole is admitted?"),
    ],
    choices: choices("$150,000", "$157,500", "$159,000", "$159,375"),
    answer: "C",
    explanation:
      "Total capital after the investment is $340,000, so Cole's one-fourth is $85,000. The $15,000 Cole paid in excess of that is a bonus to the existing partners, shared in their profit and loss ratio: Avery receives 60% x $15,000 = $9,000, for a balance of $159,000. $157,500 splits the bonus equally, $159,375 splits it by capital balances, and $150,000 ignores the bonus.",
  },
];
