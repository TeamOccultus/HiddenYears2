import { SettingManager } from "../../lib/settings/api/SettingManager";

export const manager = SettingManager.create([
  {
    type: "dropdown",
    id: "hiddenyears:difficulty",
    name: { translate: "setting.hiddenyears:difficulty" },
    dropdowns: [
      { id: "hiddenyears:peaceful", name: "新月" },
      { id: "hiddenyears:easy", name: "弦月" }
    ],
    default: "hiddenyears:easy",
    scope: "global",
    tooltip: "决定游戏的难度"
  }
]);
