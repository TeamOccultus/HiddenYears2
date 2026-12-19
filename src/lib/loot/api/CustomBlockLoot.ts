import { Dimension, Vector3 } from "@minecraft/server";
import { CustomLoot } from "./base/CustomLoot";
import { loot } from "../lib/loot";

/**
 * 自定义方块战利品类，用于处理特定方块类型的战利品生成逻辑
 * @example
 * const loot = new CustomBlockLoot("minecraft:grass_block", "block/custom_table");
 * new CustomLootServer().addLoot(loot);
 */
export class CustomBlockLoot extends CustomLoot {
  /**
   * @param typeId 方块的唯一标识符
   * @param path 战利品表文件路径，如`entity/zombie`
   */
  constructor(typeId: string, path: string) {
    super(typeId, path);
  }

  /**
   * 在指定位置生成战利品
   * @param dimension 方块所在的维度
   * @param location 生成战利品的坐标位置
   * @param path 战利品表路径，指定使用的战利品配置
   */
  loot(dimension: Dimension, location: Vector3, path: string) {
    loot(dimension, location, path);
  }
}
