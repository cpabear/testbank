import type { Bank } from "../bank";
import { audArea1 } from "./area1";
import { audArea2 } from "./area2";
import { audArea3 } from "./area3";
import { audArea4 } from "./area4";

export const bank: Bank = {
  section: "AUD",
  title: "Auditing and Attestation",
  areas: [
    {
      code: "I",
      title: "Ethics, Professional Responsibilities and General Principles",
      weight: [15, 25],
      questions: audArea1,
    },
    {
      code: "II",
      title: "Assessing Risk and Developing a Planned Response",
      weight: [25, 35],
      questions: audArea2,
    },
    {
      code: "III",
      title: "Performing Further Procedures and Obtaining Evidence",
      weight: [30, 40],
      questions: audArea3,
    },
    {
      code: "IV",
      title: "Forming Conclusions and Reporting",
      weight: [10, 20],
      questions: audArea4,
    },
  ],
};
