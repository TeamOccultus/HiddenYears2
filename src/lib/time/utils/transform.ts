import { TicksPerSecond } from "@minecraft/server";

/**
 * 将秒转换为游戏刻
 * @param tick 要转换的秒数
 * @return 转换后的游戏刻
 */
export function toTick(seconds: number): number {
  return seconds * TicksPerSecond;
}

/**
 * 将游戏刻转换为秒
 * @param tick 要转换的游戏刻
 * @return 转换后的秒数
 */
export function toSecond(tick: number): number {
  return tick / TicksPerSecond;
}
