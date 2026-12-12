/**
 * 事件列表触发时的事件回调
 */
export type EventListTriggerEvent = {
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
  callback: () => void;
};
