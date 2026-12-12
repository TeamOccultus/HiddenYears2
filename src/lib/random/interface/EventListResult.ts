/**
 * {@link withWeightChance} 的触发结果
 */

export interface EventListResult {
  /**
   * 权重之和
   */
  weightSum: number;
  /**
   * 生成的随机数
   */
  weightRand: number;
  /**
   * 被触发的事件索引
   */
  dataIndex: number;
}
