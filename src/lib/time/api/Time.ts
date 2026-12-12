import { MoonPhase, world } from "@minecraft/server";
import { TimeSpec } from "../enums/TimeSpec";
import { OccultusError } from "@occultus/core";

/**
 * 时间 API，用于获取当前计算机时间、不同时区的计算机时间、当前游戏时间以及当前游戏时间段
 */
export class Time {
  /**
   * 获取当前计算机时间，这将会返回一个 GMT 0000 时区的时间
   * @returns
   */
  static getComputerTime() {
    return new Date();
  }
  /**
   * 获取不同时区的计算机时间
   * @param i 从标准时间开始增加或减少的小时数
   * @example
   * console.log("标准时间："+ Time.getComputerTime());
   * console.log("北京时间（UTC +8）：" + Time.getLocalTime(8));
   * console.log("美国太平洋标准时间：" + Time.getLocalTime(-8));
   */
  static getLocalTime(i: number): Date {
    const d = new Date();
    const len = d.getTime();
    const offset = d.getTimezoneOffset() * 60000;
    const utcTime = len + offset;
    return new Date(utcTime + 3600000 * i);
  }
  /**
   * 获取当前游戏时间
   * @returns 当前游戏时间
   */
  static getGameTime(): number {
    return world.getTimeOfDay();
  }
  /**
   * 获取当前游戏时间段
   * @returns 游戏时间段枚举值，可能的返回值包括：
   *
   *  - TimeSpec.MORNING: 早晨时间段
   *  - TimeSpec.NOON: 中午时间段
   *  - TimeSpec.SUNSET: 日落时间段
   *  - TimeSpec.NIGHT: 夜晚时间段
   *  - TimeSpec.SUNRISE: 日出时间段
   *
   * @throws 如果无法解析时间，则抛出错误，错误信息包含当前时间值。
   */
  static getGameTimeSpec(): TimeSpec {
    const time = Time.getGameTime();
    if (time < 6000) return TimeSpec.Morning;
    if (time >= 6000 && time < 11000) return TimeSpec.Noon;
    if (time >= 11000 && time < 13800) return TimeSpec.Sunset;
    if (time >= 13800 && time < 22200) return TimeSpec.Night;
    if (time >= 22200) return TimeSpec.Sunrise;
    throw new OccultusError(
      "Failed to parse time! Get time:" + time,
      "Time Parser"
    );
  }
}
