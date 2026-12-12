/**
 * Minecraft 文本格式化代码枚举
 */
export enum Format {
  /** 加粗 §l */
  bold = "§l",
  /** 斜体 §o */
  italics = "§o",
  /** 
   * 下划线 §n
   * @deprecated 由于 Mojang 渲染问题，不推荐使用
   */
  underline = "§n",
  /** 
   * 删除线 §n
   * @deprecated 由于 Mojang 渲染问题，不推荐使用
   */
  strikeThrough = "§m",
  /** 随机字符 §k (非 Mojangles 字体显示为 .......) */
  random = "§k",
  /** 重置所有格式和颜色 §r */
  reset = "§r",
  /** 换行 §r */
  newLine = "\n"
}

/**
 * 创建数个空白行
 * @param count 空白行的数量
 * @return 一个包含空白行的字符串
 */
export function createBlankLine(count: number = 1) {
  const arr: string[] = ["\n"];
  for (let i = 0; i < count; i++) {
    arr.push("\n");
  }
  return arr.join("");
}
