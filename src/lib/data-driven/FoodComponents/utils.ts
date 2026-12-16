import {
  CustomComponentParameters,
  ItemComponentConsumeEvent,
  system
} from "@minecraft/server";
import { FoodComponents } from "./Components";
import { FoodComponentParams } from "./ComponentParams";
import {
  EffectGroups,
  NEGATIVE_EFFECTS,
  NEUTRAL_EFFECTS,
  POSITIVE_EFFECTS
} from "../../common/index";

/**
 * 状态效果表
 */
const foodEffectGroupMap = {
  ALL: [...POSITIVE_EFFECTS, ...NEGATIVE_EFFECTS, ...NEUTRAL_EFFECTS],
  BAD: NEGATIVE_EFFECTS,
  GOOD: POSITIVE_EFFECTS,
  NEUTRAL: NEUTRAL_EFFECTS
} as const;

export function installFoodComponent(food: FoodComponents) {
  system.beforeEvents.startup.subscribe((init) => {
    init.itemComponentRegistry.registerCustomComponent(food.name, {
      onConsume(callback, param) {
        foodOnConsume(callback, param, food);
      }
    });
  });
}

function foodOnConsume(
  callback: ItemComponentConsumeEvent,
  param: CustomComponentParameters,
  food: FoodComponents
) {
  if (food.onConsume) food.onConsume(callback);
  const player = callback.source;
  const p = param.params as FoodComponentParams;
  p.forEach((value) => {
    if (value.clear) {
      if (foodEffectGroupMap[value.clear as EffectGroups]) {
        const remove = foodEffectGroupMap[value.clear as EffectGroups];
        remove.forEach((effect) => {
          player.removeEffect(effect);
        });
      } else {
        player.removeEffect(value.clear);
      }
    }
    if (!value.effect) return;
    if (foodEffectGroupMap[value.effect as EffectGroups]) {
      const groupEffects = foodEffectGroupMap[value.effect as EffectGroups];
      groupEffects.forEach((effect) => {
        player.addEffect(effect, value.duration, {
          showParticles: value.show_particles,
          amplifier: value.amplifier
        });
      });
      return;
    }
    player.addEffect(value.effect, value.duration, {
      showParticles: value.show_particles,
      amplifier: value.amplifier
    });
  });
}
