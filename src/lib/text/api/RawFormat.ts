import { RawMessage } from "@minecraft/server";
import { Color } from "./Color";
import { Format } from "./Format";

export class RawFormat {
  private constructor() {}
  /**
   * 生成颜色格式
   * @param color 颜色枚举值
   * @returns 字符串或 RawMessage 对象
   *
   * @example
   * RawFormat.color(Color.red) // { text: "§c" }
   * RawFormat.color(Color.red, false) // "§c"
   */
  static color(color: Color): RawMessage {
    return { text: color };
  }

  /**
   * 生成格式代码
   * @param format 格式枚举值
   * @param raw 是否返回 RawMessage 格式，默认 true
   * @returns 字符串或 RawMessage 对象
   *
   * @example
   * RawFormat.format(Format.bold) // { text: "§l" }
   * RawFormat.format(Format.bold, false) // "§l"
   */
  static format(format: Format): RawMessage {
    return { text: format };
  }
}
