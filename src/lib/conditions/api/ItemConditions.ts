import { ItemStack, Player, RawMessage } from "@minecraft/server";
import { Conditions } from "./Conditions";
import { getItemAmountOfPlayer, removeItemOfPlayer } from "../../toolkit/item/container";
import { TextProvider, toOneLine } from "../../text/index";

/**
 * 物品条件
 */
export class ItemConditions extends Conditions {
  /**
   * @param itemType 满足条件所需要的物品类型
   * @param amount 满足条件所需要的物品数量，默认为 1
   * @param consumeAmount 倘若为`true`，则条件检查通过后会自动消耗对应物品
   */
  constructor(
    public itemType: string,
    protected amount: number = 1,
    protected consumeAmount = false
  ) {
    super();
  }
  /**
   * 获取条件对应的 ItemStack
   * @returns
   */
  getItem() {
    return new ItemStack(this.itemType, this.amount);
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
    const amount = getItemAmountOfPlayer(player, this.getItem().typeId);
    if (amount >= this.getItem().amount) {
      if (visual) return true;
      if (!this.consumeAmount) return true;
      removeItemOfPlayer(player, this.itemType, this.amount);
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
        { translate: toOneLine(this.getItem().localizationKey) },
        { text: " × " },
        { text: this.getItem().amount.toString() }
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
        { translate: "task.condition.item.failed" },
        { text: " " },
        { translate: this.getItem().localizationKey },
        { text: " × " },
        { text: this.getItem().amount.toString() }
      ]
    };
  }
}
