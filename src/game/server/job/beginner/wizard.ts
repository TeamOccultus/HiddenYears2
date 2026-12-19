import { arcaneWizard } from "../advanced/arcaneWizard";
import { conjureWizard } from "../advanced/conjureWizard";
import {
  EntityDamageCause,
  ItemStack,
  MolangVariableMap,
  Player,
  TicksPerSecond
} from "@minecraft/server";
import { getJobDescription } from "../toolkit";
import { MaigcEnergyConditions } from "../../conditions/ME";
import { Job } from "../../../../lib/job/api/Job";
import { ItemConditions } from "../../../../lib/conditions/api/ItemConditions";
import { JobSkill } from "../../../../lib/job/api/JobSkill";
import { EntitiesUtils } from "../../../../lib/toolkit/entity/EntitiesUtils";
import { JobUpgradeEvent, JobCauseDamageEvent } from "@/lib/job";
import { giveItem } from "@/lib/toolkit";
import { EventBus } from "@occultus/core";


export const wizard = new Job(
  "hiddenyears:wizard",
  { translate: "job.hiddenyears:wizard" },
  getJobDescription("hiddenyears:wizard"),
  {
    maxLevel: 10,
    upgradeCondition: [
      {
        min: 0,
        max: 5,
        condition: [new MaigcEnergyConditions(2000, true)]
      },
      {
        min: 6,
        max: 10,
        condition: [new MaigcEnergyConditions(2500, true)]
      }
    ],
    transform: [
      {
        job: arcaneWizard,
        condition: new ItemConditions("hiddenyears:wizard_gem", 1, true)
      },
      {
        job: conjureWizard,
        condition: new ItemConditions("hiddenyears:wizard_gem", 1, true)
      }
    ]
  }
);

const skill1 = new JobSkill(
  "hiddenyears:wizard_skill_1",
  "hiddenyears:job_skill",
  {
    translate: "skill.wizard.1"
  },
  {
    text: "？？？"
  },
  8 * TicksPerSecond
);

const skill2 = new JobSkill(
  "hiddenyears:wizard_skill_2",
  "hiddenyears:job_skill",
  {
    translate: "skill.wizard.2"
  },
  {
    text: "？？？"
  },
  0
);

skill2.onRelease((arg) => {
  const player = arg.source;
  const entities = new EntitiesUtils(player.dimension, {
    location: player.location,
    maxDistance: 8,
    families: ["monster"]
  });
  entities.applyDamage(wizard.getLevel(player) * 1.8, {
    cause: EntityDamageCause.magic,
    damagingEntity: player
  });
  const molang = new MolangVariableMap();
  const rand = Math.random;
  molang.setColorRGBA("variable", {
    red: rand(),
    green: rand(),
    blue: rand(),
    alpha: rand()
  });
  entities.tryOperateEntity((entity) => {
    entity.dimension.spawnParticle(
      "minecraft:splash_spell_emitter",
      entity.location,
      molang
    );
  });
});

wizard.config.skills = [skill1, skill2];

EventBus.getInstance().on<JobUpgradeEvent>("job:upgrade", (arg) => {
  if (arg.job.id !== wizard.id) return;
  if (arg.recentLevel === 10) {
    giveItem(arg.player, new ItemStack("hiddenyears:wizard_gem"));
  }
});

EventBus.getInstance().on<JobCauseDamageEvent>("job:cause_damage", (arg) => {
  if (arg.job.id !== wizard.id) return;
  if (arg.damageSource.cause !== EntityDamageCause.magic) return;
  const hurtEntity = arg.hurtEntity;
  const player = arg.damageSource.damagingEntity;
  if (!(player instanceof Player)) return;
  // 已经被移除
  if (!hurtEntity.isValid) return;
  hurtEntity.applyDamage(wizard.getLevel(player) * 0.6, {
    cause: EntityDamageCause.magic,
    damagingEntity: player
  });
  if (skill1.isReleasing(player)) {
    const entities = new EntitiesUtils(player.dimension, {
      location: player.location,
      maxDistance: 5,
      families: ["monster"]
    });
    entities.applyDamage(wizard.getLevel(player) * 1.2, {
      cause: EntityDamageCause.none,
      damagingEntity: player
    });
  }
});