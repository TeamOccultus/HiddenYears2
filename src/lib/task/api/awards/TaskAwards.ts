import { Player } from "@minecraft/server";
import { TextProvider } from "../../../text/index";

/**
 * 任务奖励抽象基类
 *
 * 该类定义了游戏中任务奖励系统的基础结构，用于管理和分发各种类型的任务奖励，所有具体的奖励类型（如经验奖励、物品奖励、货币奖励等）都应继承此抽象类。
 */
export abstract class TaskAwards {
  /**
   * @param data 奖励数据
   */
  constructor(protected data: unknown) {}
  /**
   * 向玩家发放奖励
   * @param player
   */
  abstract give(player: Player): void;
  /**
   * 获取提示文本
   */
  abstract getTextProvider(): TextProvider;
}
