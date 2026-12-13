import { EntityDamageCause, Player, RawMessage, world } from "@minecraft/server";
import { Conditions } from "./Conditions";
import { TranslateProvider } from "@occultus/text-api";

/**
 * 击杀实体条件
 *
 * @todo 优化多实例下的性能
 */
export class KillEntityConditions extends Conditions {
  static TAG_PREFIX = "starock.KE_conditions.done:";
  /**
   * @param entityType 满足条件所需要的实体类型
   */
  constructor(public entityType: string) {
    super();
     world.afterEvents.entityDie.subscribe((arg) => {
      if (arg.damageSource.cause !== EntityDamageCause.entityAttack) return;
      if (arg.deadEntity.typeId!==this.entityType) return;
      if (!arg.damageSource.damagingEntity) return;
      const entity = arg.damageSource.damagingEntity;
      entity.addTag(KillEntityConditions.TAG_PREFIX + this.entityType);
    });
  }
  check(player: Player, _visual = false) {
    return player.hasTag(KillEntityConditions.TAG_PREFIX + this.entityType);
  }
  getTextProvider(): RawMessage {
    return {
      rawtext: [
        // 击杀实体：
        { translate: "task.condition.killentity" },
        { translate: TranslateProvider.fromEntity(this.entityType) }
      ]
    };
  }
  getFailedReason(): RawMessage {
    return {
      rawtext: [
        // 你需要击杀实体：
        { translate: "task.condition.killentity.failed" },
        { text: " " },
        { translate: TranslateProvider.fromEntity(this.entityType) }
      ]
    };
  }
}
