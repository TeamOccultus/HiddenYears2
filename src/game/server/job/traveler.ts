import { wizard } from "./beginner/wizard";
import { pastor } from "./beginner/pastor";
import { warrior } from "./beginner/warrior";
import { archer } from "./beginner/archer";
import { MaigcEnergyConditions } from "../conditions/ME";
import { Format } from "../../../lib/text/api/Format";
import { Job } from "../../../lib/job/api/Job";
import { ItemConditions } from "../../../lib/conditions/api/ItemConditions";

export const traveler = new Job(
  "hiddenyears:traveler",
  { translate: "job.hiddenyears:traveler" },
  {
    rawtext: [
      { translate: "job.hiddenyears:traveler.desc" },
      { text: Format.newLine },
      { text: Format.newLine },
      { text: Format.italics },
      { translate: "job.hiddenyears:traveler.desc1" },
      { text: Format.reset }
    ]
  },
  {
    maxLevel: 10,
    upgradeCondition: [
      {
        min: 0,
        max: 5,
        condition: [new MaigcEnergyConditions(800, true)]
      },
      {
        min: 6,
        max: 10,
        condition: [new MaigcEnergyConditions(1200, true)]
      }
    ],
    transform: [
      {
        job: wizard,
        condition: new ItemConditions("hiddenyears:decision_gem", 1, true)
      },
      {
        job: warrior,
        condition: new ItemConditions("hiddenyears:decision_gem", 1, true)
      },
      {
        job: archer,
        condition: new ItemConditions("hiddenyears:decision_gem", 1, true)
      },
      {
        job: pastor,
        condition: new ItemConditions("hiddenyears:decision_gem", 1, true)
      }
    ]
  }
);

