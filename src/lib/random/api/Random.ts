import { OccultusError } from "@occultus/core";

/**
 * 一个随机数或 UUID 生成器类
 */
export class Random {
  /**
   * 生成随机整数。如果 max > min，会产生未定义的结果
   * @param max 最大值（包含），小数部分将被向下取整
   * @param min 最小值（包含），小数部分将被向下取整，默认为0
   * @return 在最小值和最大值之间的一个随机整数
   * @throws 如果`max`<`min`，则抛出`OccultusError`
   */
  static integer(max: number, min = 0): number {
    if (max < min) {
      throw new OccultusError(
        `Max (${max}) must be greater than or equal to min (${min})!`
      );
    }
    max = Math.floor(max);
    min = Math.floor(min);
    return Math.floor(Math.random() * (max - min + 1) + min);
  }

  /**
   * 生成随机小数。如果 max > min，会产生未定义的结果
   *
   * 注：因为 Math.random() 生成的是 [0,1) 的小数，所以很难做到理论上完美。但是够用
   * @param max 最大值（不包含）
   * @param min 最小值（包含），默认为0
   * @return 在最小值和最大值之间的一个随机小数
   * @throws 如果`max`<`min`，则抛出`OccultusError`
   */
  static decimal(max: number, min = 0): number {
    if (max < min) {
      throw new OccultusError(
        `Max (${max}) must be greater than or equal to min (${min})!`
      );
    }
    return Math.random() * (max - min) + min;
  }

  /**
   * 生成一个 UUID (version 4)
   * 按照 RFC 9562 实现。https://www.rfc-editor.org/rfc/rfc9562#name-uuid-version-4
   * @return 一个字符串形式的 UUID。
   */
  static UUID(): string {
    let result = "";
    for (let i = 0; i < 16; i++) {
      let randomByte = Math.floor(Math.random() * 256);
      if (i == 6) randomByte = (randomByte & 0x0f) | 0x40;
      else if (i == 8) randomByte = (randomByte & 0x3f) | 0x80;
      result += randomByte.toString(16).padStart(2, "0");
      if (i == 3 || i == 5 || i == 7 || i == 9) {
        result += "-";
      }
    }
    return result;
  }
}
