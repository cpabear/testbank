import type { Bank } from "../bank";
import { regArea1 } from "./area1";
import { regArea2 } from "./area2";
import { regArea3 } from "./area3";
import { regArea4 } from "./area4";
import { regArea5 } from "./area5";

export const bank: Bank = {
  section: "REG",
  title: "Taxation and Regulation",
  areas: [
    {
      code: "I",
      title: "Ethics, Professional Responsibilities and Federal Tax Procedures",
      weight: [10, 20],
      questions: regArea1,
    },
    {
      code: "II",
      title: "Business Law",
      weight: [15, 25],
      questions: regArea2,
    },
    {
      code: "III",
      title: "Federal Taxation of Property Transactions",
      weight: [5, 15],
      questions: regArea3,
    },
    {
      code: "IV",
      title: "Federal Taxation of Individuals",
      weight: [22, 32],
      questions: regArea4,
    },
    {
      code: "V",
      title: "Federal Taxation of Entities (including tax preparation)",
      weight: [23, 33],
      questions: regArea5,
    },
  ],
};
