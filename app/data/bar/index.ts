import type { Bank } from "../bank";
import { barArea1 } from "./area1";
import { barArea2 } from "./area2";
import { barArea3 } from "./area3";

export const bank: Bank = {
  section: "BAR",
  title: "Business Analysis and Reporting",
  areas: [
    {
      code: "I",
      title: "Business Analysis",
      weight: [40, 50],
      questions: barArea1,
    },
    {
      code: "II",
      title: "Technical Accounting and Reporting",
      weight: [35, 45],
      questions: barArea2,
    },
    {
      code: "III",
      title: "State and Local Governments",
      weight: [10, 20],
      questions: barArea3,
    },
  ],
};
