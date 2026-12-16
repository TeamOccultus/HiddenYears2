import { ItemUseAfterEvent, Player, system, world } from "@minecraft/server";
import { TextProvider } from "../../text/index";
import { isInCooldown, startCooldown } from "../../toolkit/item/cooldown";

export class JobSkillComponent {
  constructor(readonly componentName: string) {
    this.register();
  }
  register() {
    system.beforeEvents.startup.subscribe((arg) => {
      arg.itemComponentRegistry.registerCustomComponent(this.componentName, {});
    });
  }
}

/**
 * 物品形式的职业技能
 *
 * **IMPORTANT: 职业技能对应的物品需要添加 {@link JobSkillComponent} 对应的组件并包含`starock:job_skill`标签才能正确运行**
 */
export class JobSkill {
  readonly releasingPlayers: Set<string> = new Set();
  releaseEvent: (arg: ItemUseAfterEvent) => void = () => {};
  constructor(
    readonly typeId: string,
    readonly componentName: string,
    public name: TextProvider,
    public description: TextProvider,
    // 设置为0代表技能为瞬时
    public lastingTicks: number
  ) {
    world.afterEvents.itemUse.subscribe((arg) => {
      const { source, itemStack } = arg;
      if (itemStack.typeId !== this.typeId) return;
      if (isInCooldown(itemStack, source)) {
        source.onScreenDisplay.setActionBar({
          translate: "skill.cooldown"
        });
        return;
      }
      this.releaseEvent(arg);
      if (this.lastingTicks > 0) {
        this.releasingPlayers.add(source.id);
        system.runTimeout(() => {
          this.releasingPlayers.delete(source.id);
        }, this.lastingTicks);
      }
      startCooldown(itemStack, source);
    });
  }
  onRelease(callback: (arg: ItemUseAfterEvent) => void) {
    this.releaseEvent = callback;
  }
  isReleasing(player: Player): boolean {
    return this.releasingPlayers.has(player.id);
  }
}
