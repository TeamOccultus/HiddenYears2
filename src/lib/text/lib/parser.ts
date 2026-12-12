import { Player, RawMessage } from "@minecraft/server";
import { TextProvider } from "../types/TextProvider";

/**
 * 解析 {@link TextProvider} 提供的文本
 * @param text 要解析的文本
 * @param player 看到文本的玩家
 * @return 解析后的字符串或 {@link RawMessage}
 */
export function parseText(
  text: TextProvider,
  player: Player
): string | RawMessage {
  if (typeof text === "function") {
    return text(player);
  }
  return text;
}

/**
 * 将 {@link TextProvider} 解析为 {@link RawMessage}
 * @param text 要解析的文本
 * @param player 看到文本的玩家
 * @return 解析后的 {@link RawMessage}
 */
export function parseToRaw(text: TextProvider, player: Player): RawMessage {
  const parsed = parseText(text, player);
  if (typeof parsed === "string") {
    return { text: parsed };
  }
  return parsed;
}

/**
 * 快速将一条无法确定字符串或 {@link RawMessage} 的文本解析为 {@link RawMessage}
 * @param str
 */
export function simpleToRaw(str: RawMessage | string): RawMessage {
  if (typeof str === "string") {
    return { text: str };
  }
  return str;
}

/**
 * 将数字转换为罗马数字字符串
 * @param num 将要被转换的数字
 * @return 数字对应的罗马数字字符串
 */
export function parseToRomanNumber(num: number): string {
  const romanMap = [
    { value: 1000, symbol: "M" },
    { value: 900, symbol: "CM" },
    { value: 500, symbol: "D" },
    { value: 400, symbol: "CD" },
    { value: 100, symbol: "C" },
    { value: 90, symbol: "XC" },
    { value: 50, symbol: "L" },
    { value: 40, symbol: "XL" },
    { value: 10, symbol: "X" },
    { value: 9, symbol: "IX" },
    { value: 5, symbol: "V" },
    { value: 4, symbol: "IV" },
    { value: 1, symbol: "I" }
  ];

  let result = "";
  for (const { value, symbol } of romanMap) {
    while (num >= value) {
      result += symbol;
      num -= value;
    }
  }
  return result;
}

/**
 * 将包含多行文本的本地化字符串解析为单行文本
 * @param str 将会被解析的本地化字符串
 * @returns 
 */
export function toOneLine(str: string): string {
  if (!str.includes("%")) return str;
  return str.split("%")[1].replaceAll("\n", "");
}
