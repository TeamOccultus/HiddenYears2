import { Vector3 } from "@minecraft/server";

/**
 * 一些常用的三维向量操作方法
 *
 * @license MIT
 * @author Mojang Studios
 */
export class Vector3Utils {
  /**
   * 比较两个三维向量是否相等
   *
   * @param vector1 第一个三维向量。
   * @param vector2 第二个三维向量。
   * @returns 如果两个三维向量都相等，返回`true`，否则返回`false`
   */
  static equals(vector1: Vector3, vector2: Vector3) {
    return (
      vector1.x === vector2.x &&
      vector1.y === vector2.y &&
      vector1.z === vector2.z
    );
  }
  /**
   * 将两个三维向量相加
   *
   * @param vector1 第一个三维向量
   * @param vector2 第二个三维向量
   * @returns 相加后的结果向量
   */
  static add(vector1: Vector3, vector2: Vector3): Vector3 {
    return {
      x: vector1.x + (vector2.x ?? 0),
      y: vector1.y + (vector2.y ?? 0),
      z: vector1.z + (vector2.z ?? 0)
    };
  }
  /**
   * 将两个三维向量相减
   *
   * @param vector1 作被减数的三维向量
   * @param vector2 作减数的三维向量
   * @returns 相加后的结果相减
   */
  static subtract(vector1: Vector3, vector2: Vector3): Vector3 {
    return {
      x: vector1.x - (vector2.x ?? 0),
      y: vector1.y - (vector2.y ?? 0),
      z: vector1.z - (vector2.z ?? 0)
    };
  }
  /**
   * 缩放三维向量
   *
   * @param vector 需要缩放的三维向量
   * @param scale 缩放的倍数
   * @returns 缩放后的三维向量
   */
  static scale(vector: Vector3, scale: number): Vector3 {
    return { x: vector.x * scale, y: vector.y * scale, z: vector.z * scale };
  }
  /**
   * 计算两个向量的点积
   *
   * @param vector1 第一个三维向量
   * @param vector2 第二个三维向量
   * @returns 两个向量的点积
   */
  static dot(vector1: Vector3, vector2: Vector3): number {
    return (
      vector1.x * vector2.x + vector1.y * vector2.y + vector1.z * vector2.z
    );
  }
  /**
   * 计算两个向量的叉积
   *
   * @param vector1 第一个三维向量
   * @param vector2 第二个三维向量
   * @returns 两个向量的叉积
   */
  static cross(vector1: Vector3, vector2: Vector3): Vector3 {
    return {
      x: vector1.y * vector2.z - vector1.z * vector2.y,
      y: vector1.z * vector2.x - vector1.x * vector2.z,
      z: vector1.x * vector2.y - vector1.y * vector2.x
    };
  }
  /**
   * 计算向量的模
   * @param vector
   * @return 向量的模
   */
  static magnitude(vector: Vector3): number {
    return Math.sqrt(vector.x ** 2 + vector.y ** 2 + vector.z ** 2);
  }
  /**
   * 计算两个向量之间的距离
   *
   * @param vector1 第一个三维向量
   * @param vector2 第二个三维向量
   * @return 两个向量之间的距离
   */
  static distance(vector1: Vector3, vector2: Vector3): number {
    return Vector3Utils.magnitude(Vector3Utils.subtract(vector1, vector2));
  }

  /**
   * 标准化一个三维向量。
   *
   * @param vector 需要被标准化的三维向量
   * @returns 标准化后的三维向量
   */
  static normalize(vector: Vector3): Vector3 {
    const mag = Vector3Utils.magnitude(vector);
    return { x: vector.x / mag, y: vector.y / mag, z: vector.z / mag };
  }

  /**
   * 对向量进行向下取整
   *
   * @param vector 需要进行向下取整的三维向量
   * @return
   */
  static floor(vector: Vector3): Vector3 {
    return {
      x: Math.floor(vector.x),
      y: Math.floor(vector.y),
      z: Math.floor(vector.z)
    };
  }
  /**
   * 将向量转换为字符串
   *
   * @param vector 需要转换为字符串的三维向量
   * @param decimals 小数位数
   * @param delimiter 分隔符
   * @returns 转换后的字符串
   */
  static toString(
    vector: Vector3,
    decimals: number = 2,
    delimiter: string = ", "
  ): string {
    const str = [
      vector.x.toFixed(decimals),
      vector.y.toFixed(decimals),
      vector.z.toFixed(decimals)
    ];
    return str.join(delimiter);
  }
  /**
   * 从由 {@link Vector3Utils.toString} 生成的字符串表示中获取一个三维向量，如果格式无效，则返回`undefined`
   *
   * @param str 要解析的字符串
   * @param delimiter 分隔符，默认与 {@link Vector3Utils.toString} 的默认值相同
   */
  static fromString(str: string, delimiter = ","): Vector3 | undefined {
    const parts = str.split(delimiter);
    if (parts.length !== 3) {
      return void 0;
    }
    const output = parts.map((part) => parseFloat(part));
    if (output.some((part) => isNaN(part))) {
      return void 0;
    }
    return { x: output[0], y: output[1], z: output[2] };
  }
  /**
   * 使用线性插值从两个向量构造一个新的向量
   */
  static lerp(vector1: Vector3, vector2: Vector3, t: number): Vector3 {
    return {
      x: vector1.x + (vector2.x - vector1.x) * t,
      y: vector1.y + (vector2.y - vector1.y) * t,
      z: vector1.z + (vector2.z - vector1.z) * t
    };
  }
  /**
   * 使用球面线性插值从两个向量构造一个新的向量
   */
  static slerp(vector1: Vector3, vector2: Vector3, t: number): Vector3 {
    const theta = Math.acos(Vector3Utils.dot(vector1, vector2));
    const sinTheta = Math.sin(theta);
    const ta = Math.sin((1 - t) * theta) / sinTheta;
    const tb = Math.sin(t * theta) / sinTheta;
    return Vector3Utils.add(
      Vector3Utils.scale(vector1, ta),
      Vector3Utils.scale(vector2, tb)
    );
  }
  /**
   * 对两个向量进行逐元素相乘
   */
  static multiply(vector1: Vector3, vector2: Vector3): Vector3 {
    return {
      x: vector1.x * vector2.x,
      y: vector1.y * vector2.y,
      z: vector1.z * vector2.z
    };
  }
  /**
   * 围绕 X 轴逆时针旋转向量（左手法则）
   * @param angle 以弧度表示的角度
   */
  static rotateX(vector: Vector3, angle: number): Vector3 {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    return {
      x: vector.x,
      y: vector.y * cos - vector.z * sin,
      z: vector.z * cos + vector.y * sin
    };
  }
  /**
   * 围绕 Y 轴逆时针旋转向量（左手法则）
   * @param angle 以弧度表示的角度
   */
  static rotateY(vector: Vector3, angle: number): Vector3 {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    return {
      x: vector.x * cos + vector.z * sin,
      y: vector.y,
      z: vector.z * cos - vector.x * sin
    };
  }
  /**
   * 围绕 Z 轴逆时针旋转向量（左手法则）
   * @param angle 以弧度表示的角度
   */
  static rotateZ(vector: Vector3, angle: number): Vector3 {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    return {
      x: vector.x * cos - vector.y * sin,
      y: vector.y * cos + vector.x * sin,
      z: vector.z
    };
  }
}

/**
 * 将三个数字转换为三维向量
 * @param x
 * @param y
 * @param z
 * @return 数字对应的三维向量
 */
export function toVec3(x: number, y: number, z: number): Vector3 {
  return { x: x, y: y, z: z };
}
