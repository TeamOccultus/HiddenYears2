import { EntityDamageCause, Player, TicksPerSecond } from "@minecraft/server";
import { getJobDescription } from "../toolkit";
import { ItemConditions } from "@lib/conditions";
import { Job, JobHitEntityEvent, JobSkill } from "@lib/job";
import { EntityHealthUtils, EntitiesUtils } from "@lib/toolkit";
import { EventBus } from "@occultus/core";


export const berserker = new Job(
  "hiddenyears:berserker",
  { translate: "job.hiddenyears:berserker" },
  getJobDescription("hiddenyears:berserker"),
  {
    maxLevel: 15,
    upgradeCondition: [
      {
        min: 0,
        max: 5,
        condition: [new ItemConditions("hiddenyears:magic_dust", 12, true)]
      },
      {
        min: 6,
        max: 10,
        condition: [new ItemConditions("hiddenyears:magic_origin", 15, true)]
      },
      {
        min: 11,
        max: 15,
        condition: [new ItemConditions("hiddenyears:magic_origin", 25, true)]
      }
    ]
  }
);

const skill1 = new JobSkill(
  "hiddenyears:berserker_skill_1",
  "hiddenyears:job_skill",
  {
    translate: "skill.berserker.1"
  },
  {
    text: "？？？"
  },
  5 * TicksPerSecond
);

const skill2 = new JobSkill(
  "hiddenyears:berserker_skill_2",
  "hiddenyears:job_skill",
  {
    translate: "skill.berserker.2"
  },
  {
    text: "？？？"
  },
  10 * TicksPerSecond
);

skill1.onRelease((arg) => {
  const player = arg.source;
  new EntityHealthUtils(player).damageWithAmplifier(0.2);
  const damage =
    (5 + berserker.getLevel(player) * 20) / new EntityHealthUtils(player).current
  new EntitiesUtils(player.dimension, {
    location: player.location,
    maxDistance: 6,
    families: ["monster"]
  }).applyDamage(damage, {
    damagingEntity: player,
    cause: EntityDamageCause.entityAttack
  });
});

skill2.onRelease((arg) => {
  const player = arg.source;
 new EntityHealthUtils(player).damageWithAmplifier(0.3);
});

berserker.config.skills = [skill1, skill2];

EventBus.getInstance().on<JobHitEntityEvent>("job:hit_entity", (arg) => {
  if (arg.job.id !== berserker.id) return;
  const hurtEntity = arg.hitEntity;
  if (!hurtEntity.isValid) return;
  const player = arg.damagingEntity;
  if (!(player instanceof Player)) return;
  const healthComponent = player.getComponent("minecraft:health");
  if (!healthComponent) return;
  const damagedAmount =
    healthComponent.effectiveMax - healthComponent.currentValue;
  hurtEntity.applyDamage(damagedAmount * 0.8);
  // 在技能 2 发动期间，对目标造成额外伤害
  if (skill2.isReleasing(player)) {
    const currentHealth = new EntityHealthUtils(player).current;
    if (currentHealth > 5) {
      const damage = (berserker.getLevel(player) * 30) / (currentHealth - 5);
      hurtEntity.applyDamage(damage, {
        cause: EntityDamageCause.entityAttack,
        damagingEntity: player
      });
      return;
    }
    const damage = berserker.getLevel(player) * 4.5;
    hurtEntity.applyDamage(damage, {
      cause: EntityDamageCause.entityAttack,
      damagingEntity: player
    });
  }
});
