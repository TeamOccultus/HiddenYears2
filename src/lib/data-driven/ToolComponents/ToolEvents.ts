import { GameMode, PlayerInteractWithBlockAfterEvent } from "@minecraft/server";
import { setEquipmentItem, consumeDurability } from "@occultus/toolkit";

/**
 * 工具的相关内部事件
 */
export default class ToolEvents {
  /**
   * 斧头给原木剥皮的事件
   */
  static axeUseOn(arg: PlayerInteractWithBlockAfterEvent) {
    const [item, player] = [arg.itemStack, arg.player];
    if (!item) return;
    player.playSound("use.wood");
    if (player.getGameMode() === GameMode.Creative) {
      return;
    }
    setEquipmentItem(player, consumeDurability(item, 1, player));
  }
  /**
   * 锄头耕地的事件
   */
  static hoeUseOn(arg: PlayerInteractWithBlockAfterEvent) {
    const [item, player] = [arg.itemStack, arg.player];
    if (!item) return;
    player.playSound("step.gravel");
    if (player.getGameMode() === GameMode.Creative) {
      return;
    }
    setEquipmentItem(player, consumeDurability(item, 1, player));
  }
  /**
   * 锹将泥土转换为土径的事件
   */
  static shovelUseOn(arg: PlayerInteractWithBlockAfterEvent) {
    const [item, player] = [arg.itemStack, arg.player];
    if (!item) return;
    player.playSound("use.grass");
    if (player.getGameMode() === GameMode.Creative) {
      return;
    }
    setEquipmentItem(player, consumeDurability(item, 1, player));
  }
}
