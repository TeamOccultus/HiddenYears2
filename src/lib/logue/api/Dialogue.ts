import { GameMode, system, world } from "@minecraft/server";

/**
 * 将 NPC 对话绑定到一类实体上
 */
export class Dialogue {
  /**
   * @param typeId 要绑定对话的实体，**这个实体必须包含`minecraft:npc`组件**
   * @param sceneTag 实体对话的默认场景标签
   */
  constructor(
    readonly typeId: string,
    protected sceneTag: string
  ) {}
  /**
   * 注册实体对话
   */
  registry() {
    world.afterEvents.entitySpawn.subscribe((event) => {
      if (event.entity.typeId !== this.typeId) return;
      event.entity.runCommand(`dialogue change @s ${this.sceneTag}`);
    });
    world.beforeEvents.playerInteractWithEntity.subscribe((event) => {
      if (event.target.typeId !== this.typeId) return;
      if (event.player.getGameMode() === GameMode.Creative) {
        event.cancel = true;
        system.run(() => {
          event.player.setGameMode(GameMode.Survival);
          event.target.runCommand(
            `dialogue open @s ${event.player.name} ${this.sceneTag}`
          );
          event.player.setGameMode(GameMode.Creative);
        });
      }
    });
  }
}
