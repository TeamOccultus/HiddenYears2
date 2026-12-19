import { Dimension, Vector3 } from "@minecraft/server";

/**
 * 自定义战利品表
 */
export abstract class CustomLoot {
  /**
   * @param typeId 战利品对应的唯一标识符
   * @param path 战利品表对应的路径
   */
  constructor(
    readonly typeId: string,
    public path: string
  ) {}
  /**
   * 生成指定的战利品表
   * @param dimension
   * @param location
   * @param path
   */
  abstract loot(dimension: Dimension, location: Vector3, path: string): void;
}
