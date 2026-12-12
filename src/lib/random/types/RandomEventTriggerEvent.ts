/**
 * 随机事件触发时的事件回调
 */
export type RandomEventTriggerEvent = {
  /**
   * 触发概率
   */
  chance: number;
  callback: () => void;
};
