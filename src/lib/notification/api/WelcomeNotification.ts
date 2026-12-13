import { Player, world } from "@minecraft/server";
import { EventBus } from "@occultus/core";
import { parseText, TextProvider } from "@occultus/text-api";
import { NotificationSendEvent } from "../types/NotificationSendEvent";

/**
 * 欢迎通知类，用于在玩家首次进入世界时发送欢迎消息
 * 
 * 可用事件回调：`notification:send`，事件数据：{@link NotificationSendEvent}
 *
 * **请调用 {@link WelcomeNotification.register()} 方法使其可以被正常发送！**
 */
export class WelcomeNotification {
  /**
   * 该通知是否已经被注册
   */
  private registered = false;
  /**
   * 创建欢迎通知实例
   * @param message 提供欢迎文本的函数或对象
   */
  constructor(public message: TextProvider) {}

  /**
   * 强制向指定玩家发送欢迎消息
   * @param player 目标玩家对象
   */
  send(player: Player) {
    player.sendMessage(parseText(this.message, player));
    EventBus.getInstance().emit<NotificationSendEvent>("notification:send", {
      player: player,
      content: this.message
    });
  }
  /**
   * 注册欢迎消息
   */
  register() {
    if (this.registered) {
      console.warn("[WelcomeNotification] Already registered, skipping...");
      return;
    }
    world.afterEvents.playerSpawn.subscribe((event) => {
      if (event.initialSpawn) {
        this.send(event.player);
      }
    });
    this.registered = true;
  }
}
