import {
  EntityDamageCause,
  Player,
  RawMessage,
  world
} from "@minecraft/server";
import { Conditions } from "./Conditions";

/**
 * 击杀实体族条件
 * 
 * @todo 优化多实例下的性能
 */
export class KillEntityFamilyConditions extends Conditions {
  static TAG_PREFIX = "starock.KEF_conditions.done:";
  /**
   * @param family 满足条件所需要的实体类型
   */
  constructor(
    public family: string,
    public localizationKey: string
  ) {
    super();
    world.afterEvents.entityDie.subscribe((arg) => {
      if (arg.damageSource.cause !== EntityDamageCause.entityAttack) return;
      if (!arg.deadEntity.matches({ families: [this.family] })) return;
      if (!arg.damageSource.damagingEntity) return;
      const entity = arg.damageSource.damagingEntity;
      entity.addTag(KillEntityFamilyConditions.TAG_PREFIX + this.family);
    });
  }
  check(player: Player, _visual = false) {
    return player.hasTag(KillEntityFamilyConditions.TAG_PREFIX + this.family);
  }
  getTextProvider(): RawMessage {
    return {
      rawtext: [
        // 击杀此类实体：
        { translate: "task.condition.killEntityFamily" },
        { translate: this.localizationKey }
      ]
    };
  }
  getFailedReason(): RawMessage {
    return {
      rawtext: [
        // 你需要击杀此类实体：
        { translate: "task.condition.killEntityFamily.failed" },
        { text: " " },
        { translate: this.localizationKey }
      ]
    };
  }
}
