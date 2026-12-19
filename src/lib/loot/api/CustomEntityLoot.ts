import { Dimension, Vector3 } from "@minecraft/server";
import { CustomLoot } from "./base/CustomLoot";
import { loot } from "../lib/loot";

/**
 * 向实体添加自定义战利品
 *
 * @example
 * const loot = new CustomEntityLoot("minecraft:zombie", "entity/custom_table");
 * new CustomLootServer().addLoot(loot);
 */
export class CustomEntityLoot extends CustomLoot {
  /**
   * @param typeId 要添加自定义战利品的实体类型 ID
   * @param path 战利品表的路径
   */
  constructor(typeId: string, path: string) {
    super(typeId, path);
  }
  loot(dimension: Dimension, location: Vector3, path: string) {
    loot(dimension, location, path);
  }
}
