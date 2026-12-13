import { Player, world } from "@minecraft/server";
import { EventBus, ModInitializer } from "@occultus/core";
import { parseText, TextProvider } from "@occultus/text-api";
import { NotificationSendEvent } from "../types/NotificationSendEvent";

function getPropertyId() {
  const init = ModInitializer.getInitializer();
  return `${init.getModId()}:playedVersion`;
}

/**
 * 更新通知类，用于在玩家登录时检查并显示版本更新通知
 * 
 * 可用事件回调：`notification:send`，事件数据：{@link NotificationSendEvent}
 *
 * **请调用 {@link UpdateNotification.register()} 方法使其可以被正常发送！**
 */
export class UpdateNotification {
  /**
   * 该通知是否已经被注册
   */
  private registered = false;
  /**
   * 创建更新通知实例
   * @param message 提供通知文本的函数或对象
   *
   */
  constructor(public message: TextProvider) {}
  /**
   * 强制向指定玩家发送更新通知消息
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
   * 注册更新通知
   *
   * @throws 当模组尚未初始化时抛出 OccultusError
   */
  register() {
    if (this.registered) {
      console.warn("[UpdateNotification] Already registered, skipping...");
      return;
    }
    const init = ModInitializer.getInitializer();
    world.afterEvents.playerSpawn.subscribe((event) => {
      const version = event.player.getDynamicProperty(getPropertyId());
      if (version !== init.getVersion()) {
        this.send(event.player);
        event.player.setDynamicProperty(getPropertyId(), init.getVersion());
      }
    });
    this.registered = true;
  }
}
