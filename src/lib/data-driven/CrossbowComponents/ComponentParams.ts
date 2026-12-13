/**
 * 弩的拉弦状态等级
 *
 * - `"standby"`：待机状态，弩未拉弦
 * - `"loaded"`：已装填状态，弩已拉弦并准备发射
 */
export type CrossbowPullingLevels = "standby" | "loaded";

/**
 * 弩组件参数配置
 *
 * 用于定义弩的拉弦状态、升级所需物品以及可用的弹药类型。
 *
 * @example
 * const params: CrossbowComponentParams = {
 *   pulling_level: "standby",
 *   next_level_item: "mypack:crossbow_loaded",
 *   ammunitions: ["minecraft:arrow", "minecraft:spectral_arrow"]
 * };
 */
export type CrossbowComponentParams = {
  /**
   * 当前弩的拉弦状态等级
   */
  pulling_level: CrossbowPullingLevels;

  /**
   * 拉弦到下一等级所需的物品 ID
   */
  next_level_item: string;

  /**
   * 可用的弹药类型列表
   *
   * @example
   * ["minecraft:arrow", "minecraft:spectral_arrow"]
   */
  ammunitions: string[];
};
