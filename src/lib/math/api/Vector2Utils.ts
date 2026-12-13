import { Vector2, Vector3 } from "@minecraft/server";

/**
 * 一些常用的二维向量操作方法
 *
 * @license MIT
 * @author Mojang Studios
 */
export class Vector2Utils {
  /**
   * 比较两个二维向量是否相等
   *
   * @param vector1 第一个二维向量。
   * @param vector2 第二个二维向量。
   * @returns 如果两个二维向量都相等，返回`true`，否则返回`false`
   */
  static equals(vector1: Vector2, vector2: Vector2) {
    return vector1.x === vector2.x && vector1.y === vector2.y;
  }
  /**
   * 将两个二维向量相加
   *
   * @param vector1 第一个二维向量
   * @param vector2 第二个二维向量
   * @returns 相加后的结果向量
   */
  static add(vector1: Vector2, vector2: Vector2): Vector2 {
    return {
      x: vector1.x + (vector2.x ?? 0),
      y: vector1.y + (vector2.y ?? 0)
    };
  }
  /**
   * 将两个二维向量相减
   *
   * @param vector1 作被减数的二维向量
   * @param vector2 作减数的二维向量
   * @returns 相加后的结果相减
   */
  static subtract(vector1: Vector2, vector2: Vector2): Vector2 {
    return {
      x: vector1.x - (vector2.x ?? 0),
      y: vector1.y - (vector2.y ?? 0)
    };
  }
  /**
   * 缩放二维向量
   *
   * @param vector 需要缩放的二维向量
   * @param scale 缩放的倍数
   * @returns 缩放后的二维向量
   */
  static scale(vector: Vector2, scale: number): Vector2 {
    return { x: vector.x * scale, y: vector.y * scale };
  }
  /**
   * 对向量进行向下取整
   *
   * @param vector 需要进行向下取整的二维向量
   * @return
   */
  static floor(vector: Vector2): Vector2 {
    return {
      x: Math.floor(vector.x),
      y: Math.floor(vector.y)
    };
  }
  /**
   * 将向量转换为字符串
   *
   * @param vector 需要转换为字符串的二维向量
   * @param decimals 小数位数
   * @param delimiter 分隔符
   * @returns 转换后的字符串
   */
  static toString(
    vector: Vector3,
    decimals: number = 2,
    delimiter: string = ", "
  ) {
    const str = [vector.x.toFixed(decimals), vector.y.toFixed(decimals)];
    return str.join(delimiter ?? ", ");
  }
  /**
   * 从由 {@link Vector2Utils.toString} 生成的字符串表示中获取一个二维向量，如果格式无效，则返回`undefined`
   *
   * @param str 要解析的字符串
   * @param delimiter 分隔符，默认与 {@link Vector3Utils.toString} 的默认值相同
   */
  static fromString(str: string, delimiter = ","): Vector2 | undefined {
    const parts = str.split(delimiter);
    if (parts.length !== 2) {
      return void 0;
    }
    const output = parts.map((part) => parseFloat(part));
    if (output.some((part) => isNaN(part))) {
      return void 0;
    }
    return { x: output[0], y: output[1] };
  }
}

/**
 * 将数字转换为二维向量
 * @param x
 * @param y
 * @returns 数字对应的二维向量
 */
export function toVec2(x: number, y: number): Vector2 {
  return { x: x, y: y };
}
