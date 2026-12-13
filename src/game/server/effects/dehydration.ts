import { Entity, EquipmentSlot, Player } from "@minecraft/server";
import { getEquipmentItem } from "../../../lib/toolkit/entity/entityUtils";
import { VirtualEffect } from "../../../lib/effect/api/VirtualEffect";

/**
 * 实体被攻击时，判断其是否会获得干旱效果
 * @param entity 被攻击的实体
 * @tag `hiddenyears:immune_desert_debuff` 使实体免疫沙漠负面效果
 * @returns
 */
export function isAffectByDehydrationEffect(entity: Entity): boolean {
  if (entity.matches({ families: ["immune_desert_debuff"] })) return false;
  if (entity.hasTag("hiddenyears:immune_desert_debuff")) return false;
  if (
    getEquipmentItem(entity, EquipmentSlot.Head)?.typeId ===
    "hiddenyears:drift_sand_coronet"
  )
    return false;
  return true;
}

export const dehydrationEffect = new VirtualEffect(
  "hiddenyears:dehydration",
  20,
  { translate: "effect.hiddenyears:dehydration.name" }
);
