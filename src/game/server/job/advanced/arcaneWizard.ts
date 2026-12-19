import {
  EntityDamageCause,
  Player,
  system,
  TicksPerSecond
} from "@minecraft/server";
import { getJobDescription } from "../toolkit";
import { ItemConditions } from "@lib/conditions";
import { Job, JobCauseDamageEvent, JobSkill } from "@lib/job";
import { RandomEvent } from "@lib/random";
import { EntityHealthUtils, EntitiesUtils } from "@lib/toolkit";
import { EventBus } from "@occultus/core";


export const arcaneWizard = new Job(
  "hiddenyears:arcane_wizard",
  { translate: "job.hiddenyears:arcane_wizard" },
  getJobDescription("hiddenyears:arcane_wizard"),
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
  "hiddenyears:arcane_wizard_skill_1",
  "hiddenyears:job_skill",
  {
    translate: "skill.arcane_wizard.1"
  },
  {
    text: "？？？"
  },
  0
);

const skill2 = new JobSkill(
  "hiddenyears:arcane_wizard_skill_2",
  "hiddenyears:job_skill",
  {
    translate: "skill.arcane_wizard.2"
  },
  {
    text: "？？？"
  },
  15 * TicksPerSecond
);

// 对半径 5 格内敌人造成 等级*2.0 的神圣伤害，同时回复自身等级*0.8 的生命值。
skill1.onRelease((arg) => {
  const player = arg.source;
  new EntityHealthUtils(player).heal(arcaneWizard.getLevel(player) * 0.8);
  new EntitiesUtils(player.dimension, {
    location: player.location,
    maxDistance: 5,
    families: ["monster"]
  }).applyDamage(arcaneWizard.getLevel(player) * 2.0, {
    cause: EntityDamageCause.none
  });
});

// 生成持续 15 秒的神圣领域，
// 领域内法术伤害提升等级*0.6，敌方受到每秒等级*0.5 的持续神圣伤害。
skill2.onRelease((arg) => {
  const player = arg.source;
  const handle = system.runInterval(() => {
    if (!skill2.isReleasing(player)) {
      system.clearRun(handle);
      return;
    }
    new EntitiesUtils(player.dimension, {
      location: player.location,
      maxDistance: 10,
      families: ["monster"]
    }).applyDamage(arcaneWizard.getLevel(player) * 0.5, {
      cause: EntityDamageCause.magic,
      damagingEntity: player
    });
  }, 1 * TicksPerSecond);
});

arcaneWizard.config.skills = [skill1, skill2];

EventBus.getInstance().on<JobCauseDamageEvent>("job:cause_damage", (arg) => {
  if (arg.job.id !== arcaneWizard.id) return;
  if (arg.damageSource.cause !== EntityDamageCause.magic) return;
  const player = arg.damageSource.damagingEntity;
  if (!(player instanceof Player)) return;
  new RandomEvent(0.15, () => {
    player.addEffect("minecraft:absorption", 10, { amplifier: 1 });
  }).call();
  if (skill2.isReleasing(player)) {
    arg.hurtEntity.applyDamage(arcaneWizard.getLevel(player) * 0.6, {
      cause: EntityDamageCause.magic,
      damagingEntity: player
    });
  }
});
