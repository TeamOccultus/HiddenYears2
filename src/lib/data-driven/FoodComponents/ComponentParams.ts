import { EffectGroups } from "../../common/index";

export type FoodComponentParams = FoodEffects[];

/**
 * 食物组件数据
 */
export type FoodEffects = {
  /**
   * 状态效果类型
   *
   * 其可以填形如`ALL`、`GOOD`、`BAD`的状态效果组
   */
  effect: string | EffectGroups;
  /**
   * 状态效果持续时间，以刻为单位 *（20刻=1秒）*
   *
   * 其值必须在范围`[0, 20000000]`内
   */
  duration: number;
  /**
   * 状态效果等级
   */
  amplifier?: number;
  /**
   * 是否展示状态效果粒子
   */
  show_particles?: boolean;
  /**
   * 要移除的状态效果类型
   *
   * 其可以填形如`ALL`、`GOOD`、`BAD`的状态效果组
   */
  clear?: string | EffectGroups;
};
