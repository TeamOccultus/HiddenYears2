import { EventBus, OccultusError } from "@occultus/core";
import { EventListData } from "../interface/EventListData";
import { EventListResult } from "../interface/EventListResult";
import { Random } from "./Random";
import { EventListTriggerEvent } from "../types/EventListTriggerEvent";

/**
 * 一个用于管理加权事件列表的类，它允许根据权重触发随机事件，并返回触发结果的相关信息
 *
 * 可用事件回调：`event_list:triggered`，事件数据：{@link EventListTriggerEvent}
 * 
 * @example
 * // 创建事件列表数据
 * const eventData: EventListData[] = [
 *   { weight: 10, event: () => console.log("事件1触发") },
 *   { weight: 30, event: () => console.log("事件2触发") },
 *   { weight: 60, event: () => console.log("事件3触发") }
 * ];
 *
 * // 创建事件列表实例
 * const eventList = new EventList(eventData);
 *
 * // 调用事件
 * const result = eventList.call();
 * console.log(`触发事件索引: ${result.dataIndex}, 权重总和: ${result.weightSum}, 随机权重值: ${result.weightRand}`);
 */
export class EventList {
  /**
   * @param data 该事件列表的数据
   */
  constructor(public data: EventListData[]) {}
  /**
   * 调用事件，根据给定的权重决定触发何种事件
   *
   * **注意：如果所有事件权重都为 0，会导致无法触发任何事件**
   *
   * @returns 该函数运行的结果
   * @throws 如果找不到要调用的事件，则抛出错误
   */
  call(): EventListResult {
    let weightSum = 0;
    for (const event of this.data) {
      weightSum += event.weight;
    }
    const randValue = Random.integer(weightSum - 1);
    let remaining = randValue;
    for (let i = 0; i < this.data.length; i++) {
      const item = this.data[i];
      if (remaining < item.weight) {
        item.event?.();
        EventBus.getInstance().emit<EventListTriggerEvent>("event_list:triggered", {
          callback: item.event!,
          weightSum: weightSum,
          weightRand: randValue,
          dataIndex: i
        });
        return {
          weightSum: weightSum,
          weightRand: randValue,
          dataIndex: i
        };
      }
      remaining -= item.weight;
    }
    throw new OccultusError("Cannot find the event to call!", "Event List");
  }
}
