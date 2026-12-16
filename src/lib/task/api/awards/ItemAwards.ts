import { ItemStack, Player } from "@minecraft/server";
import { TaskAwards } from "./TaskAwards";
import { giveItem } from "../../../toolkit/entity/entityUtils";
import { toOneLine } from "../../../text/index";

export class ItemAwards extends TaskAwards {
  constructor(
    protected itemType: string,
    protected amount?: number
  ) {
    super(itemType);
  }
  getItem() {
    return new ItemStack(this.itemType, this.amount);
  }
  give(player: Player) {
    giveItem(player, this.getItem());
  }
  getTextProvider() {
    const item = this.getItem();
    return {
      rawtext: [
        { translate: toOneLine(item.localizationKey) },
        { text: " × " },
        { text: item.amount.toString() }
      ]
    };
  }
}
