import {
  Entity,
  EntityComponentTypes,
  EntityHealthComponent
} from "@minecraft/server";
import { OccultusError } from "@occultus/core";

export class EntityHealthUtils {
  private readonly component: EntityHealthComponent;
  public constructor(entity: Entity) {
    this.component =
      entity.getComponent(EntityComponentTypes.Health) ??
      (() => {
        throw new OccultusError(
          `Entity ${entity.typeId} (id ${entity.id}) 没有 EntityHealthComponent!`
        );
      })();
  }
  // 对于 component 方法的重载，便于直接代替原来的 component
  public get current() {
    return this.component.currentValue;
  }
  public set current(value: number) {
    this.component.setCurrentValue(value);
  }
  public get default() {
    return this.component.defaultValue;
  }
  public get max() {
    return this.component.effectiveMax;
  }
  public get min() {
    return this.component.effectiveMin;
  }
  public reset() {
    this.component.resetToDefaultValue();
  }
  public setMax() {
    this.component.resetToMaxValue();
  }
  public setMin() {
    this.component.resetToMinValue();
  }
  // 重载结束
  /**
   * 恢复实体的生命值
   * @param amount 恢复的生命值。小于 0 时为未定义行为
   * @return 治愈后的生命值
   */
  public heal(value: number): number {
    const newValue = this.current + value;
    return (this.current = Math.min(newValue, this.max));
  }
  /**
   * 消耗实体生命值，这一行为不会被视为攻击
   * @param value 伤害大小。小于 0 时为未定义行为
   * @returns
   */
  public damage(value: number) {
    const newValue = this.current - value;
    return (this.current = Math.max(newValue, this.min));
  }
  /**
   * 以指定倍率消耗实体的生命值，这一行为不会被视为攻击
   * @param amplifier 消耗生命的倍率，例如`0.8`将会被视为消耗实体当前 80% 的生命值
   * @returns
   */
  public damageWithAmplifier(amplifier: number): number {
    return this.damage(this.current * amplifier);
  }
}
