import {
  positiveEffectsId,
  negativeEffectsId,
  neutralEffectsId
} from "./EffectList";

/**
 * 状态效果组
 * @category Stable
 * @since 1.0.0
 * @see https://zh.minecraft.wiki/w/状态效果
 */
export enum EffectGroups {
  /**
   * 正面效果
   */
  Good = "GOOD",
  /**
   * 负面效果
   */
  Bad = "BAD",
  /**
   * 中性效果
   */
  Neutral = "NEUTRAL",
  /**
   *
   * 所有效果
   */
  All = "ALL"
}

export const effectGroupMap = {
  [EffectGroups.All]: [...positiveEffectsId, ...negativeEffectsId],
  [EffectGroups.Bad]: negativeEffectsId,
  [EffectGroups.Good]: positiveEffectsId,
  [EffectGroups.Neutral]: neutralEffectsId
};
