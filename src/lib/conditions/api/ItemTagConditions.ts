import { Player, RawMessage } from "@minecraft/server";
import { Conditions } from "./Conditions";
import {
  getTagItemAmountInContainer,
  removeTagItemInContainer
} from "../../toolkit/item/container";
import { TextProvider } from "../../text/index";

/**
 * 物品标签条件
 */
export class ItemTagConditions extends Conditions {
  /**
   * @param tag 满足条件所需要的物品标签
   * @param amount 满足条件所需要的物品数量，默认为 1
   * @param translateKey 条件对应的翻译键
   * @param consumeAmount 检查通过时是否消耗物品，默认为 false
   */
  constructor(
    public tag: string,
    protected amount: number = 1,
    protected translateKey: string,
    protected consumeAmount: boolean = false
  ) {
    super();
  }
  /**
   * 检查玩家是否符合该条件的要求
   *
   * **IMPORTANT: 若`consumeAmount`属性被设置为`true`，则当检查通过时将对玩家的背包进行修改**
   * @param player
   * @return
   */
  check(player: Player, visual = false) {
    const container = player.getComponent("minecraft:inventory")?.container;
    if (!container) return false;
    const amount = getTagItemAmountInContainer(container, this.tag);
    if (amount >= this.amount) {
      if (visual) return true;
      if (!this.consumeAmount) return true;
      removeTagItemInContainer(container, this.tag, this.amount);
      return true;
    }
    return false;
  }
  /**
   * 获得条件对应的 {@link TextProvider}
   * @returns
   */
  getTextProvider(): RawMessage {
    return {
      rawtext: [
        { translate: "task.condition.itemTag" },
        { text: " × " },
        { text: this.translateKey }
      ]
    };
  }
  /**
   * 获得条件对应的失败原因
   * @returns
   */
  getFailedReason(): RawMessage {
    return {
      rawtext: [
        // 你缺少这些物品：
        { translate: "task.condition.itemTag.failed" },
        { text: " " },
        { translate: this.translateKey },
        { text: " × " },
        { text: this.amount.toString() }
      ]
    };
  }
}
