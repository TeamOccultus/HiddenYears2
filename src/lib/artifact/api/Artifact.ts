import { Player } from "@minecraft/server";
import { ArtifactSlot } from "./ArtifactSlot";
import { MessageFormData } from "@minecraft/server-ui";
import { FormLike } from "@occultus/core";
import { TextProvider } from "../../text/types/TextProvider";
import { parseText } from "../../text";
import {
  ArtifactHurtEvent,
  ArtifactHitEntityEvent,
  ArtifactMineBlockEvent,
  ArtifactBaseEvent
} from "./EventData";
/**
 * 表示饰品的类
 *
 * 可用事件回调：
 * - `artifact:hit_entity`，在玩家击中实体后被发送，事件数据：{@link ArtifactHitEntityEvent}
 * - `artifact:mine_block`，在玩家破坏方块后被发送，事件数据：{@link ArtifactMineBlockEvent}
 * - `artifact:hurt`，在玩家受到伤害后被发送，事件数据：{@link ArtifactHurtEvent}
 * - `artifact:equip`，在饰品被装备到槽位后被发送，事件数据：{@link ArtifactBaseEvent}
 * - `artifact:unequip`，在饰品被卸下后被发送，事件数据：{@link ArtifactBaseEvent}
 */
export class Artifact extends FormLike {
  /**
   * @param typeId 饰品的 ID
   * @param name 饰品的名称
   * @param description 饰品的描述
   * @param slot 饰品适用的饰品槽位
   * @param iconPath 饰品的图标路径
   * @param equipmentSound 装备饰品时发送给玩家的声音
   */
  constructor(
    readonly typeId: string,
    public name: TextProvider,
    public description: TextProvider,
    public slot: ArtifactSlot,
    public iconPath?: string,
    public equipmentSound = "armor.equip_generic"
  ) {
    super();
  }
  /**
   * 向玩家展示饰品界面
   * @param player 要被展示饰品的界面的玩家
   * @param backTo
   */
  display(player: Player, backTo: FormLike[]) {
    const form = new MessageFormData();
    form.title(parseText(this.name, player));
    form.body(parseText(this.description, player));
    form.button1({ translate: "gui.confirm" });
    form.button2({ translate: "gui.unequip" });
    form
      .show(player)
      .then((response) => {
        if (response.canceled) {
          this.quit(player, backTo as readonly FormLike[]);
          return;
        }
        if (response.selection === 1) {
          this.slot.equipArtifact(player);
        }
        this.quit(player, backTo as readonly FormLike[]);
      })
      .catch((err) => {
        console.error(err);
        this.quit(player, backTo);
      });
  }
}
