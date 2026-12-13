/**
 * 范围相关方法的类
 */
export class NumberRangeUtils {
  private constructor() {}
  /**
   * 返回某一数字是否在某一范围内
   * @param value 要判断的数字
   * @param min 范围的最小值
   * @param max 范围的最大值
   * @return 如果在范围内返回`true`，否则返回`false`
   */
  static isInRange(value: number, min: number, max: number): boolean {
    return value >= min && value <= max;
  }
}
