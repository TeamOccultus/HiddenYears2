import { RawMessage, Player } from "@minecraft/server";
import { parseText } from "../lib/parser";

/**
 * 用于为脚本表单提供文本的类型，可以为字符串、{@link RawMessage}，或返回字符串或 {@link RawMessage} 的函数
 *
 * 可以使用 {@link parseText} 函数解析文本
 */
export type TextProvider =
  | string
  | RawMessage
  | ((player: Player) => string | RawMessage);
