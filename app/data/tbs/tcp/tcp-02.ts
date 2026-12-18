import type { TbsQuestion } from "~/exam/simulation/types";
import {
  ANY_TIMES,
  SCROLL,
  cell,
  decimals,
  exhibit,
  fields,
  grid,
  head,
  num,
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

/* ---- TBS-TCP-00011 ------------------------------------------------------ */

const whitcombe: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00011",
  title: "Gift tax: gift splitting, taxable gifts and Form 709 filing",
  blueprint: "I-C",
  skill: "Application",
  reference: "/tcp/gift-taxation/gift-taxation",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "client-email",
      "Email from Graham Whitcombe",
      fields(
        ["From:", "Graham Whitcombe"],
        ["To:", "Tax senior, Larch & Pomeroy CPAs"],
        ["Sent:", "January 19, 2027"],
        ["Subject:", "Our 2026 gifts"],
      ),
      p("Here is everything Elise and I gave away in 2026. We would like to split our gifts for the year."),
      table(
        ["Date", "Transfer", "Paid by"],
        [
          ["Mar. 3", "Check to our daughter, Nora, for the down payment on her house: $90,000", "Graham"],
          ["Apr. 22", "Check to Nora for her birthday: $24,000", "Elise"],
          [
            "June 10",
            "1,000 shares of Kestrel Instruments common stock to our son, Owen (see the transfer confirmation)",
            "Graham",
          ],
          [
            "Aug. 20",
            "Tuition for our granddaughter, Ivy, for the 2026-2027 school year, paid directly to Linwood College: $48,000",
            "Graham",
          ],
          ["Sept. 1", "Transfer to Elise's own brokerage account: $250,000", "Graham"],
          [
            "Oct. 14",
            "Payment directly to Mercy Valley Hospital for surgery for Elise's nephew, Felix: $7,500",
            "Elise",
          ],
          ["Nov. 27", "Check to Felix: $30,000", "Elise"],
        ],
        { widths: [75, null, 80] },
      ),
      p(
        "We were both U.S. citizens and married to each other all year. We will extend our 2026 Form 1040 again this year, as we usually do. Do we both have to file gift tax returns, and when are they due?",
      ),
      p("Graham"),
    ),
    exhibit(
      "transfer",
      "Stock Transfer Confirmation",
      p("**Harbor Point Securities**\n**Confirmation of transfer between accounts**"),
      fields(
        ["Transfer date:", "June 10, 2026"],
        ["From account:", "Graham Whitcombe, individual"],
        ["To account:", "Owen Whitcombe, individual"],
        ["Security:", "Kestrel Instruments, Inc., common stock (New York Stock Exchange)"],
        ["Shares:", "1,000"],
      ),
      table(
        ["Trading date", "High ($)", "Low ($)", "Close ($)"],
        [
          ["June 9, 2026", "61.40", "58.60", "59.50"],
          ["June 10, 2026", "64.00", "60.00", "63.00"],
        ],
        { align: ["left", "right", "right", "right"] },
      ),
      p("Cost basis carried over to the receiving account: $22,000 (purchased March 2011)."),
    ),
    exhibit(
      "notes",
      "Gift Tax Planning Notes",
      p("**Graham and Elise Whitcombe**\n**Gift tax planning notes, Larch & Pomeroy CPAs**"),
      table(
        ["Item", "Graham", "Elise"],
        [
          ["Taxable gifts reported in earlier years", "$2,000,000 (2019, interests in Whitcombe Timber LLC)", "None"],
          ["Gift tax paid in earlier years", "None", "None"],
          ["Citizenship", "U.S.", "U.S."],
        ],
        { widths: [250, null, 120] },
      ),
      p("Amounts for 2026:"),
      table(
        ["Item", "Amount"],
        [
          ["Annual exclusion, per donee", "$19,000"],
          ["Annual exclusion for gifts to a spouse who is not a U.S. citizen", "$194,000"],
          ["Basic exclusion amount", "$15,000,000"],
        ],
        { widths: [null, 140], align: ["left", "right"] },
      ),
    ),
  ],
  body: [
    p(
      "Graham and Elise Whitcombe, a married couple, are clients of your firm, and you are preparing their gift tax returns for 2026. Both spouses consent to split their 2026 gifts to third parties, and the firm has confirmed that they qualify for the election.",
    ),
    p(
      "**Part 1.** Using the exhibits, enter in column B the taxable gift that Graham reports for 2026 for each donee in rows 2 to 6, after the gift-splitting election. Then complete rows 7 and 8.",
    ),
    ul("Enter whole numbers.", "If there is no taxable gift, enter a zero."),
    grid("taxable-gifts", [560, 250], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Graham's taxable gift to Nora (daughter)"),
        num(
          38000,
          "Gift splitting treats each gift to a third party as made half by each spouse. Nora received $90,000 from Graham and $24,000 from Elise, $114,000 in all, so Graham is treated as giving her $57,000, and $57,000 - $19,000 = $38,000 is taxable. Without the election his taxable gift to Nora would be $71,000.",
        ),
      ],
      [
        cell("Graham's taxable gift to Owen (son)"),
        num(
          12000,
          "Listed stock is valued at the mean of the highest and lowest selling prices on the date of the gift: ($64.00 + $60.00) ÷ 2 = $62, or $62,000 for 1,000 shares. Graham's half is $31,000, and $31,000 - $19,000 = $12,000 is taxable. The $63 close and Graham's $22,000 basis do not set the value.",
        ),
      ],
      [
        cell("Graham's taxable gift to Felix (Elise's nephew)"),
        num(
          0,
          "Elise's $30,000 check to Felix is split, so Graham is treated as giving Felix $15,000, within the $19,000 exclusion. The $7,500 Elise paid directly to the hospital for Felix's surgery is not a gift at all.",
        ),
      ],
      [
        cell("Graham's taxable gift to Ivy (granddaughter)"),
        num(
          0,
          "Tuition paid directly to an educational institution is not a gift (§2503(e)), however large, so the $48,000 is left out of the computation and uses none of Ivy's exclusion.",
        ),
      ],
      [
        cell("Graham's taxable gift to Elise (spouse)"),
        num(
          0,
          "Gift splitting does not reach gifts between the spouses. Graham's $250,000 transfer to Elise, a U.S. citizen, is reduced by the $19,000 annual exclusion and by the unlimited marital deduction for the other $231,000, leaving no taxable gift.",
        ),
      ],
      [
        cell("Elise's total taxable gifts for 2026"),
        num(
          50000,
          "Elise reports the other half of each split gift: $38,000 for Nora, $12,000 for Owen and $0 for Felix, $50,000 in all, the same as Graham. Without the election Graham would report $114,000 and Elise $16,000 ($5,000 for Nora and $11,000 for Felix).",
        ),
      ],
      [
        cell("Graham's basic exclusion amount remaining after his 2026 gifts"),
        num(
          12950000,
          "The gift tax is cumulative. Graham's taxable gifts are $2,000,000 from 2019 and $50,000 for 2026, so $15,000,000 - $2,050,000 = $12,950,000 of his basic exclusion amount remains. The unified credit covers his 2026 gifts, so no gift tax is due.",
        ),
      ],
    ]),
    p("**Part 2.** Answer Graham's questions about filing. For each question in column A, select the best answer in column B."),
    grid("filing", [400, 410], [
      [head("Question"), head("Answer")],
      [
        cell("Who must file Form 709 for 2026?"),
        pick(
          ["Graham only", "Elise only", "Both Graham and Elise", "Neither, because no gift tax is due"],
          "Both Graham and Elise",
          "After splitting, each spouse is treated as giving Nora $57,000 and Owen $31,000, more than the $19,000 exclusion, so each has taxable gifts and must file a Form 709 of his or her own, on which the split is also elected. A return is required whether or not any tax is due.",
        ),
      ],
      [
        cell("When are the 2026 returns due, without an extension?"),
        pick(
          ["December 31, 2026", "March 15, 2027", "April 15, 2027", "October 15, 2027"],
          "April 15, 2027",
          "Form 709 is due April 15 of the year after the gifts are made, the same day as the donor's individual income tax return.",
        ),
      ],
      [
        cell("What is the effect of extending the couple's 2026 Form 1040?"),
        pick(
          [
            "It extends the time to file Forms 709 to October 15, 2027",
            "It extends the time to file Forms 709 and to pay any gift tax to October 15, 2027",
            "It has no effect on Forms 709, which need a separate extension request",
            "It extends the time to file Forms 709 to June 15, 2027",
          ],
          "It extends the time to file Forms 709 to October 15, 2027",
          "An extension of time to file a calendar-year income tax return also extends the time to file Form 709 for that year, to October 15. Neither kind of extension extends the time to pay gift tax, though the Whitcombes owe none.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-TCP-00012 ------------------------------------------------------ */

const pruett: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00012",
  title: "Gift planning: basis of gifted property and choosing the asset to give",
  blueprint: "I-C",
  skill: "Application",
  reference: "/tcp/gift-taxation/gift-taxation",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "meeting",
      "Memo from Engagement Manager",
      fields(
        ["To:", "Tax senior"],
        ["From:", "Engagement manager"],
        ["Date:", "December 2, 2026"],
        ["Subject:", "Walter Pruett, year-end gift planning"],
      ),
      p(
        "Walter Pruett, 74, a widower and U.S. citizen, met with us on December 1. His estate is projected at $38,000,000, well above the basic exclusion amount, and he wants to give his daughter, Renata, one of the assets on the attached schedule before year end, choosing the one that will cut the estate tax at his death the most. He has made no other gifts to Renata in 2026.",
      ),
      p(
        "Walter's cumulative taxable gifts through 2025 are $14,200,000. Any one of the scheduled assets, given in 2026, would be a taxable gift of $581,000 after the $19,000 annual exclusion, and his remaining unified credit would cover it, so no gift tax would be due. Assume an estate tax rate of 40% on amounts above the exclusion.",
      ),
      p(
        "Walter's son, Dexter, also asked about the farmland Walter gave him in 2025 (see the summary of the 2025 return). Dexter plans to sell it in 2026.",
      ),
      p("Walter is in the 37% income tax bracket and does not need the income from any of the scheduled assets."),
    ),
    exhibit(
      "assets",
      "Schedule of Assets Under Consideration",
      p("**Walter Pruett**\n**Assets under consideration for a 2026 gift to Renata Pruett**"),
      table(
        ["Asset", "FMV, Dec. 1, 2026 ($)", "Walter's adjusted basis ($)", "Adviser's 10-year outlook"],
        [
          ["6,000 shares of Larkfield Robotics, Inc. (listed)", "600,000", "120,000", "Expected to rise 80%"],
          ["Ashby County general obligation bonds, 3.8%, due 2034", "600,000", "600,000", "Expected to hold their value"],
          ["10,000 shares of Corvane Energy Corp. (listed)", "600,000", "900,000", "Expected to rise 5%"],
          ["Commercial lot, Route 9, Fairmont", "600,000", "450,000", "Expected to double after rezoning"],
        ],
        { widths: [null, 120, 130, 170], align: ["left", "right", "right", "left"] },
      ),
      p(
        "Values of the listed shares are the means of their high and low prices on December 1; the lot's value is from a qualified appraisal.",
      ),
    ),
    exhibit(
      "return-2025",
      "Summary of 2025 Gift Tax Return",
      p("**Walter Pruett**\n**Form 709 for 2025, summary of the gift to Dexter Pruett**"),
      table(
        ["Item", "Amount ($)"],
        [
          ["Farmland in Clay County, given May 6, 2025: fair market value", "1,019,000"],
          ["Walter's adjusted basis in the farmland", "319,000"],
          ["Annual exclusion", "(19,000)"],
          ["Taxable gift", "1,000,000"],
          ["Taxable gifts of earlier years", "13,200,000"],
          ["Gift tax paid on this gift", "84,000"],
        ],
        { widths: [null, 140], align: ["left", "right"] },
      ),
      p(
        "This was Walter's only gift to Dexter in 2025. Dexter has made no improvements to the farmland and has taken no depreciation on it.",
      ),
    ),
  ],
  body: [
    p(
      "Your firm advises Walter Pruett on income and gift tax planning, and your engagement manager has asked you to analyze the gifts described in the exhibits. Assume that each asset keeps the value and basis shown until it is sold, unless an item below says otherwise.",
    ),
    p(
      "**Part 1.** Dexter plans to sell the Clay County farmland in 2026 for $1,100,000. Enter the amounts below. Enter whole numbers.",
    ),
    grid("dexter", [560, 250], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Dexter's basis in the farmland"),
        num(
          377800,
          "A donee's basis is the donor's basis increased by the part of the gift tax paid that is attributable to the net appreciation: $84,000 × ($1,019,000 - $319,000) ÷ $1,000,000 = $58,800. The fraction uses the amount of the gift after the annual exclusion. Basis is $319,000 + $58,800 = $377,800; adding all $84,000 would overstate it.",
        ),
      ],
      [
        cell("Dexter's recognized gain on the sale"),
        num(
          722200,
          "$1,100,000 - $377,800 = $722,200. The land's value at the date of the gift is not Dexter's basis: a donee of appreciated property takes the donor's carryover basis, adjusted for gift tax.",
        ),
      ],
    ]),
    p(
      "**Part 2.** Walter is also considering giving Renata the Corvane Energy shares. Assume he gives them to her in December 2026. Enter the amounts below. Enter whole numbers, and enter a zero if there is no gain or loss.",
    ),
    grid("corvane", [560, 250], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Renata's basis in the shares for computing gain"),
        num(
          900000,
          "For gain, a donee takes the donor's basis, $900,000. No gift tax is paid and the shares have no net appreciation, so nothing is added.",
        ),
      ],
      [
        cell("Renata's basis in the shares for computing loss"),
        num(
          600000,
          "When the value at the date of the gift is below the donor's basis, the donee uses that lower value, $600,000, to compute a loss. The $300,000 decline in Walter's hands can never be deducted by Renata.",
        ),
      ],
      [
        cell("Renata's recognized gain or loss if she sells the shares in 2027 for $700,000"),
        num(
          0,
          "A price of $700,000 is above the $600,000 basis for loss and below the $900,000 basis for gain. Measured with the gain basis there is no gain, and measured with the loss basis there is no loss, so Renata recognizes neither.",
        ),
      ],
    ]),
    p("**Part 3.** For each question in column A, select the best answer in column B."),
    grid("choice", [330, 480], [
      [head("Question"), head("Answer")],
      [
        cell("Which asset should Walter give to remove the most expected appreciation from his estate?"),
        pick(
          [
            "The Larkfield Robotics shares",
            "The Ashby County bonds",
            "The Corvane Energy shares",
            "The commercial lot",
          ],
          "The commercial lot",
          "A gift is valued when made, so each asset uses the same $581,000 of exclusion. What leaves the estate is the growth after the gift: $600,000 for the lot, $480,000 for the Larkfield shares, $30,000 for the Corvane shares and nothing for the bonds. The lot also carries only $150,000 of built-in gain, against $480,000 for the Larkfield shares.",
        ),
      ],
      [
        cell("What should Walter do with the Corvane Energy shares?"),
        pick(
          [
            "Give them to Renata, who can deduct the full $300,000 decline when she sells them",
            "Sell them, recognize the $300,000 capital loss himself, and give Renata the cash",
            "Keep them until his death, when Renata's basis will be his $900,000 basis",
            "Give them to a public charity and deduct their $900,000 basis",
          ],
          "Sell them, recognize the $300,000 capital loss himself, and give Renata the cash",
          "Giving loss property wastes the loss, because Renata's basis for a loss is the $600,000 value. Selling lets Walter recognize the loss himself, to offset his capital gains and up to $3,000 a year of ordinary income, with any rest carried forward. A charitable gift of the shares is deductible only at their $600,000 value, and at death their basis would become their value, not $900,000.",
        ),
      ],
    ]),
    p(
      "**Part 4.** Assume Walter gives Renata the commercial lot in December 2026 and it doubles in value by 2036, as the adviser expects. Enter the amounts below. Enter whole numbers.",
    ),
    grid("lot", [560, 250], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Estate tax the gift saves on the lot's appreciation after the date of the gift"),
        num(
          240000,
          "Kept until death, the lot would be in Walter's estate at $1,200,000. Given now, it enters the estate tax computation only as an adjusted taxable gift at its date-of-gift value, so the $600,000 of later growth escapes estate tax: 40% × $600,000 = $240,000.",
        ),
      ],
      [
        cell("Renata's recognized gain if she sells the lot in 2036 for $1,200,000"),
        num(
          750000,
          "As a donee, Renata takes Walter's $450,000 carryover basis, with no increase because no gift tax is paid: $1,200,000 - $450,000 = $750,000. Had she inherited the lot at Walter's death when it was worth $1,200,000, her basis would step up to that value and the sale would produce no gain. That income tax cost is the trade-off for the estate tax saved.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-TCP-00013 ------------------------------------------------------ */

const lindqvist: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00013",
  title: "Gifts to trusts and 529 plans: present and future interests",
  blueprint: "I-C",
  skill: "Application",
  reference: "/tcp/gift-taxation/gift-taxation",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "client-email",
      "Email from Beatrice Lindqvist",
      fields(
        ["From:", "Beatrice Lindqvist"],
        ["To:", "Engagement partner"],
        ["Sent:", "January 8, 2027"],
        ["Subject:", "My 2026 gifts"],
      ),
      p("As you asked, here is the list of what I gave last year. I am a widow, so there is no one to split gifts with."),
      table(
        ["Date", "Transfer", "Amount ($)"],
        [
          ["Jan. 12", "Contribution to a 529 plan account for my grandson Theo, age 8 (I am the account owner)", "95,000"],
          ["Feb. 3", "Contribution to a 529 plan account for my granddaughter Mia, age 3 (I am the account owner)", "120,000"],
          ["May 18", "Birthday check to Theo", "10,000"],
          ["June 30", "Transfer to the Leo Lindqvist Trust for my grandson Leo, age 15", "40,000"],
          ["July 15", "Transfer to the Petra Sund Trust for my niece Petra, age 30", "60,000"],
          ["Sept. 9", "Transfer to the Anders Sund Trust for my nephew Anders, age 27", "30,000"],
        ],
        { widths: [75, null, 110], align: ["left", "left", "right"] },
      ),
      p(
        "I want to use the five-year election for both 529 accounts. Mia's parents also put $200 a month into her account. Each trust is irrevocable, and I kept no powers over any of them.",
      ),
    ),
    exhibit(
      "trusts",
      "Trust Agreement Excerpts",
      table(
        ["Trust", "Terms"],
        [
          [
            "Leo Lindqvist Trust",
            "The trustee may distribute income and principal to or for Leo at any time before he reaches age 21. Any property left when Leo reaches 21 is distributed to him outright. If Leo dies before 21, the property passes to his estate.",
          ],
          [
            "Petra Sund Trust",
            "All income is accumulated until Petra reaches age 40, when the trust property is distributed to her. Petra has no right to withdraw income or principal before then.",
          ],
          [
            "Anders Sund Trust",
            "Within 30 days after receiving written notice of a contribution, Anders may withdraw from it an amount up to the lesser of the contribution or the federal gift tax annual exclusion for that year. The trustee sent notice of the September 9, 2026, contribution on September 10. Anders did not exercise the right, and it lapsed.",
          ],
        ],
        { widths: [170, null] },
      ),
    ),
    exhibit(
      "amounts",
      "Gift Tax Amounts and History",
      table(
        ["Item", "Amount"],
        [
          ["Annual exclusion for 2026, per donee", "$19,000"],
          ["Largest part of a 529 contribution that may be spread over five years (5 × $19,000)", "$95,000"],
          ["Basic exclusion amount for 2026", "$15,000,000"],
          ["Beatrice's taxable gifts in earlier years (no gift tax paid)", "$600,000"],
        ],
        { widths: [null, 140], align: ["left", "right"] },
      ),
    ),
  ],
  body: [
    p(
      "Beatrice Lindqvist, a widow and U.S. citizen, made the transfers described in the exhibits in 2026. A staff accountant has drafted the memo below for the client file, and you have been asked to review it before the firm prepares Beatrice's 2026 gift tax return.",
    ),
    p(
      "To revise the memo, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].",
    ),
    review(
      "memo",
      rfields(
        ["To:", "Client file, Beatrice Lindqvist"],
        ["From:", "Staff accountant"],
        ["Date:", "January 20, 2027"],
        ["Subject:", "2026 gifts (DRAFT)"],
      ),
      rp(
        "**529 plan contributions.** ",
        segment(
          "completed",
          "Each contribution to a 529 plan is a completed gift of a present interest, even though Beatrice, as owner of the accounts, may change the beneficiary or withdraw the money.",
          [
            "Each contribution to a 529 plan is an incomplete gift, because Beatrice, as owner of the accounts, may withdraw the money; it becomes a gift only when the plan pays a beneficiary's expenses.",
            "Each contribution to a 529 plan is a gift of a future interest, because the beneficiary cannot use the money until he or she enrolls in college.",
          ],
          "original",
          "Section 529 treats a contribution as a completed gift of a present interest to the beneficiary, so it qualifies for the annual exclusion, even though the account owner keeps control of the account. The passage is right as written.",
        ),
        " ",
        segment(
          "mia",
          "Because Beatrice elects to spread the contributions over five years, the full $120,000 for Mia is treated as given ratably, $24,000 in each of 2026 through 2030, and $5,000 of each year's gift is taxable.",
          [
            "The five-year election covers only $95,000 (5 × $19,000) of the contribution for Mia. The other $25,000 is a gift in 2026, so Beatrice is treated as giving Mia $44,000 in 2026, of which $25,000 is taxable, and $19,000 in each of 2027 through 2030.",
            "The five-year election is not available for Mia's account, because the contribution exceeds $95,000, so the whole $120,000 is a 2026 gift, of which $101,000 is taxable.",
          ],
          "The five-year election covers only $95,000 (5 × $19,000) of the contribution for Mia. The other $25,000 is a gift in 2026, so Beatrice is treated as giving Mia $44,000 in 2026, of which $25,000 is taxable, and $19,000 in each of 2027 through 2030.",
          "The election applies only to the part of a contribution that does not exceed five times the annual exclusion, $95,000 for 2026. The $25,000 excess is a gift in the year of the contribution, so the 2026 gift to Mia is $19,000 + $25,000 = $44,000, and $25,000 is taxable after her exclusion.",
        ),
        " ",
        segment(
          "theo",
          "The election uses Theo's entire 2026 exclusion, so the $10,000 birthday check to Theo is fully taxable.",
          [
            "The $10,000 birthday check to Theo is less than the $19,000 annual exclusion, so it is not taxable.",
            "Because the election spreads $95,000 over five years, Theo has $95,000 of exclusion available for 2026, so the birthday check is not taxable.",
          ],
          "original",
          "The election treats $19,000 of Theo's contribution as a gift in each of 2026 through 2030, which uses his whole $19,000 exclusion for 2026. Nothing is left for the birthday check, so all $10,000 is taxable. The passage is right as written.",
        ),
        " ",
        segment(
          "deduction",
          "Beatrice may also deduct the 529 contributions, up to $10,000 a year, on her 2026 federal income tax return.",
          [
            "Beatrice may also deduct the 529 contributions as charitable contributions on her 2026 federal income tax return.",
            "Beatrice may also deduct the 529 contributions on her 2026 federal income tax return, but only for the year in which she makes the five-year election.",
          ],
          "delete",
          "Contributions to a 529 plan are not deductible for federal income tax purposes in any amount (some states allow a deduction). Every version of the sentence is wrong, so it should be deleted.",
        ),
      ),
      rp(
        "**Gifts in trust.** ",
        segment(
          "leo",
          "The trust for Leo is a future interest, because Leo cannot control the property until he reaches 21, so the entire $40,000 is taxable.",
          [
            "The trust for Leo meets the requirements of §2503(c): the trustee may spend the property for Leo before he reaches 21, and what is left passes to him at 21, or to his estate if he dies sooner. The gift is a present interest, and $21,000 is taxable.",
            "The trust for Leo is a present interest only to the extent of the income it earns in 2026, and the rest of the $40,000 is taxable.",
          ],
          "The trust for Leo meets the requirements of §2503(c): the trustee may spend the property for Leo before he reaches 21, and what is left passes to him at 21, or to his estate if he dies sooner. The gift is a present interest, and $21,000 is taxable.",
          "A gift in trust for a minor is a present interest under §2503(c) if the property and its income may be spent for the minor before 21, what is left passes to the minor at 21, and it goes to the minor's estate on an earlier death. Leo's trust meets each test, so the exclusion applies: $40,000 - $19,000 = $21,000.",
        ),
        " ",
        segment(
          "petra",
          "The trust for Petra accumulates its income until she reaches 40 and gives her no right of withdrawal, so the $60,000 is a future interest, and none of it qualifies for the annual exclusion.",
          [
            "Petra is an adult, so the $60,000 qualifies for the annual exclusion, and $41,000 is taxable.",
            "The transfer to Petra's trust is not a completed gift until the trust distributes the property to her at 40.",
          ],
          "original",
          "Petra has no right to use, possess or enjoy the property until she reaches 40, so the gift is a future interest, which gets no annual exclusion; her age does not matter. The trust is irrevocable and Beatrice kept no powers, so the gift is complete now. The passage is right as written.",
        ),
        " ",
        segment(
          "anders",
          "Anders did not exercise his withdrawal right before it lapsed, so the $30,000 is a future interest, and all of it is taxable.",
          [
            "Anders's right to withdraw up to the annual exclusion makes $19,000 of the gift a present interest, whether or not he exercised it, so $11,000 is taxable.",
            "Anders's right to withdraw makes the entire $30,000 a present interest, so none of it is taxable.",
          ],
          "Anders's right to withdraw up to the annual exclusion makes $19,000 of the gift a present interest, whether or not he exercised it, so $11,000 is taxable.",
          "A beneficiary's right to withdraw a contribution (a Crummey power) makes the gift a present interest to the extent of the amount he could withdraw, here $19,000, and letting the right lapse does not change that. The rest is a future interest: $30,000 - $19,000 = $11,000 is taxable.",
        ),
      ),
      rp(
        "**Totals and filing.** ",
        segment(
          "total",
          "Beatrice's taxable gifts for 2026 total $145,000, which her unified credit shelters, so no gift tax is due.",
          [
            "Beatrice's taxable gifts for 2026 total $127,000, which her unified credit shelters, so no gift tax is due.",
            "Beatrice's taxable gifts for 2026 total $127,000, on which gift tax of $50,800 is due at 40%.",
            "Beatrice's taxable gifts for 2026 total $107,000, which her unified credit shelters, so no gift tax is due.",
          ],
          "Beatrice's taxable gifts for 2026 total $127,000, which her unified credit shelters, so no gift tax is due.",
          "Corrected, the taxable gifts are Theo $10,000, Mia $25,000, Leo $21,000, Petra $60,000 and Anders $11,000, a total of $127,000. With $600,000 of earlier taxable gifts, Beatrice's cumulative gifts are far below the $15,000,000 basic exclusion amount, so the unified credit covers the tax. A total of $107,000 would wrongly spread all $120,000 for Mia over five years, leaving only $5,000 of her gift taxable.",
        ),
        " ",
        segment(
          "filing",
          "Because no gift tax is due, Beatrice does not need to file Form 709 for 2026.",
          [
            "Beatrice must file Form 709 for 2026: she made gifts above the annual exclusion and gifts of future interests, and the five-year election for the 529 contributions is made on that return.",
            "Beatrice must file Form 709 for 2026 only because of the gift to Petra's trust; her other gifts are covered by exclusions.",
          ],
          "Beatrice must file Form 709 for 2026: she made gifts above the annual exclusion and gifts of future interests, and the five-year election for the 529 contributions is made on that return.",
          "A return is required for a year in which gifts to any donee exceed the annual exclusion or include a future interest, whether or not tax is due, and the five-year 529 election is made on Form 709. Beatrice meets every one of these tests, not only for Petra's trust.",
        ),
      ),
    ),
  ],
};

/* ---- TBS-TCP-00014 ------------------------------------------------------ */

const ashworth: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00014",
  title: "Personal financial planning: emergency fund, insurance and retirement savings",
  blueprint: "I-D",
  skill: "Application",
  reference: "/tcp/personal-financial-planning/personal-financial-planning",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "client-data",
      "Client Data Summary",
      p("**Daniel and Mireille Ashworth**\n**Client data summary, October 2026**"),
      table(
        ["Household member", "Age", "Details"],
        [
          ["Daniel", "38", "Operations manager, Halvard Freight Inc.; salary $140,000"],
          ["Mireille", "36", "Part-time graphic designer employed by a design studio; salary $60,000"],
          ["Clara", "7", "Daughter"],
          ["Simon", "4", "Son"],
        ],
        { widths: [150, 60, null] },
      ),
      table(
        ["Monthly spending", "Type", "Amount ($)"],
        [
          ["Mortgage payment", "Essential", "2,400"],
          ["Utilities", "Essential", "450"],
          ["Groceries", "Essential", "1,100"],
          ["Insurance premiums (home, auto and umbrella)", "Essential", "500"],
          ["Car loan payment", "Essential", "550"],
          ["Child care", "Essential", "1,000"],
          ["Dining and entertainment", "Discretionary", "900"],
          ["Travel", "Discretionary", "600"],
        ],
        { widths: [null, 130, 110], align: ["left", "left", "right"] },
      ),
      table(
        ["Assets and debts", "Amount ($)"],
        [
          ["Checking account", "9,000"],
          ["High-yield savings account", "15,000"],
          ["Brokerage account (stock index funds)", "40,000"],
          ["Daniel's 401(k) account", "110,000"],
          ["Home, market value", "480,000"],
          ["Mortgage balance", "(310,000)"],
          ["Car loan balance", "(14,000)"],
        ],
        { widths: [null, 130], align: ["left", "right"] },
      ),
      ul(
        "Insurance in force: group term life on Daniel through Halvard, 2 × salary ($280,000); no individual life policies; Mireille has no life insurance. Homeowners and auto policies and a $1,000,000 umbrella liability policy.",
        "Goal: an education fund of $150,000 for the two children.",
        "Taxes: the Ashworths file jointly, and their marginal rate for 2026 is 24%. Daniel expects a 22% marginal rate in retirement.",
      ),
    ),
    exhibit(
      "guidelines",
      "Firm Planning Guidelines",
      p("**Personal financial planning practice**\n**Guidelines for client recommendations**"),
      ul(
        "**Emergency fund.** Keep cash reserves equal to six months of essential expenses. Count only checking, savings and money market balances. Essential expenses exclude dining, entertainment and travel.",
        "**Life insurance on a parent.** Additional coverage needed = $20,000 for final expenses + the mortgage balance + the family's education fund goal + 70% of the insured parent's salary × the number of years until the youngest child turns 18 (18 minus the child's current age), minus life insurance already in force on that parent and minus balances in nonretirement investment accounts. Do not discount, and do not count cash reserves or retirement accounts.",
        "**Retirement savings.** Defer at least enough to receive the full employer match before saving anywhere else. Compare pretax and Roth deferrals on an after-tax basis, assuming the investments triple before withdrawal, using the client's current marginal rate and the rate expected in retirement.",
      ),
    ),
    exhibit(
      "benefits",
      "Halvard Freight Benefits Summary",
      p("**Halvard Freight Inc.**\n**Summary of employee benefits, 2026**"),
      table(
        ["Benefit", "Terms"],
        [
          [
            "401(k) plan",
            "Traditional (pretax) and Roth deferrals are allowed. Halvard matches 100% of deferrals, traditional or Roth, up to 4% of salary, and the match vests immediately. Daniel now defers 2% of salary as traditional deferrals.",
          ],
          [
            "Long-term disability",
            "Pays 60% of base salary after a 90-day waiting period, to age 65. At enrollment each employee chooses how the premium is paid: (A) Halvard pays it, and it is not included in the employee's wages; (B) the employee pays it through after-tax payroll deductions; or (C) the employee pays it with pretax salary through Halvard's cafeteria plan. The employee's cost under B or C is $62 a month.",
          ],
          ["Group term life", "2 × salary, paid by Halvard."],
        ],
        { widths: [170, null] },
      ),
    ),
  ],
  body: [
    p(
      "Daniel and Mireille Ashworth have engaged your firm's personal financial planning practice. Using the exhibits, complete the parts of the planning analysis below. Apply the firm's guidelines as written.",
    ),
    p("**Part 1.** Enter the amounts below for the emergency fund, life insurance and disability analysis. Enter whole numbers."),
    grid("amounts", [560, 250], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Additional cash the Ashworths need to meet the emergency fund guideline"),
        num(
          12000,
          "Essential expenses are $2,400 + $450 + $1,100 + $500 + $550 + $1,000 = $6,000 a month, so the target is 6 × $6,000 = $36,000. Only checking ($9,000) and savings ($15,000) count, $24,000 in all, leaving $12,000 to add. The brokerage and 401(k) balances are not cash reserves, and counting dining and travel would wrongly raise the target to $45,000.",
        ),
      ],
      [
        cell("Additional life insurance coverage needed on Daniel's life"),
        num(
          1532000,
          "Simon, the youngest, turns 18 in 14 years. $20,000 + $310,000 + $150,000 + 70% × $140,000 × 14 ($1,372,000) = $1,852,000, minus the $280,000 group term policy and the $40,000 brokerage account: $1,532,000. The 401(k) and the cash reserves are not counted.",
        ),
      ],
      [
        cell(
          "Amount of a full year of disability benefits that Daniel would include in gross income if he chooses premium arrangement C",
        ),
        num(
          84000,
          "Premiums paid with pretax salary through a cafeteria plan are treated as paid by the employer, so benefits from them are taxable: 60% × $140,000 = $84,000 a year. Under arrangement B, paid with after-tax dollars, the same benefits would be tax-free.",
        ),
      ],
    ]),
    p("**Part 2.** For each question in column A, select the best answer in column B."),
    grid("choices", [330, 480], [
      [head("Question"), head("Answer")],
      [
        cell("Which kind of policy best fits the additional coverage Daniel needs?"),
        pick(
          [
            "20-year level term life insurance",
            "Whole life insurance",
            "Variable universal life insurance",
            "A single-premium deferred annuity",
          ],
          "20-year level term life insurance",
          "The need is large and temporary: it shrinks as the children grow up and the mortgage is paid down. Term coverage buys the most death benefit for each premium dollar and has no cash value the family needs. Whole and universal life build cash value at a much higher premium, and an annuity pays during life rather than at death. The death benefit of any of the policies would be free of income tax under §101(a).",
        ),
      ],
      [
        cell("Which premium arrangement would make Daniel's disability benefits tax-free?"),
        pick(
          [
            "Arrangement A: Halvard pays the premium",
            "Arrangement B: Daniel pays through after-tax payroll deductions",
            "Arrangement C: Daniel pays with pretax salary through the cafeteria plan",
            "Any of the three, because disability benefits are always excluded from income",
          ],
          "Arrangement B: Daniel pays through after-tax payroll deductions",
          "Disability benefits are tax-free only to the extent they come from premiums the employee paid with after-tax dollars. Under A the employer pays, and under C the pretax premiums count as paid by the employer, so the benefits would be taxable. Paying $62 a month after tax gives up a small exclusion now for tax-free benefits later.",
        ),
      ],
    ]),
    p(
      "**Part 3.** Daniel will raise his 401(k) deferrals and wants to know how to direct them. Enter the amounts below, using the firm's retirement savings guideline. Enter whole numbers.",
    ),
    grid("retirement", [560, 250], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Additional employer match for a full year if Daniel raises his deferrals from 2% to 4% of salary"),
        num(
          2800,
          "Halvard matches deferrals dollar for dollar up to 4% of salary. Moving from 2% to 4% adds 2% × $140,000 = $2,800 of match a year, an immediate 100% return, which the guideline says to capture before saving anywhere else.",
        ),
      ],
      [
        cell("After-tax amount at withdrawal from $8,000 of salary deferred as traditional (pretax) deferrals"),
        num(
          18720,
          "The full $8,000 is invested and triples to $24,000. Withdrawals are taxed at the 22% retirement rate: $24,000 × (1 - 22%) = $18,720.",
        ),
      ],
      [
        cell("After-tax amount at withdrawal from $8,000 of salary deferred as Roth deferrals"),
        num(
          18240,
          "Roth deferrals come from after-tax salary: $8,000 × (1 - 24%) = $6,080 is invested and triples to $18,240, which comes out tax-free in a qualified distribution.",
        ),
      ],
    ]),
    p("Based on your comparison, select the recommendation in column B."),
    grid("recommendation", [330, 480], [
      [head("Question"), head("Recommendation")],
      [
        cell("How should Daniel direct the additional deferrals?"),
        pick(
          [
            "As traditional deferrals, because his marginal rate in retirement is expected to be lower than today",
            "As Roth deferrals, because qualified withdrawals are tax-free",
            "Either way, because the two give the same after-tax amount",
            "As traditional deferrals, because Halvard matches only traditional deferrals",
          ],
          "As traditional deferrals, because his marginal rate in retirement is expected to be lower than today",
          "A pretax deferral wins when the rate at withdrawal is lower than the rate today: Daniel deducts at 24% and pays at 22%, so the traditional account leaves $18,720 against $18,240. The two would come out equal only if the rates were the same. Halvard matches Roth deferrals too, so the match does not decide it.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-TCP-00015 ------------------------------------------------------ */

const fennimore: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00015",
  title: "C corporation: NOL and capital loss carryovers in a draft return",
  blueprint: "II-A-1",
  skill: "Application",
  reference: "/tcp/entity-tax-compliance/c-corporations",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "draft",
      "Draft Taxable Income Computation",
      p("**Fennimore Tool Corp.**\n**Draft computation of taxable income, year ended December 31, 2026**\nPrepared by staff accountant"),
      table(
        ["Line", "Amount ($)"],
        [
          ["Income from operations (sales less cost of sales and operating expenses)", "606,000"],
          ["Dividends received from Calder Steel Corp.", "40,000"],
          ["Dividends-received deduction (50%)", "(20,000)"],
          ["Net capital gain (loss) after carryovers", "(33,000)"],
          ["Taxable income before NOL deduction", "593,000"],
          ["NOL deduction (80% × $593,000)", "(474,400)"],
          ["Taxable income", "118,600"],
          ["Federal income tax at 21%", "24,906"],
        ],
        { widths: [null, 130], align: ["left", "right"] },
      ),
      p("Staff notes:"),
      ul(
        "Capital: 2026 net capital gain of $42,000, less the carryovers from 2021 ($45,000) and 2024 ($30,000). All capital loss carryovers are used up in 2026.",
        "NOL carryforward to 2027: $600,000 - $474,400 = $125,600.",
      ),
    ),
    exhibit(
      "carryovers",
      "Loss Carryover Schedule",
      p("**Fennimore Tool Corp.**\n**Loss carryovers from prior returns**"),
      table(
        ["Year arising", "Item", "Amount ($)", "Used before 2026 ($)", "Unused at Jan. 1, 2026 ($)"],
        [
          ["2021", "Net capital loss", "45,000", "0", "45,000"],
          ["2023", "Net operating loss", "500,000", "200,000 (2025)", "300,000"],
          ["2024", "Net operating loss", "300,000", "0", "300,000"],
          ["2024", "Net capital loss", "30,000", "0", "30,000"],
        ],
        { widths: [100, null, 110, 140, 150], align: ["left", "left", "right", "right", "right"] },
      ),
      p(
        "Fennimore had no capital gains from 2018 through 2025. Its 2025 taxable income before the NOL deduction was $250,000. It has had no ownership change in the last three years.",
      ),
    ),
    exhibit(
      "details",
      "Supporting Details for 2026",
      table(
        ["Item", "Detail"],
        [
          ["Calder Steel Corp.", "A domestic corporation. Fennimore has owned 25% of its stock since 2019."],
          ["Brightwater Holdings stock", "Investment held since 2018, sold in April 2026: long-term capital gain of $50,000."],
          ["Northgate bond fund shares", "Held 5 months, sold in September 2026: short-term capital loss of $8,000."],
          ["Estimated tax", "Fennimore paid $30,000 of estimated tax for 2026."],
          ["Financial statements", "Income before income taxes per the audited statements: $648,000."],
        ],
        { widths: [190, null] },
      ),
    ),
  ],
  body: [
    p(
      "Fennimore Tool Corp., a calendar-year C corporation, manufactures machine tools. A staff accountant prepared the draft computation of 2026 taxable income shown in the exhibits, and you are reviewing it against the carryover schedule and the supporting details.",
    ),
    p(
      "**Part 1.** Enter in column B the correct amount for each item in column A. Enter whole numbers. If the correct amount is nil, enter a zero.",
    ),
    grid("corrected", [560, 250], [
      [head("Item"), head("Correct amount ($)")],
      [
        cell("Net capital gain included in 2026 taxable income"),
        num(
          0,
          "A corporation's capital losses offset only capital gains. The 2026 net capital gain is $50,000 - $8,000 = $42,000, and carryovers are used oldest first: the 2021 loss absorbs all $42,000. Carryovers can never produce a deductible net capital loss, so the draft's $(33,000) is wrong.",
        ),
      ],
      [
        cell("Dividends-received deduction"),
        num(
          26000,
          "Fennimore owns 25% of Calder, at least 20% but less than 80%, so the DRD is 65%, not 50%: 65% × $40,000 = $26,000. The taxable income limit, 65% × $646,000, does not cut it back.",
        ),
      ],
      [
        cell("Taxable income before the NOL deduction"),
        num(
          620000,
          "$606,000 of operating income + $40,000 of dividends - $26,000 DRD + $0 of net capital gain = $620,000.",
        ),
      ],
      [
        cell("NOL deduction"),
        num(
          496000,
          "NOLs arising after 2017 can offset only 80% of taxable income before the NOL deduction: 80% × $620,000 = $496,000, less than the $600,000 available. The 2023 NOL is used first ($300,000), then $196,000 of the 2024 NOL.",
        ),
      ],
      [
        cell("Federal income tax at 21%"),
        num(
          26040,
          "Taxable income is $620,000 - $496,000 = $124,000, and 21% × $124,000 = $26,040. At least 20% of pre-NOL income stays taxable while post-2017 NOLs remain.",
        ),
      ],
      [
        cell("NOL carryforward to 2027"),
        num(
          104000,
          "$300,000 + $300,000 - $496,000 = $104,000, all of it from the 2024 NOL, which carries forward indefinitely.",
        ),
      ],
      [
        cell("Capital loss carryforward to 2027"),
        num(
          30000,
          "The 2021 loss absorbed all of the 2026 gain, so the $30,000 loss from 2024 is untouched and carries to 2027. The draft's claim that every carryover was used is wrong.",
        ),
      ],
      [
        cell("Capital loss carryover that expires unused at the end of 2026"),
        num(
          3000,
          "A 2021 capital loss is carried back to 2018-2020 and forward to 2022-2026, so 2026 is its last year. It absorbed $42,000 of gain, and $45,000 - $42,000 = $3,000 expires.",
        ),
      ],
    ]),
    p("**Part 2.** For each question in column A, select the best answer in column B."),
    grid("character", [430, 380], [
      [head("Question"), head("Answer")],
      [
        cell("How is the capital loss carryforward treated when it is used in 2027?"),
        pick(
          [
            "As a short-term capital loss",
            "As a long-term capital loss",
            "As an ordinary loss, up to $3,000",
            "With the character it had in 2024",
          ],
          "As a short-term capital loss",
          "A corporation's capital loss carryover is treated as a short-term capital loss in every year to which it is carried, whatever its character in the loss year, and it offsets only capital gains. The $3,000 allowance against ordinary income is for individuals.",
        ),
      ],
      [
        cell("What is the last tax year in which the capital loss carryforward to 2027 can be used?"),
        pick(
          ["2027", "2029", "2031", "It does not expire"],
          "2029",
          "A corporation's net capital loss is carried back 3 years and forward 5. The 2024 loss goes back to 2021-2023, then forward to 2025-2029. Unlike a post-2017 NOL, it expires.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-TCP-00016 ------------------------------------------------------ */

const harrow: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00016",
  title: "Section 351 transfers to an existing corporation and contributions to capital",
  blueprint: "II-A-2",
  skill: "Application",
  reference: "/tcp/entity-tax-compliance/c-corporations",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "agreement",
      "Summary of Stock Issuance Agreement",
      p("**Harrow Cabinet Co.**\n**Summary of the stock issuance agreement closed on May 1, 2026**"),
      p(
        "Before the closing, Harrow had 100 shares of voting common stock outstanding, its only class, worth $10,000 a share: 70 shares owned by Dalia Ferreira (basis $210,000) and 30 shares owned by Victor Lund (basis $96,000). Dalia and Victor are not related. At the closing, as parts of one transaction:",
      ),
      ul(
        "Dalia transferred land she had held as an investment since 2017 (FMV $300,000, adjusted basis $120,000), subject to the $50,000 balance of the mortgage she took out to buy it, which Harrow assumed. She received 23 new shares and $20,000 of cash.",
        "Victor transferred a CNC router (FMV $40,000, adjusted basis $55,000) and received 4 new shares.",
        "Pell Antonsen, Harrow's plant manager, who owned no stock, received 3 new shares for his services in planning the plant expansion.",
      ),
      p("The parties will make no election under §362(e)(2)(C)."),
    ),
    exhibit(
      "later",
      "Capital Activity After May 1",
      p("**Harrow Cabinet Co.**\n**Other 2026 capital activity**"),
      table(
        ["Date", "Event"],
        [
          [
            "Oct. 1",
            "To fund new equipment, each shareholder contributed $1,000 a share to Harrow's capital, and no shares were issued: Dalia $93,000, Victor $34,000 and Pell $3,000.",
          ],
          [
            "Nov. 15",
            "Wexford County transferred a 4-acre parcel (FMV $75,000) to Harrow to induce it to build its new plant in the county's industrial park. The county owns no Harrow stock.",
          ],
          ["Dec. 31", "Harrow's board declared no dividends for 2026."],
        ],
        { widths: [80, null] },
      ),
    ),
  ],
  body: [
    p(
      "Harrow Cabinet Co., a calendar-year C corporation, expanded its plant in 2026. You are preparing Harrow's 2026 return and updating the shareholders' basis records, using the exhibits.",
    ),
    p("**Part 1.** Select the best answer to the question in column A."),
    grid("control", [330, 480], [
      [head("Question"), head("Answer")],
      [
        cell("Does §351 apply to the May 1 exchanges by Dalia and Victor?"),
        pick(
          [
            "Yes, because Dalia and Victor, who transferred property, together own at least 80% of the stock afterward",
            "No, because Dalia alone owns less than 80% of the stock afterward",
            "No, because the shares Pell received for services reduce the transferors below 80%",
            "Yes, because Dalia owned a majority of the stock before the exchange",
          ],
          "Yes, because Dalia and Victor, who transferred property, together own at least 80% of the stock afterward",
          "Control counts the stock owned after the exchange by everyone who transfers property in it, old shares included: Dalia's 93 and Victor's 34, or 127 of the 130 shares (97.7%). Victor's $40,000 router is at least 10% of the $300,000 value of his existing stock, so his transfer is not a token one. Pell's 3 shares count only in the total, and Dalia alone (93 of 130, 71.5%) would fall short.",
        ),
      ],
    ]),
    p(
      "**Part 2.** Enter the amounts below. Enter whole numbers. If an amount is nil, enter a zero.",
    ),
    grid("amounts", [560, 250], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Dalia's recognized gain on the May 1 exchange"),
        num(
          20000,
          "Dalia realizes $230,000 of stock + $20,000 of cash + $50,000 of debt relief - $120,000 = $180,000, but she recognizes gain only to the extent of the $20,000 of cash boot. The mortgage was incurred to buy the land and is less than its $120,000 basis, so neither §357(b) nor §357(c) makes any of it gain.",
        ),
      ],
      [
        cell("Dalia's basis in her 23 new shares"),
        num(
          70000,
          "$120,000 basis of the land - $20,000 of cash - $50,000 of liability assumed + $20,000 of gain recognized = $70,000.",
        ),
      ],
      [
        cell("Harrow's basis in the land"),
        num(
          140000,
          "Under §362(a), the corporation takes the shareholder's basis plus the gain she recognized: $120,000 + $20,000 = $140,000. The land's value exceeds its basis, so §362(e)(2) does not apply.",
        ),
      ],
      [
        cell("Victor's recognized loss on the May 1 exchange"),
        num(
          0,
          "No loss is recognized in a §351 exchange. Victor's $15,000 realized loss ($40,000 - $55,000) is deferred, preserved in the basis of his new shares.",
        ),
      ],
      [
        cell("Victor's basis in his 4 new shares"),
        num(
          55000,
          "Victor's stock takes the $55,000 basis of the router he transferred. Without an election under §362(e)(2)(C), his stock basis is not reduced to the router's value.",
        ),
      ],
      [
        cell("Harrow's basis in the CNC router"),
        num(
          40000,
          "Victor's property has a net built-in loss: its $55,000 basis exceeds its $40,000 value. Without the election, §362(e)(2) limits Harrow's basis to the $40,000 FMV, so the $15,000 loss survives only once, in Victor's stock.",
        ),
      ],
      [
        cell("Pell's ordinary income from the shares he received"),
        num(
          30000,
          "Services are not property. Stock received for services is ordinary income equal to its value, 3 × $10,000 = $30,000, which also becomes Pell's basis in the shares.",
        ),
      ],
      [
        cell("Harrow's gross income from Wexford County's transfer of the parcel"),
        num(
          75000,
          "Since the 2017 amendment of §118, a contribution by a governmental entity or civic group is not a contribution to capital, so Harrow includes the parcel's $75,000 value in gross income. The shareholders' October 1 contributions are contributions to capital and are excluded.",
        ),
      ],
      [
        cell("Dalia's total basis in all of her Harrow stock at December 31, 2026"),
        num(
          373000,
          "$210,000 for her original 70 shares + $70,000 for the 23 new shares + the $93,000 she contributed to capital on October 1 = $373,000. A shareholder's contribution to capital without new shares adds to the basis of the stock she already owns.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-TCP-00017 ------------------------------------------------------ */

const linden: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00017",
  title: "Corporate distributions: E&P, dividends, return of capital and capital gain",
  blueprint: "II-A-2",
  skill: "Application",
  reference: "/tcp/entity-tax-compliance/c-corporations",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "shareholders",
      "Shareholders and 2026 Distributions",
      p("**Linden Grove Inc.**\n**Shareholders and distributions, 2026**"),
      table(
        ["Shareholder", "Ownership", "Acquired", "Stock basis at Jan. 1, 2026 ($)"],
        [
          ["Hollis Brandt", "60%", "At formation, 2015", "80,000"],
          ["Grace Moreno", "40%", "At formation, 2015", "40,000"],
        ],
        { widths: [null, 110, 160, 190], align: ["left", "right", "left", "right"] },
      ),
      p("Hollis and Grace are not related. Linden has one class of stock and made only these distributions in 2026:"),
      table(
        ["Date", "Hollis Brandt", "Grace Moreno"],
        [
          ["March 31", "Cash, $150,000", "Cash, $100,000"],
          ["October 31", "Parcel B, land (FMV $180,000, adjusted basis $60,000, not subject to any liability)", "Cash, $120,000"],
        ],
        { widths: [110, null, 200] },
      ),
    ),
    exhibit(
      "tax-data",
      "2026 Tax and E&P Data",
      p("**Linden Grove Inc.**\n**Data from the 2026 Form 1120 workpapers**"),
      table(
        ["Item", "Amount ($)"],
        [
          ["Taxable income (includes the gain on distributing parcel B, and is after the dividends-received deduction)", "280,000"],
          ["Gain recognized on distributing parcel B", "120,000"],
          ["Federal income tax (21%)", "58,800"],
          ["Dividends received from Ashcombe Corp., a 30%-owned domestic corporation", "20,000"],
          ["Dividends-received deduction (65%)", "13,000"],
          ["Bonus depreciation deducted on 2026 equipment purchases", "116,000"],
          ["Depreciation on the same equipment under the alternative depreciation system", "23,200"],
          ["Interest on municipal bonds (excluded from taxable income)", "10,000"],
          ["Fine paid to a state agency (not deducted)", "4,000"],
          ["Business meals ($3,000 deducted, $3,000 not deducted)", "6,000"],
          ["Net income per books", "241,000"],
          ["Accumulated E&P at January 1, 2026", "50,000"],
        ],
        { widths: [null, 130], align: ["left", "right"] },
      ),
    ),
  ],
  body: [
    p(
      "Linden Grove Inc., a calendar-year C corporation, made the distributions shown in the exhibits in 2026. You are preparing the information the shareholders need for their 2026 returns.",
    ),
    p(
      "Enter in column B the amount for each item in column A. Enter whole numbers. If an amount is nil, enter a zero.",
    ),
    grid("distributions", [560, 250], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Linden's current E&P for 2026"),
        num(
          330000,
          "Start with taxable income of $280,000, subtract the $58,800 of federal income tax, add back the $13,000 DRD, the $92,800 of bonus depreciation in excess of ADS depreciation ($116,000 - $23,200) and the $10,000 of municipal bond interest, and subtract the $4,000 fine and the $3,000 of nondeductible meals: $330,000. The gain on parcel B is already in taxable income, and the distributions do not reduce current E&P in finding how much of them is a dividend.",
        ),
      ],
      [
        cell("Hollis's dividend income"),
        num(
          228000,
          "The distributions total $550,000 ($250,000 in March and $300,000 in October, counting the parcel at its $180,000 FMV). Current E&P covers 330/550, or 60%, of each: $150,000 × 60% + $180,000 × 60% = $198,000 for Hollis. Accumulated E&P of $50,000 then goes to the March distribution, the earliest, 60% to Hollis: $30,000. $198,000 + $30,000 = $228,000.",
        ),
      ],
      [
        cell("Hollis's nontaxable return of capital"),
        num(
          80000,
          "Hollis received $150,000 + $180,000 = $330,000, of which $228,000 is a dividend. The other $102,000 first reduces his stock basis, $80,000, to zero.",
        ),
      ],
      [
        cell("Hollis's capital gain"),
        num(
          22000,
          "The $102,000 not covered by E&P exceeds his $80,000 basis by $22,000, which is capital gain, long-term because he has held the stock since 2015.",
        ),
      ],
      [
        cell("Grace's dividend income"),
        num(
          152000,
          "Current E&P: $100,000 × 60% + $120,000 × 60% = $132,000. Accumulated E&P: 40% of $50,000 = $20,000, all in the March distribution. $132,000 + $20,000 = $152,000.",
        ),
      ],
      [
        cell("Grace's capital gain"),
        num(
          28000,
          "Grace received $220,000 of cash. After $152,000 of dividends, $68,000 remains: $40,000 reduces her basis to zero and $28,000 is capital gain.",
        ),
      ],
      [
        cell("Hollis's basis in parcel B"),
        num(
          180000,
          "A shareholder's basis in property received in a distribution is its fair market value, $180,000, whatever part of the distribution is a dividend. Linden's $60,000 basis does not carry over.",
        ),
      ],
      [
        cell("Linden's accumulated E&P at January 1, 2027"),
        num(
          0,
          "Beginning accumulated E&P of $50,000 plus current E&P of $330,000 is $380,000, and the distributions reduce it by the $380,000 of dividends paid. Distributions can reduce E&P to zero but cannot create a deficit, so nothing is left.",
        ),
      ],
      [
        cell("Loss Linden would recognize on distributing parcel B if the parcel had instead been worth $40,000"),
        num(
          0,
          "Under §311(a), a corporation recognizes no loss when it distributes property worth less than its basis to a shareholder. Only gain is recognized under §311(b). Selling the parcel and distributing the cash would have let Linden deduct the $20,000 loss.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-TCP-00018 ------------------------------------------------------ */

const corbin: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00018",
  title: "Below-market loans between a corporation and its shareholders",
  blueprint: "II-A-2",
  skill: "Analysis",
  reference: "/tcp/entity-tax-compliance/c-corporations",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "loans",
      "Schedule of Loans",
      p("**Corbin Valley Foods Inc.**\n**Loans with shareholders and employees outstanding in 2026**"),
      table(
        ["Loan", "Lender and borrower", "Terms", "Use of the money"],
        [
          [
            "L-1",
            "Corbin to Rosalind Hale",
            "$400,000 lent January 1, 2026; interest-free, payable on demand, unsecured",
            "Rosalind bought a sailboat for her personal use",
          ],
          [
            "L-2",
            "Corbin to Tobias Wren",
            "$8,000 lent January 1, 2026; interest-free, payable on demand",
            "Tobias paid personal moving costs",
          ],
          [
            "L-3",
            "Martin Okoye to Corbin",
            "$200,000 lent July 1, 2026; interest-free, payable on demand",
            "Corbin bought delivery vans",
          ],
          [
            "L-4",
            "Martin Okoye to Corbin",
            "$150,000 lent March 1, 2023; written note, 6% interest (a market rate), due March 1, 2030; every payment made on time",
            "Corbin bought warehouse shelving",
          ],
        ],
        { widths: [60, 170, null, 200] },
      ),
    ),
    exhibit(
      "facts",
      "Company and Shareholder Facts",
      ul(
        "Corbin Valley Foods Inc. is a calendar-year C corporation with ample current and accumulated E&P. The §163(j) limitation does not restrict its interest deductions.",
        "Rosalind Hale owns 60% of Corbin's stock and Martin Okoye owns 40%. They are not related, and neither works for Corbin.",
        "Tobias Wren is a Corbin employee who owns no stock. Corbin has made no other loans to him.",
        "Corbin's debt-to-equity ratio is 1.2 to 1.",
        "Tax avoidance was not a principal purpose of any loan.",
      ),
    ),
    exhibit(
      "afr",
      "Applicable Federal Rates",
      p("Assume these applicable federal rates for all of 2026, and ignore compounding:"),
      table(
        ["Rate", "Annual rate"],
        [
          ["Short-term AFR", "4.0%"],
          ["Mid-term AFR", "4.5%"],
          ["Long-term AFR", "5.0%"],
        ],
        { widths: [200, 140], align: ["left", "right"] },
      ),
    ),
  ],
  body: [
    p(
      "Corbin Valley Foods Inc. has the loans with its shareholders and an employee shown in the exhibits. A staff accountant drafted the memo below on their 2026 tax treatment, and you are reviewing it.",
    ),
    p(
      "To revise the memo, select a passage of underlined text and choose the best revision from the list. If the passage is best left as it is, choose [Original text]. If the passage should be removed altogether, choose [Delete Text].",
    ),
    review(
      "memo",
      rfields(
        ["To:", "Corbin Valley Foods Inc. tax file"],
        ["From:", "Staff accountant"],
        ["Date:", "February 8, 2027"],
        ["Subject:", "2026 treatment of below-market loans (DRAFT)"],
      ),
      rp(
        "**L-1, Corbin to Rosalind.** Because L-1 is an interest-free demand loan, §7872 imputes interest on it ",
        segment(
          "rate",
          "at the long-term AFR, $20,000 for 2026.",
          [
            "at the short-term AFR, $16,000 for 2026.",
            "at the mid-term AFR, $18,000 for 2026.",
            "only to the extent of Rosalind's net investment income for 2026.",
          ],
          "at the short-term AFR, $16,000 for 2026.",
          "Forgone interest on a demand loan is figured each year at the short-term AFR: $400,000 × 4% = $16,000. The long-term rate would apply only to a term loan of more than nine years, and the net investment income limit applies only to gift loans between individuals of $100,000 or less.",
        ),
        " ",
        segment(
          "deemed",
          "Corbin is treated as paying Rosalind a dividend equal to the forgone interest, and Rosalind is treated as paying the same amount back to Corbin as interest.",
          [
            "Corbin is treated as paying Rosalind compensation equal to the forgone interest, and Rosalind is treated as paying the same amount back to Corbin as interest.",
            "Rosalind is treated as giving the forgone interest to Corbin, and Corbin is treated as paying the same amount back to Rosalind as interest.",
            "No interest is imputed on L-1, because Rosalind is not a Corbin employee.",
          ],
          "original",
          "A below-market loan from a corporation to a shareholder is a corporation-shareholder loan under §7872. The forgone interest is treated as a distribution to the shareholder, a dividend here because Corbin has ample E&P, which she then pays back as interest. Rosalind is not an employee, so it is not compensation. The passage is right as written.",
        ),
        " ",
        segment(
          "corbin-effect",
          "Corbin deducts the deemed dividend, so the loan has no net effect on its taxable income.",
          [
            "Corbin cannot deduct the deemed dividend, so its taxable income rises by the deemed interest.",
            "Corbin deducts the deemed dividend as compensation, so its taxable income falls by the deemed interest.",
            "Corbin reports neither amount, because the deemed dividend and the deemed interest offset each other.",
          ],
          "Corbin cannot deduct the deemed dividend, so its taxable income rises by the deemed interest.",
          "Dividends are not deductible. Corbin reports the $16,000 of deemed interest it receives as income and gets no deduction for the deemed dividend, so L-1 raises its taxable income by $16,000. The two amounts offset only when the deemed payment to the borrower is deductible, as compensation to an employee would be.",
        ),
        " ",
        segment(
          "rosalind-effect",
          "Rosalind reports the deemed dividend and deducts the deemed interest, so her adjusted gross income does not change.",
          [
            "Rosalind reports the deemed dividend, but the deemed interest is nondeductible personal interest, so her adjusted gross income rises by the dividend.",
            "Rosalind reports nothing, because she received no cash and paid no interest in 2026.",
            "Rosalind deducts the deemed interest as investment interest, up to the amount of the deemed dividend.",
          ],
          "Rosalind reports the deemed dividend, but the deemed interest is nondeductible personal interest, so her adjusted gross income rises by the dividend.",
          "Rosalind includes the $16,000 deemed dividend in income. The deemed interest takes its character from the use of the money: she bought a sailboat for personal use, so it is personal interest, which an individual cannot deduct. Her AGI rises by $16,000.",
        ),
        " ",
        segment(
          "gift",
          "Corbin should also file Form 709 to report the forgone interest as a gift to Rosalind.",
          [
            "Rosalind should also file Form 709 to report the forgone interest as a gift to Corbin.",
            "Corbin should also treat the forgone interest as a gift to Rosalind, which she excludes from income.",
          ],
          "delete",
          "A corporation-shareholder loan is not a gift loan: the forgone interest is a dividend, not a gift, and no gift tax return is needed by either party. Every version of the sentence is wrong, so it should be deleted.",
        ),
      ),
      rp(
        "**L-2, Corbin to Tobias.** ",
        segment(
          "tobias",
          "Because L-2 does not exceed $10,000 and tax avoidance is not a principal purpose, no interest is imputed on it.",
          [
            "Because Tobias owns no stock, L-2 is a gift loan, and Corbin reports no income from it.",
            "Interest is imputed on L-2 at the short-term AFR, and Corbin deducts the same amount as compensation to Tobias.",
            "Because L-2 is a compensation-related loan, interest is imputed on it whatever its size.",
          ],
          "original",
          "Section 7872 does not apply to a compensation-related loan on any day the loans outstanding between the employer and the employee total $10,000 or less, unless tax avoidance is a principal purpose. L-2 is $8,000 and Corbin has no other loans to Tobias. The passage is right as written.",
        ),
      ),
      rp(
        "**L-3, Martin to Corbin.** ",
        segment(
          "martin",
          "Martin is treated as receiving a deemed dividend of $8,000, and Corbin deducts nothing.",
          [
            "Martin is treated as contributing $4,000 of forgone interest to Corbin's capital, and Corbin is treated as paying it back to him as deductible interest.",
            "Martin is treated as contributing $8,000 of forgone interest to Corbin's capital, and Corbin is treated as paying it back to him as deductible interest.",
            "No interest is imputed on L-3, because §7872 applies only to loans a corporation makes to its shareholders.",
          ],
          "Martin is treated as contributing $4,000 of forgone interest to Corbin's capital, and Corbin is treated as paying it back to him as deductible interest.",
          "Section 7872 covers loans in either direction between a corporation and a shareholder. When the shareholder lends, the forgone interest is treated as his contribution to capital, which Corbin excludes and which adds to his stock basis, and Corbin then pays it back as interest. The loan was outstanding for half of 2026: $200,000 × 4% × 6/12 = $4,000. Corbin used the money for vans, so the interest is deductible, and Martin reports $4,000 of interest income.",
        ),
      ),
      rp(
        "**L-4, Martin to Corbin.** ",
        segment(
          "equity",
          "Because Martin owns 40% of Corbin's stock, L-4 is likely to be treated as equity, so Corbin's interest payments are nondeductible dividends.",
          [
            "L-4 has a written note, a fixed maturity, a market rate and timely payments, and Corbin's debt-to-equity ratio is 1.2 to 1, so it is likely to be respected as debt, and Corbin deducts the interest.",
            "Because L-4 was made before 2026, §7872 imputes interest on it at the long-term AFR, and Corbin deducts that amount instead of the interest it pays.",
            "Because L-4 bears interest at more than the AFR, part of each interest payment is treated as a nondeductible return of capital to Martin.",
          ],
          "L-4 has a written note, a fixed maturity, a market rate and timely payments, and Corbin's debt-to-equity ratio is 1.2 to 1, so it is likely to be respected as debt, and Corbin deducts the interest.",
          "A shareholder may lend to his corporation, and whether the advance is debt or equity turns on its terms, not on his ownership alone. A written unconditional promise, a fixed maturity, a market rate, payments actually made and a modest debt-to-equity ratio all point to debt. Section 7872 applies only to below-market loans, and a market-rate loan is not one.",
        ),
      ),
    ),
    p("Enter the amounts below for 2026. Enter whole numbers."),
    grid("amounts", [560, 250], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Net increase in Corbin's taxable income from L-1, L-2 and L-3 together"),
        num(
          12000,
          "L-1 adds $16,000 of deemed interest income with no deduction for the deemed dividend. L-2 has no effect under the $10,000 de minimis exception. L-3 gives Corbin a $4,000 interest deduction, and the deemed contribution to capital is not income. $16,000 - $4,000 = $12,000.",
        ),
      ],
      [
        cell("Increase in Martin's basis in his Corbin stock from L-3"),
        num(
          4000,
          "The $4,000 of forgone interest on L-3 is treated as Martin's contribution to Corbin's capital, which adds to the basis of the stock he already owns. Martin also reports the same $4,000 as interest income.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-TCP-00019 ------------------------------------------------------ */

const REDEMPTION = [
  "Exchange: substantially disproportionate redemption",
  "Exchange: complete termination of the shareholder's interest",
  "Exchange: partial liquidation",
  "Section 301 distribution: dividend to the extent of E&P",
];
const redemption = picker(REDEMPTION);

const thornbury: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00019",
  title: "Stock redemptions: exchange or dividend, with attribution and the waiver",
  blueprint: "II-A-2",
  skill: "Analysis",
  reference: "/tcp/entity-tax-planning/tax-planning-for-c-corporations",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "shareholders",
      "Shareholder Register",
      p("**Thornbury Millwork Inc.**\n**Shareholder register, October 1, 2026**\n1,000 shares of voting common stock outstanding, the only class; value $1,000 a share"),
      table(
        ["Shareholder", "Shares", "Stock basis ($)", "How and when acquired"],
        [
          ["Arthur Pennick", "450", "90,000", "Issued by Thornbury at its formation, 2008"],
          ["Beth Pennick", "250", "25,000", "Issued by Thornbury at its formation, 2008"],
          ["Colm Pennick", "100", "30,000", "Bought from Thornbury, 2012"],
          ["Eliza Ward", "200", "150,000", "Bought from Thornbury, 2016"],
        ],
        { widths: [150, 80, 130, null], align: ["left", "right", "right", "left"] },
      ),
    ),
    exhibit(
      "family",
      "Family and Company Facts",
      ul(
        "Arthur is Thornbury's president and a director. His wife died in 2019. Beth is his daughter and Colm is his brother. Arthur's and Colm's parents have died.",
        "Beth is a director and Thornbury's marketing manager. Beth, Colm and Eliza are unmarried and have no children.",
        "Eliza Ward is not related to the Pennicks.",
        "Thornbury, a calendar-year C corporation, has E&P of $900,000: $700,000 accumulated at January 1, 2026, and $200,000 expected for 2026.",
      ),
    ),
    exhibit(
      "plans",
      "Proposed Redemptions",
      p("**Thornbury Millwork Inc.**\n**Redemptions proposed for December 2026, each at $1,000 a share**"),
      p("The board will carry out only one of these plans. Consider each plan on its own, as if neither of the others took place."),
      table(
        ["Plan", "Terms"],
        [
          ["A", "Thornbury redeems 200 of Arthur's shares for $200,000 of cash. Arthur stays on as president and a director."],
          ["B", "Thornbury redeems 60 of Colm's shares for $60,000 of cash."],
          [
            "C",
            "Thornbury redeems all 250 of Beth's shares for a 5-year note bearing a market rate of interest, $250,000 in all. Beth resigns as a director and an employee, keeps no interest in Thornbury other than as a creditor, and files the agreement required to waive family attribution.",
          ],
        ],
        { widths: [70, null] },
      ),
    ),
  ],
  body: [
    p(
      "The Pennick family and Eliza Ward own Thornbury Millwork Inc. The board is weighing the three redemption plans shown in the exhibits, and the shareholders have asked how each would be taxed.",
    ),
    p("**Part 1.** For each plan in column A, select in column B how the redeeming shareholder treats the redemption."),
    ul(ANY_TIMES),
    grid("treatment", [330, 480], [
      [head("Plan"), head("Treatment")],
      [
        cell("Plan A: 200 of Arthur's shares"),
        redemption(
          "Section 301 distribution: dividend to the extent of E&P",
          "Arthur constructively owns his daughter's 250 shares under §318, but not his brother's. Before: (450 + 250) ÷ 1,000 = 70%. After: (250 + 250) ÷ 800 = 62.5%, which is more than 80% of 70% (56%) and more than 50%, so the redemption is not substantially disproportionate. He keeps majority control, so it is not a meaningful reduction either. A partial liquidation requires a contraction of Thornbury's business, which the plan does not involve.",
        ),
      ],
      [
        cell("Plan B: 60 of Colm's shares"),
        redemption(
          "Exchange: substantially disproportionate redemption",
          "Siblings are not family under §318, and Colm has no spouse, children or living parents, so he owns only his own shares: 100 ÷ 1,000 = 10% before and 40 ÷ 940 = 4.3% after. That is less than 80% of 10% (8%) and less than 50%, so §302(b)(2) gives exchange treatment.",
        ),
      ],
      [
        cell("Plan C: all 250 of Beth's shares"),
        redemption(
          "Exchange: complete termination of the shareholder's interest",
          "Beth would constructively own her father's 450 shares, but §302(c)(2) waives family attribution when she keeps no interest other than as a creditor, acquires none within 10 years and files the agreement. Her shares came from Thornbury itself, so the 10-year look-back on stock acquired from a related person does not block the waiver. With attribution waived she owns nothing afterward.",
        ),
      ],
    ]),
    p(
      "**Part 2.** Enter the amounts below. Enter the percentage to one decimal place and the other amounts as whole numbers.",
    ),
    grid("amounts", [560, 250], [
      [head("Item"), head("Amount")],
      [
        cell("Under Plan A, Arthur's percentage of Thornbury's stock after the redemption, counting the shares he owns constructively (%)"),
        num(
          62.5,
          "Arthur keeps 250 shares and constructively owns Beth's 250, out of 800 shares outstanding: 500 ÷ 800 = 62.5%. Counting only his own shares would give 31.3%, and counting Colm's as well would give 75%.",
          decimals(1),
        ),
      ],
      [
        cell("Under Plan A, Arthur's dividend income ($)"),
        num(
          200000,
          "A redemption that fails §302(b) is a §301 distribution. Thornbury's $900,000 of E&P covers the whole $200,000, so all of it is a dividend, with no reduction for the basis of the shares given up.",
        ),
      ],
      [
        cell("Under Plan A, Arthur's basis in his remaining 250 shares ($)"),
        num(
          90000,
          "When a redemption is a dividend, the basis of the redeemed shares ($90,000 × 200/450 = $40,000) is not lost: it moves to the shares Arthur keeps, so his 250 shares have the full $90,000 basis.",
        ),
      ],
      [
        cell("Under Plan B, Colm's recognized gain ($)"),
        num(
          42000,
          "Exchange treatment: $60,000 received - basis of the redeemed shares ($30,000 × 60/100 = $18,000) = $42,000 of long-term capital gain. The full $60,000 would be the answer only if the redemption were a dividend.",
        ),
      ],
      [
        cell("Under Plan C, the total gain Beth realizes on the redemption ($)"),
        num(
          225000,
          "$250,000 - $25,000 basis = $225,000 of long-term capital gain. Because Beth is paid with a note, she may report it on the installment method as she collects, but the total gain is the same.",
        ),
      ],
    ]),
    p("**Part 3.** Select the best answer to the question in column A."),
    grid("waiver", [330, 480], [
      [head("Question"), head("Answer")],
      [
        cell("Which change to Plan C would cost Beth exchange treatment?"),
        pick(
          [
            "Receiving the $250,000 in installments under the note",
            "Remaining on Thornbury's board of directors after the redemption",
            "Inheriting Thornbury shares from Arthur within the next 10 years",
            "Taking a job with an unrelated supplier of Thornbury",
          ],
          "Remaining on Thornbury's board of directors after the redemption",
          "The waiver requires that Beth keep no interest in Thornbury as an officer, director or employee. Staying on the board would bar the waiver, her father's shares would be attributed to her, and the redemption would be a dividend. A creditor's interest is allowed, an acquisition by inheritance is excepted from the 10-year rule, and a job elsewhere does not matter.",
        ),
      ],
    ]),
  ],
};

/* ---- TBS-TCP-00020 ------------------------------------------------------ */

const ridgeway: TbsQuestion = {
  kind: "tbs",
  id: "TBS-TCP-00020",
  title: "Complete liquidation: corporate gain and loss and shareholder gain",
  blueprint: "II-A-2",
  skill: "Application",
  reference: "/tcp/entity-tax-compliance/c-corporations",
  directions: SCROLL,
  exhibits: [
    exhibit(
      "plan",
      "Plan of Liquidation",
      p("**Ridgeway Pump Corp.**\n**Summary of the plan of complete liquidation**"),
      ul(
        "Ridgeway, a calendar-year C corporation, stopped operating in December 2025. Its shareholders adopted a plan of complete liquidation on March 2, 2026, and Ridgeway distributed all of its assets on June 30, 2026.",
        "Nadia Brook owns 70% of the stock (basis $180,000, acquired at formation in 2012). Owen Tally owns 30% (basis $260,000, bought in 2022). They are not related.",
        "Before the distribution, Ridgeway paid all of its liabilities except the mortgage on the land, and set aside its 2026 federal income tax. Nadia assumed the mortgage, $100,000.",
        "Ridgeway's equity per its books just before the distribution was $612,000. Nadia plans to lease the land to a local manufacturer.",
      ),
    ),
    exhibit(
      "distribution",
      "Schedule of Distributions",
      p("**Ridgeway Pump Corp.**\n**Liquidating distributions, June 30, 2026**"),
      table(
        ["Asset", "Distributed to", "FMV ($)", "Adjusted basis ($)", "Notes"],
        [
          ["Land", "Nadia", "500,000", "150,000", "Used in Ridgeway's business since 2014; subject to the $100,000 mortgage"],
          ["Delivery truck", "Nadia", "30,000", "55,000", "Contributed by Nadia under §351 in April 2024, when its value exceeded its basis"],
          ["Equipment", "Owen", "120,000", "40,000", "Bought in 2019 for $200,000"],
          ["Marketable securities", "Owen", "90,000", "130,000", "Bought as an investment in 2020"],
          ["Cash", "Nadia", "130,000", "130,000", ""],
          ["Cash", "Owen", "30,000", "30,000", ""],
        ],
        { widths: [150, 110, 100, 130, null], align: ["left", "left", "right", "right", "left"] },
      ),
      p(
        "Ridgeway had no other income or deductions in 2026, has no loss or credit carryovers, and had no §1231 losses in the past five years. The corporate tax rate is 21%.",
      ),
    ),
  ],
  body: [
    p(
      "You are preparing Ridgeway Pump Corp.'s final 2026 return and advising its two shareholders on the liquidation described in the exhibits.",
    ),
    p(
      "**Part 1.** Enter in column B Ridgeway's recognized gain or loss on distributing each asset. Enter a gain as a positive number and a loss as a negative number, using a leading minus sign. If none is recognized, enter a zero.",
    ),
    grid("corporate", [560, 250], [
      [head("Asset distributed"), head("Gain or (loss) ($)")],
      [
        cell("Land"),
        num(
          350000,
          "Under §336(a), a liquidating corporation recognizes gain or loss as if it sold each asset at its FMV: $500,000 - $150,000 = $350,000. The $100,000 mortgage is less than the land's value, so it does not change the gain.",
        ),
      ],
      [
        cell("Delivery truck"),
        num(
          0,
          "The $25,000 loss ($30,000 - $55,000) is disallowed under §336(d)(1). Nadia owns more than 50% of the stock, so she is a related person, and the truck goes to her alone (not pro rata) and is disqualified property, acquired in a §351 transfer within five years of the distribution. Either fact alone would disallow the loss.",
        ),
      ],
      [
        cell("Equipment"),
        num(
          80000,
          "$120,000 - $40,000 = $80,000. Owen is not a related person, so the distribution is treated like a sale.",
        ),
      ],
      [
        cell("Marketable securities"),
        num(
          -40000,
          "$90,000 - $130,000 = a $40,000 loss. The securities go to Owen, who owns only 30%, and Ridgeway bought them rather than receiving them in a §351 transfer, so §336(d) does not apply and the loss is recognized.",
        ),
      ],
    ]),
    p("**Part 2.** Select the best answer to the question in column A."),
    grid("character", [330, 480], [
      [head("Question"), head("Answer")],
      [
        cell("What is the character of Ridgeway's gain on the equipment?"),
        pick(
          [
            "Section 1231 gain",
            "Ordinary income under §1245",
            "Long-term capital gain",
            "Unrecaptured §1250 gain",
          ],
          "Ordinary income under §1245",
          "Depreciation of $160,000 ($200,000 - $40,000) has been taken on the equipment, more than the $80,000 gain, so all of the gain is recaptured as ordinary income under §1245, which applies to a liquidating distribution as it does to a sale. Unrecaptured §1250 gain arises only on depreciable real property, and only noncorporate taxpayers use it.",
        ),
      ],
    ]),
    p(
      "**Part 3.** Enter the amounts below. Enter a loss as a negative number, using a leading minus sign, and other amounts as whole numbers.",
    ),
    grid("results", [560, 250], [
      [head("Item"), head("Amount ($)")],
      [
        cell("Ridgeway's 2026 federal income tax"),
        num(
          81900,
          "The land gain is §1231 gain, and with no §1231 losses or recapture it is treated as long-term capital gain, which the $40,000 capital loss on the securities offsets. Taxable income is $350,000 - $40,000 + $80,000 = $390,000, and 21% × $390,000 = $81,900. The truck's loss is disallowed.",
        ),
      ],
      [
        cell("Nadia's recognized gain or loss"),
        num(
          380000,
          "Under §331, Nadia treats the distribution as payment for her stock. She receives $130,000 of cash + $500,000 of land + $30,000 for the truck - $100,000 of mortgage assumed = $560,000, and $560,000 - $180,000 = $380,000 of long-term capital gain.",
        ),
      ],
      [
        cell("Owen's recognized gain or loss"),
        num(
          -20000,
          "Owen receives $120,000 + $90,000 + $30,000 = $240,000 for stock with a $260,000 basis: a $20,000 long-term capital loss. Section 331 treats the distribution as a sale of his stock, and a shareholder's loss in a complete liquidation is allowed.",
        ),
      ],
      [
        cell("Nadia's basis in the land"),
        num(
          500000,
          "Under §334(a), property received in a liquidation in which gain or loss is recognized takes a basis equal to its FMV, $500,000. Her assumption of the mortgage does not change it, because it is part of what she paid for the land.",
        ),
      ],
      [
        cell("Owen's basis in the equipment"),
        num(
          120000,
          "FMV at the distribution, $120,000, under §334(a). Ridgeway's $40,000 basis does not carry over, because Ridgeway recognized the gain.",
        ),
      ],
    ]),
  ],
};

export const simulations: TbsQuestion[] = [whitcombe, pruett, lindqvist, ashworth, fennimore, harrow, linden, corbin, thornbury, ridgeway];
