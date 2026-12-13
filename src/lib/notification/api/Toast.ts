import { Player, world } from "@minecraft/server";
import { EventBus } from "@occultus/core";
import { TextProvider, parseToRaw } from "@occultus/text-api";
import { ToastSendEvent } from "../types/ToastSendEvent";

/**
 * 一个基于 OpenToast 实现的吐司通知
 *
 * **IMPORTANT: 此 API 必须搭配必要的客户端资源**
 * 
 * 可用事件回调：`toast:send`，事件数据：{@link ToastSendEvent}
 * @example
 * new Toast("测试内容", "textures/items/apple").send(player);
 */
export class Toast {
  /**
   * @param content 通知消息，推荐不超过两行
   * @param iconPath 通知图标路径
   */
  constructor(
    readonly content: TextProvider,
    readonly iconPath: string
  ) {}
  /**
   * 向玩家发送吐司通知
   * @param player
   */
  send(player: Player) {
    player.onScreenDisplay.setTitle(
      {
        rawtext: [{ text: "toast:" }, parseToRaw(this.content, player)]
      },
      {
        subtitle: `toast:${this.iconPath}`,
        fadeInDuration: 0,
        fadeOutDuration: 0,
        stayDuration: 1
      }
    );
    EventBus.getInstance().emit<ToastSendEvent>("toast:send", {
      player: player,
      content: this.content,
      iconPath: this.iconPath
    });
  }
  /**
   * 向所有玩家发送吐司通知
   */
  sendToWorld() {
    world.getAllPlayers().forEach((player) => this.send(player));
  }
}
