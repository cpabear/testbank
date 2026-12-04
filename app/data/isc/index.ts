import type { Bank } from "../bank";
import { iscArea1 } from "./area1";
import { iscArea2 } from "./area2";
import { iscArea3 } from "./area3";

export const bank: Bank = {
  section: "ISC",
  title: "Information Systems and Controls",
  areas: [
    {
      code: "I",
      title: "Information Systems and Data Management",
      weight: [35, 45],
      questions: iscArea1,
    },
    {
      code: "II",
      title: "Security, Confidentiality and Privacy",
      weight: [35, 45],
      questions: iscArea2,
    },
    {
      code: "III",
      title: "Considerations for System and Organization Controls (SOC) Engagements",
      weight: [15, 25],
      questions: iscArea3,
    },
  ],
};
