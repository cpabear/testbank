import type { McqQuestion } from "~/exam/types";
import { choices, p, table, ul } from "../build";

/**
 * FAR Area I: Financial Reporting (30-40% of the section). Written for this
 * project.
 */
const fsp = "/far/financial-statement-presentation";
const stt = "/far/special-topics-and-transactions";
const sr = "/far/specialized-reporting";

export const farArea1: McqQuestion[] = [
  {
    id: "far-current-liabilities-refinancing",
    blueprint: "I-A-1",
    skill: "Analysis",
    reference: `${fsp}/balance-sheet`,
    stem: [
      p("Harlow Corp. is preparing its classified balance sheet at December 31, Year 1. The financial statements will be issued on March 5, Year 2. Its liabilities at December 31, Year 1, are:"),
      table(
        ["Accounts payable", "$140,000"],
        ["Accrued interest payable", "$20,000"],
        ["Advances from customers for goods to be delivered in January, Year 2", "$40,000"],
        ["Note payable to bank, due March 31, Year 2", "$300,000"],
        ["Serial bonds payable, of which $100,000 matures each December 31", "$500,000"],
      ),
      p("On February 10, Year 2, Harlow issued $250,000 of 10-year bonds and used the proceeds, together with $50,000 of cash on hand, to retire the bank note."),
      p("The draft balance sheet reports all of these liabilities except the bonds due after Year 2 as current, a total of $600,000. What amount should Harlow report as total current liabilities at December 31, Year 1?"),
    ],
    choices: choices("$250,000", "$300,000", "$350,000", "$600,000"),
    answer: "C",
    explanation:
      "A short-term obligation is excluded from current liabilities to the extent it is refinanced on a long-term basis after the balance sheet date and before the statements are issued (ASC 470-10-45-14). Only $250,000 of the note was refinanced with long-term debt, so $50,000 stays current, as does the $100,000 of serial bonds due in Year 2: $140,000 + $20,000 + $40,000 + $50,000 + $100,000 = $350,000. The draft's $600,000 ignores the refinancing, $300,000 excludes the whole note, and $250,000 omits the current maturity of the serial bonds.",
  },
  {
    id: "far-draft-current-assets",
    blueprint: "I-A-1",
    skill: "Analysis",
    reference: `${fsp}/balance-sheet`,
    stem: [
      p("A staff accountant's draft balance sheet for Pell Co. at December 31, Year 1, reports total current assets of $820,000. While agreeing the amounts to supporting documents, you find the following:"),
      ul(
        "Cash includes $60,000 held by a trustee in a sinking fund for bonds that mature in Year 6.",
        "Prepaid insurance of $36,000 is the premium, paid on December 31, Year 1, for a three-year policy that begins January 1, Year 2.",
        "Current assets include the $15,000 cash surrender value of life insurance on officers, which Pell does not plan to surrender.",
        "Equity securities with a fair value of $40,000, bought in November and held for sale in the first quarter of Year 2, are reported among noncurrent investments.",
      ),
      p("What amount should Pell report as total current assets?"),
    ],
    choices: choices("$761,000", "$776,000", "$785,000", "$821,000"),
    answer: "A",
    explanation:
      "Remove the sinking fund ($60,000), which is restricted for a noncurrent purpose; the two years of prepaid insurance beyond Year 2 ($24,000), a long-term prepayment; and the cash surrender value ($15,000), a noncurrent investment. Add the equity securities ($40,000) that will be sold within the year: $820,000 - $60,000 - $24,000 - $15,000 + $40,000 = $761,000. $776,000 leaves the cash surrender value in, $785,000 leaves all of the prepaid insurance in, and $821,000 leaves the sinking fund in.",
  },
  {
    id: "far-fx-receivable-year-end-loss",
    blueprint: "I-A-2",
    skill: "Application",
    reference: `${stt}/foreign-currency-issues`,
    stem: [
      p("On December 1, Year 1, Bramble Corp., whose functional currency is the U.S. dollar, sold goods to a Canadian customer for 200,000 Canadian dollars (CAD), payable on January 30, Year 2. Bramble collected the receivable in full on that date. Exchange rates were:"),
      table(
        ["December 1, Year 1", "$0.74 per CAD"],
        ["December 31, Year 1", "$0.72 per CAD"],
        ["January 30, Year 2", "$0.73 per CAD"],
      ),
      p("What amount of foreign currency transaction gain or loss should Bramble report in its Year 1 income statement?"),
    ],
    choices: choices("$2,000 gain.", "$2,000 loss.", "$4,000 gain.", "$4,000 loss."),
    answer: "D",
    explanation:
      "The receivable is recorded at $148,000 (200,000 x $0.74) and remeasured at the year-end rate to $144,000 (200,000 x $0.72). The $4,000 decrease is a transaction loss in Year 1 net income (ASC 830-20). The rise to $0.73 produces a $2,000 gain in Year 2. A $2,000 loss is the net effect over both years, which would be reported only if the receivable were not remeasured at the balance sheet date. The gains treat the item as a payable.",
  },
  {
    id: "far-discontinued-operations-loss",
    blueprint: "I-A-2",
    skill: "Application",
    reference: `${fsp}/income-statement`,
    stem: [
      p("In November, Year 1, the board of Lindqvist Inc. committed to a plan to sell its consumer electronics division, a component whose disposal is a strategic shift that will have a major effect on operations. At December 31, Year 1, the division met all the criteria to be classified as held for sale."),
      p("For Year 1, the division had a pretax operating loss of $300,000. At year-end, its carrying amount exceeded its fair value less costs to sell by $200,000. Lindqvist's income tax rate is 25%."),
      p("What amount should Lindqvist report as loss from discontinued operations, net of tax, for Year 1?"),
    ],
    choices: choices("$225,000", "$375,000", "$425,000", "$500,000"),
    answer: "B",
    explanation:
      "Discontinued operations include both the component's results of operations and the loss from writing it down to fair value less costs to sell, reported net of tax (ASC 205-20-45-3B): ($300,000 + $200,000) x (1 - 25%) = $375,000. $225,000 leaves out the write-down, $425,000 tax-effects only the operating loss, and $500,000 is the pretax amount.",
  },
  {
    id: "far-discontinued-operations-strategic-shift",
    blueprint: "I-A-2",
    skill: "Application",
    reference: `${fsp}/income-statement`,
    stem: [
      p("Each of the following disposals was completed by a for-profit company during the year. Which one should most likely be reported as a discontinued operation?"),
    ],
    choices: choices(
      "The sale of a manufacturing plant whose production was moved to the company's other plants.",
      "The sale of one of the 140 stores in the company's regional chain of hardware stores.",
      "The retirement of an aging product line that provided about 2% of the company's revenue.",
      "The sale of the company's restaurant segment, which provided 30% of its revenue.",
    ),
    answer: "D",
    explanation:
      "A disposal of a component is reported in discontinued operations only if it represents a strategic shift that has, or will have, a major effect on the entity's operations and financial results, such as the disposal of a major line of business (ASC 205-20-45-1B and 1C). Selling a segment that provided 30% of revenue meets that test. Moving production, closing one store of many, and dropping a minor product line do not change the entity's strategy.",
  },
  {
    id: "far-oci-item",
    blueprint: "I-A-3",
    skill: "Remembering and Understanding",
    reference: `${fsp}/comprehensive-income`,
    stem: [
      p("Which of the following is reported in other comprehensive income rather than in net income?"),
    ],
    choices: choices(
      "An unrealized holding gain on equity securities with readily determinable fair values.",
      "A foreign currency transaction loss on a payable denominated in euros.",
      "An unrealized holding loss on an available-for-sale debt security.",
      "A gain from remeasuring crypto assets held as an investment to fair value.",
    ),
    answer: "C",
    explanation:
      "Unrealized holding gains and losses on available-for-sale debt securities, other than credit losses, are reported in other comprehensive income (ASC 320-10-35-1). Changes in the fair value of equity securities with readily determinable fair values (ASC 321), foreign currency transaction gains and losses (ASC 830-20) and fair value changes of in-scope crypto assets (ASC 350-60) all go to net income.",
  },
  {
    id: "far-oci-reclassification-adjustment",
    blueprint: "I-A-3",
    skill: "Application",
    reference: `${fsp}/comprehensive-income`,
    stem: [
      p("In Year 1, Corvin Co. bought an available-for-sale debt security for $100,000. At December 31, Year 1, its fair value was $112,000, and Corvin recorded the unrealized gain. In Year 2, Corvin sold the security for $112,000. No credit losses were ever recorded."),
      p("How does the sale affect Corvin's Year 2 statement of comprehensive income?"),
    ],
    choices: choices(
      "A $12,000 realized gain in net income, offset by a $12,000 reclassification adjustment that reduces other comprehensive income.",
      "A $12,000 realized gain in net income and no effect on other comprehensive income.",
      "No effect on net income, because the gain was recognized in comprehensive income in Year 1.",
      "A $12,000 gain in other comprehensive income and no effect on net income.",
    ),
    answer: "A",
    explanation:
      "On sale, the gain accumulated in AOCI is realized and moved into net income. A reclassification adjustment removes it from other comprehensive income so that it is not counted twice in comprehensive income, which already included it in Year 1 (ASC 220-10-45-15). Reporting the gain in net income with no reclassification would double count it, and leaving it out of net income ignores the realization.",
  },
  {
    id: "far-retained-earnings-rollforward",
    blueprint: "I-A-4",
    skill: "Analysis",
    reference: `${fsp}/statement-of-changes-in-stockholders-equity`,
    stem: [
      p("You are reviewing the retained earnings column of Ostrander Corp.'s draft statement of changes in stockholders' equity for Year 2. You gather the following:"),
      ul(
        "Retained earnings at January 1, Year 2, as previously reported, were $1,200,000.",
        "In Year 2, Ostrander discovered that Year 1 depreciation expense was understated by $80,000. The income tax rate is 25%. The error has not yet been corrected.",
        "Net income for Year 2, correctly stated, was $450,000.",
        "Cash dividends of $120,000 were declared in Year 2; $30,000 of them were unpaid at year-end.",
        "A 10% stock dividend of 20,000 shares of $1 par common stock was distributed when the market price was $15 per share. The bookkeeper recorded it at par.",
        "Treasury stock was bought for $90,000 and recorded by the cost method.",
      ),
      p("What amount should Ostrander report as retained earnings at December 31, Year 2?"),
    ],
    choices: choices("$1,080,000", "$1,170,000", "$1,230,000", "$1,450,000"),
    answer: "B",
    explanation:
      "The Year 1 error is a prior-period adjustment to opening retained earnings, net of tax: $80,000 x 75% = $60,000 (ASC 250-10-45-23). A small stock dividend is recorded at fair value: 20,000 x $15 = $300,000. Declared dividends reduce retained earnings whether or not they are paid, and cost-method treasury stock does not affect retained earnings. $1,200,000 - $60,000 + $450,000 - $120,000 - $300,000 = $1,170,000. $1,450,000 records the stock dividend at par, $1,230,000 omits the prior-period adjustment, and $1,080,000 also deducts the treasury stock.",
  },
  {
    id: "far-indirect-method-operating",
    blueprint: "I-A-5",
    skill: "Analysis",
    reference: `${fsp}/statement-of-cash-flows`,
    stem: [
      p("The following information is available for Tamsin Corp. for Year 1:"),
      table(
        ["Net income", "$500,000"],
        ["Depreciation expense", "$80,000"],
        ["Gain on sale of equipment", "$15,000"],
        ["Amortization of discount on bonds payable", "$3,000"],
        ["Increase in accounts receivable", "$40,000"],
        ["Decrease in inventory", "$25,000"],
        ["Increase in accounts payable", "$18,000"],
        ["Decrease in accrued liabilities", "$6,000"],
      ),
      p("A draft statement of cash flows, prepared by the indirect method, reports net cash provided by operating activities of $595,000. What amount should Tamsin report?"),
    ],
    choices: choices("$529,000", "$559,000", "$565,000", "$595,000"),
    answer: "C",
    explanation:
      "$500,000 + $80,000 depreciation - $15,000 gain + $3,000 discount amortization (a noncash part of interest expense) - $40,000 + $25,000 + $18,000 - $6,000 = $565,000. The draft's $595,000 adds the gain instead of deducting it. $559,000 deducts the discount amortization, as if it were premium amortization, and $529,000 deducts the increase in accounts payable.",
  },
  {
    id: "far-financing-activity-transaction",
    blueprint: "I-A-5",
    skill: "Analysis",
    reference: `${fsp}/statement-of-cash-flows`,
    stem: [
      p("During Year 1, Fenwick Co. completed the following transactions. Which one changes the amount Fenwick reports as net cash from financing activities for Year 1?"),
    ],
    choices: choices(
      "Acquired land by issuing a $400,000 five-year note payable to the seller.",
      "Paid $60,000 of principal on a finance lease liability.",
      "Paid $25,000 of interest on its outstanding bonds payable.",
      "Declared a $50,000 cash dividend payable in January, Year 2.",
    ),
    answer: "B",
    explanation:
      "Principal payments on a finance lease liability are financing outflows (ASC 842-20-45-5). Buying land with a note involves no cash, so it is disclosed as a noncash investing and financing activity. Interest paid is an operating outflow (ASC 230-10-45-17), and a dividend affects financing cash flows only when it is paid, in Year 2.",
  },
  {
    id: "far-equipment-sale-cash-flows",
    blueprint: "I-A-5",
    skill: "Analysis",
    reference: `${fsp}/statement-of-cash-flows`,
    stem: [
      p("Garrow Co. sold equipment for $52,000 in cash. The equipment cost $100,000 and had accumulated depreciation of $60,000 on the date of sale."),
      p("How should the sale be reflected in Garrow's statement of cash flows prepared by the indirect method?"),
    ],
    choices: choices(
      "Operating activities: add $12,000; investing activities: inflow of $52,000.",
      "Operating activities: no adjustment; investing activities: inflow of $12,000.",
      "Operating activities: deduct $12,000; investing activities: inflow of $40,000.",
      "Operating activities: deduct $12,000; investing activities: inflow of $52,000.",
    ),
    answer: "D",
    explanation:
      "The carrying amount is $40,000, so the gain is $52,000 - $40,000 = $12,000. The gain is in net income but is not an operating cash flow, so it is deducted under the indirect method, and the full $52,000 of proceeds is an investing inflow. Adding the gain counts it twice, and reporting only the gain or only the carrying amount as the inflow misstates the cash received.",
  },
  {
    id: "far-nfp-cash-flow-financing",
    blueprint: "I-B-3",
    skill: "Application",
    reference: `${sr}/not-for-profit-accounting`,
    stem: [
      p("A nongovernmental not-for-profit entity received the following cash during the year. Which receipt should it report as a cash inflow from financing activities?"),
    ],
    choices: choices(
      "A gift that the donor restricted to the construction of a new residence hall.",
      "A gift without donor restrictions that the board designated for a building fund.",
      "Dividends on endowment investments that the donor allows to be spent on operations.",
      "Proceeds from the sale of investments held in the entity's endowment.",
    ),
    answer: "A",
    explanation:
      "Contributions that donors restrict to long-term purposes, such as acquiring or constructing long-lived assets or adding to endowments, are financing inflows (ASC 230-10-45-14). A board designation is not a donor restriction, so that gift is an operating inflow. Investment income available for operations is operating, and proceeds from selling investments are investing.",
  },
  {
    id: "far-consolidated-inventory-downstream",
    blueprint: "I-A-6",
    skill: "Analysis",
    reference: `${stt}/consolidated-financial-statements`,
    stem: [
      p("Penrose Corp. owns 80% of Sallow Co. During Year 1, Penrose sold merchandise that cost $60,000 to Sallow for $80,000. At December 31, Year 1, Sallow still held one-fourth of this merchandise, which it carried at $20,000."),
      p("The separate balance sheets report inventory of $150,000 for Penrose and $70,000 for Sallow, and the draft consolidated balance sheet reports inventory of $220,000. What amount of inventory should be reported in the consolidated balance sheet?"),
    ],
    choices: choices("$200,000", "$215,000", "$216,000", "$220,000"),
    answer: "B",
    explanation:
      "Penrose's gross profit rate on the sale is $20,000 / $80,000 = 25%, so the unrealized profit in Sallow's ending inventory is $20,000 x 25% = $5,000. Intra-entity profit is eliminated in full, even when a noncontrolling interest exists (ASC 810-10-45-18): $220,000 - $5,000 = $215,000. $216,000 eliminates only 80% of the profit, $200,000 eliminates the entire transfer price, and $220,000 is the unadjusted draft.",
  },
  {
    id: "far-nci-net-income",
    blueprint: "I-A-6",
    skill: "Analysis",
    reference: `${stt}/consolidated-financial-statements`,
    stem: [
      p("On January 1, Year 1, Trevane Corp. acquired 70% of the voting stock of Wexley Co. On that date, the fair value of Wexley's equipment exceeded its carrying amount by $50,000, and the equipment had a remaining useful life of five years. All other identifiable net assets were carried at fair value, and no goodwill arose."),
      p("Wexley reported net income of $200,000 for Year 1. At year-end, Trevane's inventory included goods bought from Wexley on which Wexley had recognized a profit of $8,000."),
      p("What amount should be reported as net income attributable to the noncontrolling interest in Trevane's Year 1 consolidated income statement?"),
    ],
    choices: choices("$54,600", "$57,000", "$57,600", "$60,000"),
    answer: "A",
    explanation:
      "Wexley's income is adjusted for the extra depreciation on the fair value step-up ($50,000 / 5 = $10,000) and for the unrealized profit on its upstream sale ($8,000), both of which belong to the subsidiary: 30% x ($200,000 - $10,000 - $8,000) = $54,600. $57,000 ignores the upstream profit, $57,600 ignores the extra depreciation, and $60,000 applies 30% to Wexley's reported income.",
  },
  {
    id: "far-consolidated-total-assets",
    blueprint: "I-A-6",
    skill: "Analysis",
    reference: `${stt}/consolidated-financial-statements`,
    stem: [
      p("On January 1, Year 1, Halden Corp. acquired all the voting stock of Ivers Co. for cash equal to the carrying amount of Ivers's net assets, which also equaled their fair value. At December 31, Year 1, the separate balance sheets show:"),
      table(
        ["Halden total assets, including its $600,000 investment in Ivers and a $50,000 receivable from Ivers", "$2,000,000"],
        ["Ivers total assets", "$900,000"],
        ["Ivers total liabilities, including the $50,000 payable to Halden", "$300,000"],
        ["Ivers total stockholders' equity", "$600,000"],
      ),
      p("The draft consolidated balance sheet reports total assets of $2,850,000. What amount should be reported?"),
    ],
    choices: choices("$2,250,000", "$2,300,000", "$2,850,000", "$2,900,000"),
    answer: "A",
    explanation:
      "Consolidation eliminates the investment account against the subsidiary's equity and removes the intercompany receivable and payable: $2,000,000 + $900,000 - $600,000 - $50,000 = $2,250,000. The draft removed the intercompany receivable but not the investment. $2,300,000 removes only the investment, and $2,900,000 is the simple sum.",
  },
  {
    id: "far-notes-debt-maturities",
    blueprint: "I-A-7",
    skill: "Analysis",
    reference: `${fsp}/notes-to-financial-statements`,
    stem: [
      p("You are comparing the draft notes of Quill Corp. with its December 31, Year 3, balance sheet. The long-term debt note lists scheduled principal payments of $150,000 in Year 4, $200,000 in each of Years 5 and 6, $250,000 in Year 7, $300,000 in Year 8 and $400,000 thereafter. It also states that $50,000 of unamortized debt issuance costs is deducted from the carrying amount of the debt."),
      p("The balance sheet reports current maturities of long-term debt of $150,000 and long-term debt, less current maturities, of $1,300,000. What should you conclude?"),
    ],
    choices: choices(
      "The note overstates principal by $50,000, and the schedule should total $1,450,000.",
      "No correction is needed; the payments equal the carrying amount plus the unamortized costs.",
      "Current maturities should be $350,000, the payments scheduled for Years 4 and 5.",
      "The issuance costs should be reclassified to a deferred charge among noncurrent assets.",
    ),
    answer: "B",
    explanation:
      "The schedule totals $1,500,000 of principal. The balance sheet carries $150,000 + $1,300,000 = $1,450,000, which is principal less the $50,000 of unamortized issuance costs that ASC 835-30-45-1A requires to be deducted from the debt. The two agree. Maturities are disclosed at principal for each of the next five years (ASC 470-10-50-1), current maturities are only those due within one year, and issuance costs are not an asset.",
  },
  {
    id: "far-nfp-net-asset-classes",
    blueprint: "I-B-1",
    skill: "Remembering and Understanding",
    reference: `${sr}/nfp-statement-of-financial-position`,
    stem: [
      p("Which of the following is a required feature of the statement of financial position of a nongovernmental not-for-profit entity?"),
    ],
    choices: choices(
      "Assets and liabilities are classified as current and noncurrent.",
      "Net assets are reported as unrestricted, temporarily restricted and permanently restricted.",
      "Board-designated endowment funds are reported within net assets with donor restrictions.",
      "Net assets are reported in two classes: with donor restrictions and without donor restrictions.",
    ),
    answer: "D",
    explanation:
      "ASC 958-210-45 requires amounts for each of two classes of net assets, with donor restrictions and without donor restrictions, and for total net assets. Assets may be sequenced by liquidity instead of being classified. The three-class model was replaced by ASU 2016-14, and board designations are self-imposed, so they stay in net assets without donor restrictions.",
  },
  {
    id: "far-nfp-net-assets-with-restrictions",
    blueprint: "I-B-1",
    skill: "Application",
    reference: `${sr}/nfp-statement-of-financial-position`,
    stem: [
      p("Larkspur Foundation, a nongovernmental not-for-profit entity, reported net assets with donor restrictions of $400,000 on January 1, Year 1. During Year 1:"),
      ul(
        "It received $100,000 that the donor restricted to scholarships and awarded $60,000 of scholarships from it.",
        "It received an unconditional, fully collectible pledge of $50,000, with no purpose restriction, payable in Year 2.",
        "It received $200,000 that the donor required to be invested in perpetuity, with the income restricted to library acquisitions. The gift earned $10,000 in Year 1, none of which was spent.",
        "The board designated $80,000 of cash without donor restrictions as a quasi-endowment.",
        "A donor promised $70,000 if Larkspur raises $140,000 of matching gifts by June 30, Year 2, and is released from the promise if it does not. The match has not been met.",
      ),
      p("Ignore discounting. What amount should Larkspur report as net assets with donor restrictions at December 31, Year 1?"),
    ],
    choices: choices("$700,000", "$760,000", "$770,000", "$780,000"),
    answer: "A",
    explanation:
      "$400,000 + $100,000 - $60,000 released for scholarships + $50,000 pledge (time-restricted because it is payable in a later period) + $200,000 endowment + $10,000 restricted income = $700,000. $760,000 omits the release, $770,000 counts the conditional promise, which has a barrier and a right of release and is not recognized until the condition is met (ASC 958-605-25-11), and $780,000 treats the board designation as a donor restriction.",
  },
  {
    id: "far-nfp-expenses-from-restricted-gift",
    blueprint: "I-B-2",
    skill: "Application",
    reference: `${sr}/not-for-profit-accounting`,
    stem: [
      p("During Year 2, Halvard Institute, a nongovernmental not-for-profit research organization, incurred $90,000 of research expenses that satisfied a donor's restriction on a gift it received in Year 1."),
      p("How should Halvard report these events in its Year 2 statement of activities?"),
    ],
    choices: choices(
      "A $90,000 expense in the with donor restrictions class and no reclassification.",
      "A $90,000 expense in the without donor restrictions class and a $90,000 release from restrictions.",
      "A $90,000 expense netted against contribution revenue in the with donor restrictions class.",
      "A $90,000 release from restrictions only, because the expense was recognized when the gift arrived.",
    ),
    answer: "B",
    explanation:
      "Expenses are always reported as decreases in net assets without donor restrictions (ASC 958-225-45-7). When the restricted purpose is met, the amount is reclassified from net assets with donor restrictions to net assets without donor restrictions as a release from restrictions. Restricted gifts are revenue when received, not when spent, and are not netted against expenses.",
  },
  {
    id: "far-nfp-change-without-restrictions",
    blueprint: "I-B-2",
    skill: "Application",
    reference: `${sr}/not-for-profit-accounting`,
    stem: [
      p("Ashgrove Society, a nongovernmental not-for-profit entity, reports the following for Year 1:"),
      table(
        ["Contributions without donor restrictions", "$560,000"],
        ["Contributions restricted by donors for research", "$150,000"],
        ["Program service fees", "$120,000"],
        ["Unrealized gains on investments without donor restrictions", "$20,000"],
        ["Total expenses, including $90,000 of research expenses that satisfied donor restrictions", "$680,000"],
      ),
      p("What amount should Ashgrove report as the increase in net assets without donor restrictions for Year 1?"),
    ],
    choices: choices("$20,000", "$90,000", "$110,000", "$170,000"),
    answer: "C",
    explanation:
      "$560,000 + $120,000 + $20,000 + $90,000 released from restrictions - $680,000 = $110,000. The restricted contributions belong in the with donor restrictions class until released. $20,000 omits the release, $90,000 omits the unrealized gains (a not-for-profit entity reports them in the statement of activities, not in other comprehensive income), and $170,000 adds the restricted contributions instead of the release.",
  },
  {
    id: "far-nfp-fundraising-expense",
    blueprint: "I-B-2",
    skill: "Application",
    reference: `${sr}/not-for-profit-accounting`,
    stem: [
      p("Fernhill Alliance, a nongovernmental not-for-profit entity, incurred the following costs in Year 1:"),
      ul(
        "Salaries of development staff who solicit gifts: $90,000.",
        "Printing and postage for donor solicitation letters: $30,000.",
        "A $40,000 mailing that combined water-safety education with an appeal for gifts. The mailing list was chosen for the recipients' ability to give, not their need for the information. About 60% of the content was educational.",
        "The catered dinner served to guests at the annual gala: $25,000.",
        "The executive director's salary of $150,000. Time records show that 20% of her time was spent on fundraising.",
      ),
      p("What amount should Fernhill report as fundraising expense?"),
    ],
    choices: choices("$160,000", "$166,000", "$190,000", "$215,000"),
    answer: "C",
    explanation:
      "Joint costs may be allocated to a program only if the purpose, audience and content criteria are all met (ASC 958-720-45-29). An audience chosen for its ability to give fails the audience criterion, so the whole $40,000 is fundraising. The gala dinner is a cost of direct benefits to donors, not a fundraising expense. $90,000 + $30,000 + $40,000 + 20% x $150,000 = $190,000. $215,000 adds the dinner, $166,000 allocates 60% of the mailing to the program, and $160,000 omits the director's time.",
  },
  {
    id: "far-nfp-liquidity-disclosure",
    blueprint: "I-B-4",
    skill: "Application",
    reference: `${sr}/nfp-statement-of-financial-position`,
    stem: [
      p("The draft notes of Ridgeview Animal Rescue, a nongovernmental not-for-profit entity, describe its accounting policies, its net assets with donor restrictions by purpose, and its board designations. Which of the following required disclosures should be added?"),
    ],
    choices: choices(
      "Information about the liquidity and availability of financial assets to meet general expenditures within one year.",
      "A schedule of expected cash receipts from each donor whose pledge exceeds 10% of contribution revenue.",
      "The fair value of volunteer services received during the year that did not meet the criteria for recognition.",
      "A separate statement of changes in net assets that shows the release of each donor restriction during the year.",
    ),
    answer: "A",
    explanation:
      "A not-for-profit entity must disclose qualitative information on how it manages liquid resources and quantitative information on the financial assets available to meet cash needs for general expenditures within one year of the balance sheet date (ASC 958-210-50-1A). Pledges receivable are disclosed by when they are due, not by donor. Disclosing the value of unrecognized volunteer services is encouraged, not required, and releases are shown in the statement of activities.",
  },
  {
    id: "far-government-wide-measurement-focus",
    blueprint: "I-C-1",
    skill: "Remembering and Understanding",
    reference: `${sr}/governmental-accounting`,
    stem: [
      p("A city reports its police and fire departments in its general fund. In the city's government-wide financial statements, which measurement focus and basis of accounting are used to report these activities?"),
    ],
    choices: choices(
      "Current financial resources measurement focus; modified accrual basis.",
      "Current financial resources measurement focus; accrual basis.",
      "Economic resources measurement focus; accrual basis.",
      "Economic resources measurement focus; modified accrual basis.",
    ),
    answer: "C",
    explanation:
      "The government-wide statements report all activities, governmental and business-type, using the economic resources measurement focus and the accrual basis (GASB Statement No. 34). The current financial resources focus and modified accrual basis are used only in the governmental fund statements. The other two pairings are not used for any statement.",
  },
  {
    id: "far-property-tax-revenue-modified-accrual",
    blueprint: "I-C-1",
    skill: "Application",
    reference: `${sr}/governmental-accounting`,
    stem: [
      p("For its fiscal year ended June 30, Year 2, the city of Marlow levied property taxes of $2,000,000, of which 2% is expected to be uncollectible. By June 30, it had collected $1,850,000. It expects to collect $70,000 more by the end of August, Year 2, and the remaining collectible taxes in early Year 3."),
      p("What amount of property tax revenue should Marlow report in its general fund for the fiscal year ended June 30, Year 2?"),
    ],
    choices: choices("$1,850,000", "$1,920,000", "$1,960,000", "$2,000,000"),
    answer: "B",
    explanation:
      "Under the modified accrual basis, property tax revenue is recognized when measurable and available, which means collected during the year or within 60 days after year-end (NCGA Interpretation 3, GASB Codification P70): $1,850,000 + $70,000 = $1,920,000. The other $40,000 of collectible taxes is a deferred inflow of resources. $1,960,000 is the accrual-basis amount used in the government-wide statements, and $2,000,000 ignores the estimated uncollectible taxes.",
  },
  {
    id: "far-permanent-fund-cemetery",
    blueprint: "I-C-2",
    skill: "Application",
    reference: `${sr}/governmental-accounting`,
    stem: [
      p("A town receives a $1,000,000 gift. The donor requires the town to keep the principal invested permanently and to use the earnings to maintain the town's public cemetery. Which fund should the town use to account for the gift?"),
    ],
    choices: choices(
      "Private-purpose trust fund.",
      "Special revenue fund.",
      "Custodial fund.",
      "Permanent fund.",
    ),
    answer: "D",
    explanation:
      "A permanent fund reports resources legally restricted so that only earnings, not principal, may be used for purposes that support the government's own programs (GASB Statement No. 54). A private-purpose trust fund benefits individuals, private organizations or other governments. A special revenue fund holds restricted revenues that are spent, not a principal to be kept, and a custodial fund holds resources for others outside a trust.",
  },
  {
    id: "far-enterprise-fund-revenue-bonds",
    blueprint: "I-C-2",
    skill: "Application",
    reference: `${sr}/governmental-accounting`,
    stem: [
      p("A city is building a public parking garage. The construction is financed with revenue bonds payable solely from the parking fees the garage will charge the general public. Which fund should the city use to report the garage's operations?"),
    ],
    choices: choices(
      "Enterprise fund.",
      "Internal service fund.",
      "Special revenue fund.",
      "Debt service fund.",
    ),
    answer: "A",
    explanation:
      "An activity must be reported as an enterprise fund if it is financed with debt secured solely by a pledge of the net revenues from its fees and charges (GASB Statement No. 34, paragraph 67). An internal service fund sells to other departments of the government, a special revenue fund accounts for restricted revenues spent on governmental activities, and a debt service fund accumulates resources for general long-term debt, not revenue bonds of an enterprise.",
  },
  {
    id: "far-form-8k-auditor-change",
    blueprint: "I-D",
    skill: "Remembering and Understanding",
    reference: `${sr}/public-company-reporting`,
    stem: [
      p("On April 3, the audit committee of Brightwater Inc., a U.S. registrant that files annual reports on Form 10-K, dismissed its independent registered public accounting firm. How should Brightwater report this event to the SEC?"),
    ],
    choices: choices(
      "In Part II of its next Form 10-Q, filed within 40 or 45 days after the quarter ends.",
      "On Form 8-K, generally filed within four business days after the event.",
      "In Item 8 of its next Form 10-K, in a note to the financial statements.",
      "In Item 7 of its next Form 10-K, as part of management's discussion and analysis.",
    ),
    answer: "B",
    explanation:
      "A change in the registrant's certifying accountant is a triggering event reported on Form 8-K (Item 4.01), generally within four business days. Forms 10-Q and 10-K are periodic reports. Item 8 of Form 10-K holds the financial statements and Item 7 holds MD&A; neither is the vehicle for reporting the change.",
  },
  {
    id: "far-eps-weighted-average-shares",
    blueprint: "I-D",
    skill: "Application",
    reference: `${sr}/public-company-reporting`,
    stem: [
      p("Corwin Corp. had 100,000 shares of common stock outstanding on January 1, Year 1. During Year 1, it had the following share transactions:"),
      ul(
        "April 1: issued 30,000 shares for cash.",
        "July 1: effected a 2-for-1 stock split.",
        "October 1: bought 12,000 shares of treasury stock.",
      ),
      p("What weighted-average number of common shares should Corwin use to compute basic earnings per share for Year 1?"),
    ],
    choices: choices("219,500", "233,000", "242,000", "248,000"),
    answer: "C",
    explanation:
      "A stock split is applied retroactively to all shares outstanding before it, including the April issue (ASC 260-10-55-12): 200,000 x 12/12 + 60,000 x 9/12 - 12,000 x 3/12 = 200,000 + 45,000 - 3,000 = 242,000. 219,500 does not double the April shares, 233,000 deducts the treasury shares for the whole year, and 248,000 is the year-end share count.",
  },
  {
    id: "far-eps-cumulative-preferred",
    blueprint: "I-D",
    skill: "Application",
    reference: `${sr}/public-company-reporting`,
    stem: [
      p("Dunmore Co. reported net income of $900,000 for Year 2. Throughout the year it had 200,000 shares of common stock and 10,000 shares of 6%, $100 par, cumulative, nonconvertible preferred stock outstanding. No dividends were declared in Year 2, and the Year 1 preferred dividends are also in arrears."),
      p("What amount should Dunmore report as basic earnings per share for Year 2?"),
    ],
    choices: choices("$3.90", "$4.00", "$4.20", "$4.50"),
    answer: "C",
    explanation:
      "For cumulative preferred stock, the current year's dividend is deducted whether or not it is declared, and arrears from earlier years are not deducted again (ASC 260-10-45-11): ($900,000 - $60,000) / 200,000 = $4.20. $3.90 also deducts the Year 1 arrears, $4.50 deducts nothing, and $4.00 adds the preferred shares to the denominator.",
  },
  {
    id: "far-diluted-eps-convertible-options",
    blueprint: "I-D",
    skill: "Application",
    reference: `${sr}/public-company-reporting`,
    stem: [
      p("Easton Corp. reported net income of $1,000,000 for Year 1, and its weighted-average common shares outstanding were 400,000. The following were outstanding all year:"),
      ul(
        "6% convertible bonds with a face amount of $2,000,000, issued at par and convertible into 80,000 shares of common stock.",
        "Options to buy 30,000 shares of common stock at $20 per share. The average market price of the stock for Year 1 was $25.",
      ),
      p("Easton's income tax rate is 25%. What amount should Easton report as diluted earnings per share for Year 1?"),
    ],
    choices: choices("$2.14", "$2.24", "$2.30", "$2.50"),
    answer: "B",
    explanation:
      "Treasury stock method: the $600,000 of exercise proceeds buys back 24,000 shares at $25, so the options add 6,000 shares. If-converted method: add back after-tax interest of $120,000 x 75% = $90,000 and 80,000 shares; at $1.125 per share the bonds are dilutive. ($1,000,000 + $90,000) / (400,000 + 6,000 + 80,000) = $2.24. $2.30 adds back pretax interest, $2.14 adds all 30,000 option shares, and $2.50 is basic EPS.",
  },
  {
    id: "far-cash-basis-statement-title",
    blueprint: "I-E",
    skill: "Remembering and Understanding",
    reference: `${sr}/modified-cash-basis`,
    stem: [
      p("A small nonpublic company prepares its financial statements on the cash basis of accounting, a special purpose framework. Which title is most appropriate for the statement that reports its cash inflows and outflows from operations?"),
    ],
    choices: choices(
      "Income statement.",
      "Statement of operations.",
      "Statement of cash receipts and disbursements.",
      "Statement of cash flows.",
    ),
    answer: "C",
    explanation:
      "Statements prepared under a special purpose framework should carry titles that distinguish them from GAAP statements. A cash-basis entity typically presents a statement of cash receipts and disbursements (or of revenues collected and expenses paid). Unmodified titles such as income statement, statement of operations and statement of cash flows suggest GAAP presentation.",
  },
  {
    id: "far-cash-to-accrual-revenue",
    blueprint: "I-E",
    skill: "Application",
    reference: `${sr}/modified-cash-basis`,
    stem: [
      p("Wrenfield LLC keeps its books on the cash basis. During Year 1 it collected $750,000 from customers. Its records also show:"),
      table(
        ["Accounts receivable, January 1, Year 1", "$60,000"],
        ["Accounts receivable, December 31, Year 1", "$85,000"],
        ["Advances from customers, January 1, Year 1", "$20,000"],
        ["Advances from customers, December 31, Year 1", "$12,000"],
      ),
      p("No receivables were written off. What amount of revenue should Wrenfield report for Year 1 under the accrual basis?"),
    ],
    choices: choices("$733,000", "$767,000", "$775,000", "$783,000"),
    answer: "D",
    explanation:
      "Accrual revenue = cash collected + increase in receivables + decrease in customer advances: $750,000 + $25,000 + $8,000 = $783,000. The $8,000 decrease in advances is revenue earned from cash received in an earlier year. $775,000 ignores the advances, $767,000 subtracts their decrease, and $733,000 subtracts the increase in receivables.",
  },
  {
    id: "far-ratio-effect-paying-payables",
    blueprint: "I-F",
    skill: "Application",
    reference: `${sr}/financial-ratio-analysis`,
    stem: [
      p("Just before year-end, Ostby Co. had current assets of $400,000, consisting of cash, receivables and $160,000 of inventory, and current liabilities of $200,000. On December 31, it paid $50,000 of accounts payable in cash."),
      p("What is the effect of the payment on Ostby's current ratio and quick ratio?"),
    ],
    choices: choices(
      "Current ratio decreases; quick ratio decreases.",
      "Current ratio increases; quick ratio decreases.",
      "Current ratio is unchanged; quick ratio increases.",
      "Current ratio increases; quick ratio increases.",
    ),
    answer: "D",
    explanation:
      "Before the payment, the current ratio is $400,000 / $200,000 = 2.0 and the quick ratio is $240,000 / $200,000 = 1.2. After it, they are $350,000 / $150,000 = 2.33 and $190,000 / $150,000 = 1.27. When a ratio is above 1, an equal decrease in the numerator and the denominator raises it, so both ratios increase.",
  },
  {
    id: "far-roe-exceeds-roa",
    blueprint: "I-F",
    skill: "Application",
    reference: `${sr}/financial-ratio-analysis`,
    stem: [
      p("An analyst notes that Pinecrest Co.'s return on equity is much higher than its return on assets. Which of the following most likely explains the difference?"),
    ],
    choices: choices(
      "Pinecrest finances a large share of its assets with liabilities.",
      "Pinecrest's net profit margin is higher than its competitors' margins.",
      "Pinecrest turns over its total assets faster than its competitors do.",
      "Pinecrest holds a large balance of cash and cash equivalents.",
    ),
    answer: "A",
    explanation:
      "Under the DuPont relationship, return on equity equals return on assets times the equity multiplier (average total assets / average equity). The more of its assets an entity finances with debt, the larger the multiplier and the wider the gap. Profit margin and asset turnover are the components of return on assets, so they raise both measures together, and a large cash balance tends to lower both.",
  },
  {
    id: "far-ebitda-comparison-metric",
    blueprint: "I-F",
    skill: "Remembering and Understanding",
    reference: `${sr}/financial-ratio-analysis`,
    stem: [
      p("An analyst wants to compare the operating performance of two manufacturers. One is financed mostly with debt and the other mostly with equity, they depreciate similar equipment over very different lives, and they pay income tax at different rates."),
      p("Which of the following measures best removes the effects of those differences?"),
    ],
    choices: choices(
      "Return on equity.",
      "Net profit margin.",
      "Debt-to-equity ratio.",
      "EBITDA.",
    ),
    answer: "D",
    explanation:
      "EBITDA adds interest, income taxes, depreciation and amortization back to net income, so it strips out the effects of capital structure, tax position and depreciation policy and isolates operating performance. Return on equity and net profit margin are both measured after interest, taxes and depreciation, and the debt-to-equity ratio measures leverage, not operating performance.",
  },
];
