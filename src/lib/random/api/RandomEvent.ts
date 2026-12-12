import { EventBus, OccultusError } from "@occultus/core";
import { Percent } from "@occultus/math-api";
import { Random } from "./Random";
import { RandomEventTriggerEvent } from "../types/RandomEventTriggerEvent";

/**
 * 一个用于处理概率性事件触发的类，它允许根据设定的概率决定是否执行特定的事件函数
 *
 * 可用事件回调：`random_event:triggered`，事件数据：{@link RandomEventTriggerEvent}
 *
 * @example
 * // 创建一个有 30% 概率触发的事件
 * const randomEvent = new RandomEvent(0.3, () => {
 *   console.log("事件被触发了！");
 * });
 *
 * // 尝试触发事件
 * const triggered = randomEvent.call();
 * console.log(`事件是否被触发: ${triggered}`);
 */
export class RandomEvent {
  /**
   * @param chance 触发该事件的概率，必须为百分数，例如 0.5 表示 50%
   * @param event
   */
  constructor(
    public chance: number,
    public event: () => void
  ) {
    if (!Percent.check(chance)) {
      throw new OccultusError(
        `Invalid chance! Must be between 0 and 1, got: ${chance}`,
        "Random Event"
      );
    }
  }
  /**
   * 调用事件，根据给定的概率决定是否触发事件
   *
   * @return 一个布尔值，表示是否触发了事件
   */
  call(): boolean {
    const result = Random.decimal(1) <= this.chance;
    if (result) {
      this.event();
      EventBus.getInstance().emit<RandomEventTriggerEvent>(
        "random_event:triggered",
        {
          chance: this.chance,
          callback: this.event
        }
      );
    }
    return result;
  }
}
