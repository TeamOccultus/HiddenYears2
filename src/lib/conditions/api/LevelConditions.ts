import { Player, RawMessage } from "@minecraft/server";
import { Conditions } from "./Conditions";

/**
 * 等级条件
 */
export class LevelConditions extends Conditions {
  /**
   * @param level 满足条件所需的最低等级
   * @param consumeAmount 倘若为`true`，则条件检查通过后会自动消耗对应等级
   */
  constructor(
    protected level: number,
    protected consumeAmount = false
  ) {
    super();
  }
  check(player: Player, visual = false) {
    if (player.level >= this.level) {
      if (visual) return true;
      if (!this.consumeAmount) return true;
      player.addLevels(-this.level);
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
          with: { text: this.level.toString() }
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
          with: { text: this.level.toString() }
        }
      ]
    };
  }
}
