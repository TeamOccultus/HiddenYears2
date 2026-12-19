import { world, system } from "@minecraft/server";
import { loot } from "../lib/loot";
import { CustomLoot } from "./base/CustomLoot";
import { CustomBlockLoot } from "./CustomBlockLoot";
import { CustomEntityLoot } from "./CustomEntityLoot";

/**
 * 管理实体和方块的自定义战利品表的类
 * @example
 * // 创建自定义战利品服务器实例
 * const lootServer = new CustomLootServer();
 *
 * // 创建实体战利品表
 * const zombieLoot = new CustomEntityLoot("minecraft:zombie", "entitiy/custom_zombie");
 * const diamondOreLoot = new CustomBlockLoot("minecraft:diamond_ore", "blocks/custom_diamond_ore");
 *
 * lootServer.addLoot(zombieLoot);
 * lootServer.addLoot([zombieLoot, diamondOreLoot]);
 */
export class CustomLootServer {
  /**
   * 存储实体类型ID与对应战利品表路径的映射
   */
  private entityLootMap: Map<string, string> = new Map();
  /**
   * 存储方块类型ID与对应战利品表路径的映射
   */
  private blockLootMap: Map<string, string> = new Map();
  constructor() {
    world.afterEvents.entityDie.subscribe((event) => {
      const entity = event.deadEntity;
      const lootTable = this.entityLootMap.get(entity.typeId);
      if (lootTable) {
        loot(entity.dimension, entity.location, lootTable);
      }
    });
    world.beforeEvents.playerBreakBlock.subscribe((event) => {
      const block = event.block;
      const lootTable = this.blockLootMap.get(block.typeId);
      if (lootTable) {
        system.run(() => {
          loot(block.dimension, block.location, lootTable);
        });
      }
    });
  }

  /**
   * 添加战利品表配置
   * @param table 自定义战利表对象，可以是方块战利表或实体战利表
   */
  addLoot(table: CustomLoot | CustomLoot[]) {
    if (Array.isArray(table)) {
      table.forEach((t) => this.addLoot(t));
      return;
    }
    if (table instanceof CustomBlockLoot) {
      this.blockLootMap.set(table.typeId, table.path);
    }
    if (table instanceof CustomEntityLoot) {
      this.entityLootMap.set(table.typeId, table.path);
    }
  }
}
