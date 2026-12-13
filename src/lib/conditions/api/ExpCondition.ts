import { Player, RawMessage } from "@minecraft/server";
import { Conditions } from "./Conditions";
import { getAllExp } from "../../toolkit/entity/entityUtils";

/**
 * 等级条件
 */
export class ExpConditions extends Conditions {
  /**
   * @param experience 满足条件所需的最低等级
   * @param consumeAmount 倘若为`true`，则条件检查通过后会自动消耗对应等级
   */
  constructor(
    protected experience: number,
    protected consumeAmount = false
  ) {
    super();
  }
  check(player: Player, visual = false) {
    if (getAllExp(player) >= this.experience) {
      if (visual) return true;
      if (!this.consumeAmount) return true;
      player.addExperience(-this.experience);
      return true;
    }
    return false;
  }
  getTextProvider(): RawMessage {
    return {
      rawtext: [
        // 达到 %s 级
        {
          translate: "task.condition.level",
          with: { text: this.experience.toString() }
        }
      ]
    };
  }
  getFailedReason(): RawMessage {
    return {
      rawtext: [
        // 你需要达到 %s 级
        {
          translate: "task.condition.level.failed",
          with: { text: this.experience.toString() }
        }
      ]
    };
  }
}
