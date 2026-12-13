/**
 * 带刺方块组件参数配置
 *
 * @example
 * const params: ThornyBlockComponentParams = {
 *   damage: 2,
 *   chance: 0.5,
 *   exclude_entities: ["minecraft:fox", "minecraft:bee"]
 * };
 */
export type ThornyBlockComponentParams = {
  /**
   * 每次触发时造成的伤害值
   */
  damage: number;

  /**
   * 触发伤害的概率
   *
   * 取值范围为 `[0, 1]`，例如 `0.5` 表示 50% 的概率触发
   */
  chance: number;

  /**
   * 不受伤害影响的实体列表
   *
   * 列表中的实体会被豁免，不会受到此方块的伤害
   *
   * @example ["minecraft:fox", "minecraft:bee"]
   */
  exclude_entities?: string[];
};