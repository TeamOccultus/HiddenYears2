import { Entity, Player, system, world } from "@minecraft/server";
import { VirtualEffectType } from "../enums/VirtualEffectType";
import { effectNoticer } from "./ActionBarNoticer";
import { EventBus } from "@occultus/core";
import { VirtualEffectEvent } from "./EventData";
import { TextProvider } from "../../text/types/TextProvider";

/**
 * 模拟一个可以添加到实体上的状态效果
 */
export class VirtualEffect {
  /**
   * @param id 状态效果的 ID
   * @param updateTick 设置状态效果更新的间隔，推荐设置的大一些以避免游戏卡顿
   * @param name 状态效果的名称
   * @param type 状态效果的类型（正面、负面、中性）
   */
  constructor(
    readonly id: string,
    readonly updateTick = 1,
    readonly name: TextProvider,
    public type?: VirtualEffectType
  ) {
    world.afterEvents.playerSpawn.subscribe((event) => {
      if (!event.initialSpawn) return;
      const player = event.player;
      player.setDynamicProperty(`${this.id}:runner`, undefined);
      player.setDynamicProperty(`${this.id}:amplifier`, undefined);
      player.setDynamicProperty(`${this.id}:start_time`);
      player.setDynamicProperty(`${this.id}:remain_time`);
    });
  }
  /**
   * 向实体添加该状态效果
   * @param entity 要添加状态效果的实体
   * @param duration 效果持续时间，以刻为单位 *（20刻=1秒）*
   * @param amplifier 效果的等级（0为代表1级）
   * @return 本次添加操作是否成功
   */
  add(entity: Entity, duration: number, amplifier = 0): boolean {
    const bus = EventBus.getInstance();
    if (this.getRunnerId(entity)) {
      return false;
    }
    bus.emit<VirtualEffectEvent>("effect:add", {
      amplifier: amplifier,
      effect: this,
      entity: entity
    });
    const runner = system.runInterval(() => {
      if (!entity.isValid) {
        return;
      }
      bus.emit<VirtualEffectEvent>("effect:update", {
        amplifier: amplifier,
        effect: this,
        entity: entity
      });
    }, this.updateTick);
    entity.setDynamicProperty(`${this.id}:runner`, runner);
    entity.setDynamicProperty(`${this.id}:amplifier`, amplifier);
    entity.setDynamicProperty(`${this.id}:start_time`, world.getAbsoluteTime());
    entity.setDynamicProperty(`${this.id}:remain_time`, duration);
    if (entity instanceof Player) {
      effectNoticer.addEffectData(entity, this, amplifier);
    }
    system.runTimeout(() => {
      system.clearRun(runner);
      if (entity.isValid) {
        entity.setDynamicProperty(`${this.id}:runner`);
        entity.setDynamicProperty(`${this.id}:amplifier`);
        entity.setDynamicProperty(`${this.id}:start_time`);
        entity.setDynamicProperty(`${this.id}:remain_time`);
      }
      bus.emit<VirtualEffectEvent>("effect:timeout", {
        amplifier: amplifier,
        effect: this,
        entity: entity
      });
    }, duration);
    return true;
  }
  /**
   * 向实体移除该状态效果
   * @param entity 要移除效果的实体
   * @return 本次移除操作是否成功
   * @throws 如果 Runner ID 数据类型不是 number 或 undefined，则抛出错误
   */
  remove(entity: Entity): boolean {
    if (!entity.isValid) return false;
    if (!this.getRunnerId(entity)) return false;
    const runner = entity.getDynamicProperty(`${this.id}:runner`);
    if (typeof runner !== "number") {
      return false;
    }
    system.clearRun(runner);
    entity.setDynamicProperty(`${this.id}:runner`);
    entity.setDynamicProperty(`${this.id}:start_time`);
    entity.setDynamicProperty(`${this.id}:remain_time`);
    EventBus.getInstance().emit<VirtualEffectEvent>("effect:remove", {
      amplifier: -1,
      effect: this,
      entity: entity
    });
    return true;
  }
  /**
   * 获取该状态效果相关的的 SystemRunner ID
   * @return SystemRunner ID
   * @private
   */
  private getRunnerId(entity: Entity): number | undefined {
    const runner = entity.getDynamicProperty(`${this.id}:runner`);
    if (!runner) {
      return undefined;
    }
    if (typeof runner !== "number") {
      throw new Error(
        `Runner ID 数据类型无效，期望的数据类型：number，实际的数据类型：${typeof runner}`
      );
    }
    return runner;
  }
  /**
   * 获取该状态效果的等级
   * @return 实体的状态效果等级
   */
  getAmplifier(entity: Entity): number | undefined {
    const amp = entity.getDynamicProperty(`${this.id}:amplifier`);
    if (!amp) {
      return undefined;
    }
    if (typeof amp !== "number") {
      throw new Error(
        `Amplifier 数据类型无效，期望的数据类型：number，实际的数据类型：${typeof amp}`
      );
    }
    return amp;
  }
  getRemainTicks(entity: Entity): number {
    const startTime = entity.getDynamicProperty(`${this.id}:start_time`);
    const duration = entity.getDynamicProperty(`${this.id}:remain_time`);
    if (typeof startTime !== "number" || typeof duration !== "number") return 0;
    return startTime + duration - world.getAbsoluteTime();
  }
}
