/**
 * 特定伤害参数配置
 *
 * @example
 * const params: SpecificDamageParams = [
 *   { family: "zombie", damage: 10 },
 *   { family: "skeleton", damage: [5, 15] }
 * ];
 */
export type SpecificDamageParams = SpecificDamageType[];

/**
 * 描述对某一实体族造成的伤害值
 */
export type SpecificDamageType = {
  /**
   * 目标实体族
   */
  family: string;

  /**
   * 造成的伤害值
   *
   * - 传入 `number` 时，表示固定伤害值
   * - 传入 `[number, number]` 时，表示伤害范围 `[最大值, 最小值]`
   *
   * @example
   * 10          // 固定 10 点伤害
   * [15, 5]     // 5 到 15 之间的随机伤害
   */
  damage: number | [number, number];
};