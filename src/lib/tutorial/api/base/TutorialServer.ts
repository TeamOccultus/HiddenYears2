import { Tutorial } from "../Tutorial";
import { TutorialServerData } from "../../types/TutorialServerData";
import { Player, world } from "@minecraft/server";

/**
 * 表示教程服务端的类，用于管理和处理游戏中的教程解锁逻辑
 * @example
 * const server = new TutorialServer();
 * server.addTutorial([tutorial1, tutorial2, tutorial3]);
 */
export class TutorialServer {
  private tutorials: TutorialServerData = {
    itemMap: new Map(), // 物品教程映射
    blockMap: new Map(), // 方块教程映射
    tagMap: new Map(), // 标签教程映射
    entityMap: new Map(), // 实体教程映射
    dimensionMap: new Map() // 维度教程映射
  };
  /**
   * 启动教程服务端
   * @private
   */
  private startUp() {
    world.afterEvents.playerInventoryItemChange.subscribe((arg) => {
      const { itemStack, player } = arg;
      if (!itemStack) return;
      itemStack.getTags().forEach((tag) => {
        if (this.tutorials.tagMap.has(tag)) {
          this.tutorials.tagMap.get(tag)?.unlock(player);
        }
      });
      if (this.tutorials.itemMap.has(itemStack.typeId)) {
        this.tutorials.itemMap.get(itemStack.typeId)?.unlock(player);
      }
    });
    world.afterEvents.playerBreakBlock.subscribe((arg) => {
      const { brokenBlockPermutation } = arg;
      const id = brokenBlockPermutation.type.id;
      if (this.tutorials.blockMap.has(id)) {
        this.tutorials.blockMap.get(id)?.unlock(arg.player);
      }
    });
    world.afterEvents.playerPlaceBlock.subscribe((arg) => {
      const { block, player } = arg;
      if (this.tutorials.blockMap.has(block.typeId)) {
        this.tutorials.blockMap.get(block.typeId)?.unlock(player);
      }
    });
    world.afterEvents.entityHitEntity.subscribe((arg) => {
      const { damagingEntity, hitEntity } = arg;
      if (damagingEntity instanceof Player) {
        const tutorial = this.tutorials.entityMap.get(hitEntity.typeId);
        if (tutorial) tutorial.unlock(damagingEntity);
        return;
      }
      if (hitEntity instanceof Player) {
        const tutorial = this.tutorials.entityMap.get(damagingEntity.typeId);
        if (tutorial) tutorial.unlock(hitEntity);
        return;
      }
    });
    world.afterEvents.playerDimensionChange.subscribe((arg) => {
      const { toDimension, player } = arg;
      if (this.tutorials.dimensionMap.has(toDimension.id)) {
        this.tutorials.dimensionMap.get(toDimension.id)?.unlock(player);
      }
    });
    console.log("[Occultus SDK] Tutorial Server Started");
  }
  /**
   * 初始化教程服务端
   */
  constructor() {
    this.startUp();
  }
  /**
   * 添加教程到教程服务端
   * @param tutorial 要添加的教程
   */
  addTutorial(tutorial: Tutorial | Tutorial[]) {
    if (Array.isArray(tutorial)) {
      tutorial.forEach((t) => this.addTutorial(t));
      return;
    }
    if (tutorial.id.startsWith("<tag>")) {
      this.tutorials.tagMap.set(tutorial.id.replace("<tag>", ""), tutorial);
      return;
    }
    switch (tutorial.config.type) {
      case "item":
        this.tutorials.itemMap.set(tutorial.id, tutorial);
        break;
      case "block":
        this.tutorials.blockMap.set(tutorial.id, tutorial);
        this.tutorials.itemMap.set(tutorial.id, tutorial);
        break;
      case "entity":
        this.tutorials.entityMap.set(tutorial.id, tutorial);
        break;
      case "dimension":
        this.tutorials.dimensionMap.set(tutorial.id, tutorial);
        break;
    }
  }
}
