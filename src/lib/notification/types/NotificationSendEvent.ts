import { Player } from "@minecraft/server";
import { TextProvider } from "@occultus/text-api";

/**
 * 吐司信息发送后的事件
 */
export type NotificationSendEvent = {
  /**
   * 接收到消息的玩家
   */  
  readonly player: Player;
  /**
   * 消息内容
   */
  readonly content: TextProvider;
};
