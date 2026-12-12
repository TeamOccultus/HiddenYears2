/**
 * {@link withWeightChance} 的权重和事件数据
 */

export interface EventListData {
  /**
   * 触发该事件的权重
   */
  weight: number;
  /**
   * 要触发的事件
   */
  event?: () => void;
}
