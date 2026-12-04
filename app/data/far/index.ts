import type { Bank } from "../bank";
import { farArea1 } from "./area1";
import { farArea2 } from "./area2";
import { farArea3 } from "./area3";

export const bank: Bank = {
  section: "FAR",
  title: "Financial Accounting and Reporting",
  areas: [
    {
      code: "I",
      title: "Financial Reporting",
      weight: [30, 40],
      questions: farArea1,
    },
    {
      code: "II",
      title: "Select Balance Sheet Accounts",
      weight: [30, 40],
      questions: farArea2,
    },
    {
      code: "III",
      title: "Select Transactions",
      weight: [25, 35],
      questions: farArea3,
    },
  ],
};
