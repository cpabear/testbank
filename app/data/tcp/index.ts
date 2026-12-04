import type { Bank } from "../bank";
import { tcpArea1 } from "./area1";
import { tcpArea2 } from "./area2";
import { tcpArea3 } from "./area3";
import { tcpArea4 } from "./area4";

export const bank: Bank = {
  section: "TCP",
  title: "Tax Compliance and Planning",
  areas: [
    {
      code: "I",
      title: "Tax Compliance and Planning for Individuals and Personal Financial Planning",
      weight: [30, 40],
      questions: tcpArea1,
    },
    {
      code: "II",
      title: "Entity Tax Compliance",
      weight: [30, 40],
      questions: tcpArea2,
    },
    {
      code: "III",
      title: "Entity Tax Planning",
      weight: [10, 20],
      questions: tcpArea3,
    },
    {
      code: "IV",
      title: "Property Transactions (disposition of assets)",
      weight: [10, 20],
      questions: tcpArea4,
    },
  ],
};
