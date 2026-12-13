/**
 * @category Forms
 */
import { Player } from "@minecraft/server";
import { MessageBox } from "@minecraft/server-ui";

/**
 * 警告玩家使用该道具会破坏地形的类
 */
export class TerrainWarningForm {
  static display(player: Player) {
    const form = new MessageBox(player, {
      translate: "ui.warn"
    })
      .body({
        rawtext: [
          { translate: "ui.warn.desc_1" },
          { text: "\n\n" },
          { translate: "ui.warn.desc_2" }
        ]
      })
      .button1({
        translate: "gui.confirm"
      })
      .button2({
        translate: "gui.cancel"
      });
    return form.show();
  }
}
