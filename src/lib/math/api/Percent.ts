export class Percent {
  /**
   * 检查数字是否为百分数
   * @param num 要检查的数字
   * @return 如果数字是百分比，则返回`true`，否则返回`false`
   */
  static check(num: number): boolean {
    return !(num > 1 || num < 0);
  }
  /**
   * 将输入的数字标准化为百分数
   *
   * @param num 需要标准化的数字
   * @returns 标准化后的百分数
   */
  static normalize(num: number): number {
    if (0 <= num && num <= 1) return num;
    return num / 100;
  }
  /**
   * 将数字转换为百分数字符串
   * @param num 需要转换的数字
   * @return 转换后的百分数字符串
   */
  static toString(num: number): string {
    return `${num * 100}%`;
  }
}
