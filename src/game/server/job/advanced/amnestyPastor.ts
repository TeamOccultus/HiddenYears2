import {
  EntityDamageCause,
  Player,
  system,
  TicksPerSecond
} from "@minecraft/server";
import { ItemConditions } from "@/lib/conditions";
import { Job, JobHitEntityEvent, JobSkill } from "@/lib/job";
import { EntitiesUtils, EntityHealthUtils, getEquipmentItem } from "@/lib/toolkit";
import { getJobDescription } from "../toolkit";
import { RandomEvent } from "@/lib/random";
import { EventBus } from "@occultus/core";


export const amnestyPastor = new Job(
  "hiddenyears:amnesty_pastor",
  { translate: "job.hiddenyears:amnesty_pastor" },
  getJobDescription("hiddenyears:amnesty_pastor"),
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
    ],
  }
);

const skill1 = new JobSkill(
  "hiddenyears:amnesty_pastor_skill_1",
  "hiddenyears:job_skill",
  {
    translate: "skill.amnesty_pastor.1"
  },
  {
    text: "？？？"
  },
  5 * TicksPerSecond
);

const skill2 = new JobSkill(
  "hiddenyears:amnesty_pastor_skill_2",
  "hiddenyears:job_skill",
  {
    translate: "skill.amnesty_pastor.2"
  },
  {
    text: "？？？"
  },
  10 * TicksPerSecond
);

skill2.onRelease((arg) => {
  const player = arg.source;
  new EntitiesUtils(player.dimension, {
    location: player.location,
    maxDistance: 8,
    families: ["player"]
  }).applyEffectData({
    effectType: "minecraft:absorption",
    duration: 30 * TicksPerSecond,
    amplifier: 2
  });
  const handle = system.runInterval(() => {
    if (!skill2.isReleasing(player)) {
      system.clearRun(handle);
      return;
    }
    new EntitiesUtils(player.dimension, {
      location: player.location,
      maxDistance: 8,
      families: ["monster"]
    }).applyDamage(amnestyPastor.getLevel(player) * 0.2, {
      cause: EntityDamageCause.magic,
      damagingEntity: player
    });
  }, 1 * TicksPerSecond);
});

amnestyPastor.config.skills = [skill1, skill2];

EventBus.getInstance().on<JobHitEntityEvent>("job:hit_entity", (arg) => {
  if (arg.job.id !== amnestyPastor.id) return;
  const player = arg.damagingEntity;
  if (!(player instanceof Player)) return;
  new RandomEvent(0.12, () => {
    new EntityHealthUtils(player).heal(amnestyPastor.getLevel(player) * 0.4);
  }).call();
  const hurtEntity = arg.hitEntity;
  if (!hurtEntity.isValid) return;
  let chance = 0.5;
  if (skill2.isReleasing(player)) chance = 1;
  new RandomEvent(chance, () => {
    hurtEntity.addEffect("minecraft:weakness", 15 * TicksPerSecond);
  }).call();
  if (skill1.isReleasing(player)) {
    const damage = 5 + amnestyPastor.getLevel(player) * 1.2;
    hurtEntity.applyDamage(damage, {
      cause: EntityDamageCause.magic,
      damagingEntity: player
    });
    new EntityHealthUtils(player).heal(damage * 0.5);
  }
});