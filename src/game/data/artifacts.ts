import {
  ARTIFACT_BODY,
  ARTIFACT_FEET,
  ARTIFACT_HAND,
  ARTIFACT_HEAD,
  ARTIFACT_RUNES
} from "./artifactSlots";
import {
  Entity,
  EntityDamageCause,
  ItemStack,
  Player,
  system,
  TicksPerSecond
} from "@minecraft/server";
import { default as crop } from "../../../config/crop.json";
import { default as herd } from "../../../config/herd.json";
import { Artifact } from "@lib/artifact";
import { Format } from "@lib/text";
import { EventBus } from "@occultus/core";
import { Random } from "@lib/random";
import { RandomEvent } from "../../lib/random/api/RandomEvent";
import { EntityHealthUtils } from "../../lib/toolkit/entity/EntityHealthUtils";
import { addEffect } from "../../lib/toolkit/entity/entityUtils";
import {
  ArtifactBaseEvent,
  ArtifactHitEntityEvent,
  ArtifactHurtEvent,
  ArtifactMineBlockEvent
} from "@/lib/artifact";

/**
 * 钻石制战士徽章
 */
const diamondBadge = new Artifact(
  "hiddenyears:diamond_badge",
  { translate: "item.hiddenyears:diamond_badge" },
  {
    rawtext: [
      { translate: "item.hiddenyears:diamond_badge.story0" },
      { text: Format.newLine },
      { translate: "item.hiddenyears:diamond_badge.story1" },
      { text: "\n\n" },
      { translate: "item.hiddenyears:diamond_badge.usage" }
    ]
  },
  ARTIFACT_BODY,
  "textures/items/diamond_badge"
);
EventBus.getInstance().on<ArtifactBaseEvent>("artifact:equip", (arg) => {
  if (arg.artifact.typeId !== diamondBadge.typeId) return;
  addEffect(arg.source, "minecraft:health_boost", "infinite", {
    amplifier: 4,
    showParticles: false
  });
});
EventBus.getInstance().on<ArtifactBaseEvent>("artifact:unequip", (arg) => {
  if (arg.artifact.typeId !== diamondBadge.typeId) return;
  arg.source.removeEffect("minecraft:health_boost");
});

/**
 * 金制战士徽章
 */
const goldenBadge = new Artifact(
  "hiddenyears:golden_badge",
  { translate: "item.hiddenyears:golden_badge" },
  {
    rawtext: [
      { translate: "item.hiddenyears:golden_badge.story" },
      { text: "\n\n" },
      { translate: "item.hiddenyears:golden_badge.usage" }
    ]
  },
  ARTIFACT_BODY,
  "textures/items/golden_badge"
);

EventBus.getInstance().on<ArtifactBaseEvent>("artifact:equip", (arg) => {
  if (arg.artifact.typeId !== goldenBadge.typeId) return;
  addEffect(arg.source, "minecraft:health_boost", "infinite", {
    amplifier: 3,
    showParticles: false
  });
});
EventBus.getInstance().on<ArtifactBaseEvent>("artifact:unequip", (arg) => {
  if (arg.artifact.typeId !== goldenBadge.typeId) return;
  arg.source.removeEffect("minecraft:health_boost");
});

/**
 * 铜制战士徽章
 */
const copperBadge = new Artifact(
  "hiddenyears:copper_badge",
  { translate: "item.hiddenyears:copper_badge" },
  {
    rawtext: [
      { translate: "item.hiddenyears:copper_badge.story" },
      { text: "\n\n" },
      { translate: "item.hiddenyears:copper_badge.usage" }
    ]
  },
  ARTIFACT_BODY,
  "textures/items/copper_badge"
);

EventBus.getInstance().on<ArtifactBaseEvent>("artifact:equip", (arg) => {
  if (arg.artifact.typeId !== copperBadge.typeId) return;
  addEffect(arg.source, "minecraft:health_boost", "infinite", {
    amplifier: 2,
    showParticles: false
  });
});
EventBus.getInstance().on<ArtifactBaseEvent>("artifact:unequip", (arg) => {
  if (arg.artifact.typeId !== copperBadge.typeId) return;
  arg.source.removeEffect("minecraft:health_boost");
});

const maskOfTheSea = new Artifact(
  "hiddenyears:mask_of_the_sea",
  { translate: "item.hiddenyears:mask_of_the_sea" },
  {
    rawtext: [
      { translate: "item.hiddenyears:mask_of_the_sea.story0" },
      { text: Format.newLine },
      { translate: "item.hiddenyears:mask_of_the_sea.story1" },
      { text: "\n\n" },
      { translate: "item.hiddenyears:mask_of_the_sea.usage" }
    ]
  },
  ARTIFACT_HEAD,
  "textures/items/mask_of_the_sea"
);
EventBus.getInstance().on<ArtifactBaseEvent>("artifact:equip", (arg) => {
  if (arg.artifact?.typeId !== maskOfTheSea.typeId) return;
  addEffect(arg.source, "minecraft:conduit_power", "infinite", {
    showParticles: false
  });
});
EventBus.getInstance().on<ArtifactBaseEvent>("artifact:unequip", (arg) => {
  if (arg.artifact?.typeId !== maskOfTheSea.typeId) return;
  arg.source.removeEffect("minecraft:conduit_power");
});

const sparklingMask = new Artifact(
  "hiddenyears:sparkling_mask",
  { translate: "item.hiddenyears:sparkling_mask" },
  {
    rawtext: [
      { translate: "item.hiddenyears:sparkling_mask.story0" },
      { text: Format.newLine },
      { translate: "item.hiddenyears:sparkling_mask.story1" },
      { text: Format.newLine },
      { translate: "item.hiddenyears:sparkling_mask.story2" },
      { text: "\n\n" },
      { translate: "item.hiddenyears:sparkling_mask.usage" }
    ]
  },
  ARTIFACT_HEAD,
  "textures/items/sparkling_mask"
);

EventBus.getInstance().on<ArtifactBaseEvent>("artifact:equip", (arg) => {
  if (arg.artifact?.typeId !== sparklingMask.typeId) return;
  addEffect(arg.source, "minecraft:night_vision", "infinite", {
    showParticles: false
  });
});
EventBus.getInstance().on<ArtifactBaseEvent>("artifact:unequip", (arg) => {
  if (arg.artifact?.typeId !== sparklingMask.typeId) return;
  arg.source.removeEffect("minecraft:night_vision");
});

const soldiersHelmet = new Artifact(
  "hiddenyears:soldiers_helmet",
  { translate: "item.hiddenyears:soldiers_helmet" },
  {
    rawtext: [
      { translate: "item.hiddenyears:soldiers_helmet.story0" },
      { text: Format.newLine },
      { translate: "item.hiddenyears:soldiers_helmet.story1" },
      { text: Format.newLine },
      { translate: "item.hiddenyears:soldiers_helmet.story2" },
      { text: Format.newLine },
      { translate: "item.hiddenyears:soldiers_helmet.story3" },
      { text: Format.newLine },
      { translate: "item.hiddenyears:soldiers_helmet.story4" },
      { text: "\n\n" },
      { translate: "item.hiddenyears:soldiers_helmet.usage" }
    ]
  },
  ARTIFACT_HEAD,
  "textures/items/soldiers_helmet"
);

EventBus.getInstance().on<ArtifactHitEntityEvent>("artifact:hit_entity", (arg) => {
  if (arg.artifact?.typeId !== soldiersHelmet.typeId) return;
  new RandomEvent(0.6, () => {
    arg.hitEntity.applyDamage(Random.integer(8, 2), {
      cause: EntityDamageCause.entityAttack,
      damagingEntity: arg.damagingEntity
    });
    arg.hitEntity.dimension.spawnParticle(
      "minecraft:critical_hit_emitter",
      arg.hitEntity.location
    );
  }).call();
});

const herdersHat = new Artifact(
  "hiddenyears:herders_hat",
  { translate: "item.hiddenyears:herders_hat" },
  {
    rawtext: [
      { translate: "item.hiddenyears:herders_hat.story" },
      { text: "\n\n" },
      { translate: "item.hiddenyears:herders_hat.usage" }
    ]
  },
  ARTIFACT_HEAD,
  "textures/items/herders_hat"
);
EventBus.getInstance().on<ArtifactHitEntityEvent>("artifact:hit_entity", (arg) => {
  if (arg.artifact?.typeId !== herdersHat.typeId) return;
  if (!arg.hitEntity.isValid) return;
  // @ts-ignore
  if (!herd[arg.hitEntity.typeId]) return;
  new RandomEvent(0.8, () => {
    arg.hitEntity.dimension.spawnItem(
      // @ts-ignore
      new ItemStack(herd[arg.hitEntity.typeId]!, Random.integer(4, 2)),
      arg.hitEntity.location
    );
  }).call();
});

const farmersHat = new Artifact(
  "hiddenyears:farmers_hat",
  { translate: "item.hiddenyears:farmers_hat" },
  {
    rawtext: [
      { translate: "item.hiddenyears:farmer_hat.story" },
      { text: "\n\n" },
      { translate: "item.hiddenyears:farmer_hat.usage" }
    ]
  },
  ARTIFACT_HEAD,
  "textures/items/farmers_hat"
);
EventBus.getInstance().on<ArtifactMineBlockEvent>("artifact:mine_block", (arg) => {
  if (arg.artifact?.typeId !== farmersHat.typeId) return;
  const currectId = arg.brokenBlockPermutation.type.id;
  // @ts-ignore
  if (!crop[currectId]) return;
  new RandomEvent(0.8, () => {
    arg.block.dimension.spawnItem(
      // @ts-ignore
      new ItemStack(crop[currectId]!, Random.integer(4, 2)),
      arg.block.location
    );
  });
});

const invisibleCape = new Artifact(
  "hiddenyears:invisible_cape",
  { translate: "item.hiddenyears:invisible_cape" },
  {
    rawtext: [
      { translate: "item.hiddenyears:invisible_cape.story0" },
      { text: Format.newLine },
      { translate: "item.hiddenyears:invisible_cape.story1" },
      { text: "\n\n" },
      { translate: "item.hiddenyears:invisible_cape.usage" }
    ]
  },
  ARTIFACT_BODY,
  "textures/items/invisible_cape"
);
EventBus.getInstance().on<ArtifactBaseEvent>("artifact:equip", (arg) => {
  if (arg.artifact?.typeId !== invisibleCape.typeId) return;
  addEffect(arg.source, "minecraft:invisibility", "infinite", {
    showParticles: false
  });
});
EventBus.getInstance().on<ArtifactBaseEvent>("artifact:unequip", (arg) => {
  if (arg.artifact?.typeId !== invisibleCape.typeId) return;
  arg.source.removeEffect("minecraft:invisibility");
});

const thornsCape = new Artifact(
  "hiddenyears:thorns_cape",
  { translate: "item.hiddenyears:thorns_cape" },
  {
    rawtext: [
      { translate: "item.hiddenyears:thorns_cape.story" },
      { text: "\n\n" },
      { translate: "item.hiddenyears:thorns_cape.usage" }
    ]
  },
  ARTIFACT_BODY,
  "textures/items/thorns_cape"
);
EventBus.getInstance().on<ArtifactHurtEvent>("artifact:hurt", (arg) => {
  if (arg.artifact?.typeId !== thornsCape.typeId) return;
  const { cause, damagingEntity } = arg.damageSource;
  if (cause !== EntityDamageCause.entityAttack) return;
  if (!damagingEntity) return;
  damagingEntity.applyDamage(arg.damage * 1.2, {
    cause: EntityDamageCause.thorns,
    damagingEntity: arg.hurtEntity
  });
  damagingEntity.dimension.spawnParticle(
    "minecraft:critical_hit_emitter",
    damagingEntity.location
  );
});

const fireCape = new Artifact(
  "hiddenyears:fire_cape",
  { translate: "item.hiddenyears:fire_cape" },
  {
    rawtext: [
      { translate: "item.hiddenyears:fire_cape.story0" },
      { text: Format.newLine },
      { translate: "item.hiddenyears:fire_cape.story1" },
      { text: Format.newLine },
      { translate: "item.hiddenyears:fire_cape.story2" },
      { text: Format.newLine },
      { text: "\n\n" },
      { translate: "item.hiddenyears:fire_cape.usage" }
    ]
  },
  ARTIFACT_BODY,
  "textures/items/fire_cape"
);
EventBus.getInstance().on<ArtifactBaseEvent>("artifact:equip", (arg) => {
  if (arg.artifact?.typeId !== fireCape.typeId) return;
  addEffect(arg.source, "minecraft:fire_resistance", "infinite", {
    showParticles: false
  });
});
EventBus.getInstance().on<ArtifactBaseEvent>("artifact:unequip", (arg) => {
  if (arg.artifact?.typeId !== fireCape.typeId) return;
  arg.source.removeEffect("minecraft:fire_resistance");
});

const magicFeatherCape = new Artifact(
  "hiddenyears:magic_feather_cape",
  { translate: "item.hiddenyears:magic_feather_cape" },
  {
    rawtext: [
      { translate: "item.hiddenyears:magic_feather_cape.story" },
      { text: "\n\n" },
      { translate: "item.hiddenyears:magic_feather_cape.usage" }
    ]
  },
  ARTIFACT_BODY,
  "textures/items/magic_feather_cape"
);
EventBus.getInstance().on<ArtifactBaseEvent>("artifact:equip", (arg) => {
  if (arg.artifact?.typeId !== magicFeatherCape.typeId) return;
  addEffect(arg.source, "minecraft:slow_falling", "infinite", {
    showParticles: false
  });
});
EventBus.getInstance().on<ArtifactBaseEvent>("artifact:unequip", (arg) => {
  if (arg.artifact?.typeId !== magicFeatherCape.typeId) return;
  arg.source.removeEffect("minecraft:slow_falling");
});

const minersGlove = new Artifact(
  "hiddenyears:miners_glove",
  { translate: "item.hiddenyears:miners_glove" },
  {
    rawtext: [
      { translate: "item.hiddenyears:miners_glove.story" },
      { text: "\n\n" },
      { translate: "item.hiddenyears:miners_glove.usage" }
    ]
  },
  ARTIFACT_HAND,
  "textures/items/miners_glove"
);
EventBus.getInstance().on<ArtifactMineBlockEvent>("artifact:mine_block", (arg) => {
  if (arg.artifact?.typeId !== minersGlove.typeId) return;
  arg.player.addEffect("minecraft:haste", 6000, {
    showParticles: false
  });
});

const fightersGlove = new Artifact(
  "hiddenyears:fighters_glove",
  { translate: "item.hiddenyears:fighters_glove" },
  {
    rawtext: [
      { translate: "item.hiddenyears:fighters_glove.story" },
      { text: "\n\n" },
      { translate: "item.hiddenyears:fighters_glove.usage" }
    ]
  },
  ARTIFACT_HAND,
  "textures/items/fighters_glove"
);
EventBus.getInstance().on<ArtifactHitEntityEvent>("artifact:hit_entity", (arg) => {
  if (arg.artifact?.typeId !== fightersGlove.typeId) return;
  const { hitEntity, damagingEntity } = arg;
  if (!hitEntity.isValid) return;
  hitEntity.applyDamage(Random.integer(12, 10), {
    cause: EntityDamageCause.entityAttack,
    damagingEntity: arg.damagingEntity
  });
  new RandomEvent(0.8, () => {
    damagingEntity.applyDamage(Random.integer(4, 2), {
      cause: EntityDamageCause.magic,
      damagingEntity: arg.damagingEntity
    });
  }).call();
});

const engulfGlove = new Artifact(
  "hiddenyears:engulf_glove",
  { translate: "item.hiddenyears:engulf_glove" },
  {
    rawtext: [
      { translate: "item.hiddenyears:engulf_glove.story0" },
      { text: Format.newLine },
      { translate: "item.hiddenyears:engulf_glove.story1" },
      { text: Format.newLine },
      { translate: "item.hiddenyears:engulf_glove.story2" },
      { text: Format.newLine },
      { translate: "item.hiddenyears:engulf_glove.story3" },
      { text: "\n\n" },
      { translate: "item.hiddenyears:engulf_glove.usage" }
    ]
  },
  ARTIFACT_HAND,
  "textures/items/engulf_glove"
);
EventBus.getInstance().on<ArtifactHitEntityEvent>("artifact:hit_entity", (arg) => {
  if (arg.artifact?.typeId !== engulfGlove.typeId) return;
  const { hitEntity, damagingEntity } = arg;
  if (!damagingEntity.isValid) return;
  const rand = Random.integer(5, 1);
  new EntityHealthUtils(damagingEntity).heal(rand);
});

const rubyRing = new Artifact(
  "hiddenyears:ruby_ring",
  { translate: "item.hiddenyears:ruby_ring" },
  {
    rawtext: [
      { translate: "item.hiddenyears:ruby_ring.story" },
      { text: "\n\n" },
      { translate: "item.hiddenyears:ruby_ring.usage" }
    ]
  },
  ARTIFACT_HAND,
  "textures/items/ruby_ring"
);
EventBus.getInstance().on<ArtifactHitEntityEvent>("artifact:hit_entity", (arg) => {
  if (arg.artifact?.typeId !== rubyRing.typeId) return;
  if (!arg.damagingEntity.isValid) return;
  new RandomEvent(0.8, () => {
    if (!(arg.damagingEntity instanceof Player)) return;
    arg.damagingEntity.addExperience(Random.integer(10, 5));
  }).call();
});

const cursedRing = new Artifact(
  "hiddenyears:cursed_ring",
  { translate: "item.hiddenyears:cursed_ring" },
  {
    rawtext: [
      { translate: "item.hiddenyears:cursed_ring.story0" },
      { text: Format.newLine },
      { translate: "item.hiddenyears:cursed_ring.story1" },
      { text: "\n\n" },
      { translate: "item.hiddenyears:cursed_ring.usage" }
    ]
  },
  ARTIFACT_HAND,
  "textures/items/cursed_ring"
);
EventBus.getInstance().on<ArtifactHitEntityEvent>("artifact:hit_entity", (arg) => {
  if (arg.artifact?.typeId !== cursedRing.typeId) return;
  if (!arg.hitEntity.isValid) return;
  arg.hitEntity.addEffect("minecraft:slowness", 300, {
    amplifier: 2,
    showParticles: false
  });
});

const speedBoots = new Artifact(
  "hiddenyears:speed_boots",
  { translate: "item.hiddenyears:speed_boots" },
  {
    rawtext: [
      { translate: "item.hiddenyears:speed_boots.story" },
      { text: "\n\n" },
      { translate: "item.hiddenyears:speed_boots.usage" }
    ]
  },
  ARTIFACT_FEET,
  "textures/items/speed_boots"
);
EventBus.getInstance().on<ArtifactBaseEvent>("artifact:equip", (arg) => {
  if (arg.artifact?.typeId !== speedBoots.typeId) return;
  addEffect(arg.source, "minecraft:speed", "infinite", {
    amplifier: 2,
    showParticles: false
  });
});
EventBus.getInstance().on<ArtifactBaseEvent>("artifact:unequip", (arg) => {
  if (arg.artifact?.typeId !== speedBoots.typeId) return;
  arg.source.removeEffect("minecraft:speed");
});

const hareBoots = new Artifact(
  "hiddenyears:hare_boots",
  { translate: "item.hiddenyears:hare_boots" },
  {
    rawtext: [
      { translate: "item.hiddenyears:hare_boots.story" },
      { text: "\n\n" },
      { translate: "item.hiddenyears:hare_boots.usage" }
    ]
  },
  ARTIFACT_FEET,
  "textures/items/hare_boots"
);
EventBus.getInstance().on<ArtifactBaseEvent>("artifact:equip", (arg) => {
  if (arg.artifact?.typeId !== hareBoots.typeId) return;
  addEffect(arg.source, "minecraft:jump_boost", "infinite", {
    amplifier: 2,
    showParticles: false
  });
});
EventBus.getInstance().on<ArtifactBaseEvent>("artifact:unequip", (arg) => {
  if (arg.artifact?.typeId !== hareBoots.typeId) return;
  arg.source.removeEffect("minecraft:jump_boost");
});

const crucifixRunes = new Artifact(
  "hiddenyears:crucifix_runes",
  { translate: "item.hiddenyears:crucifix_runes" },
  {
    rawtext: [
      { translate: "item.hiddenyears:crucifix_runes.story" },
      { text: "\n\n" },
      { translate: "item.hiddenyears:crucifix_runes.usage" }
    ]
  },
  ARTIFACT_RUNES,
  "textures/items/crucifix_runes"
);
EventBus.getInstance().on<ArtifactHurtEvent>("artifact:hurt", (arg) => {
  if (arg.artifact?.typeId !== crucifixRunes.typeId) return;
  if (!arg.hurtEntity.isValid) return;
  if (arg.hurtEntity.hasTag("hiddenyears:crucifix_runes_cooldown")) return;
  const health = arg.hurtEntity.getComponent("health");
  function healEntity() {
    new RandomEvent(0.85, () => {
      new EntityHealthUtils(arg.hurtEntity).heal(4);
    }).call();
    if (health.currentValue <= 5) {
      new RandomEvent(0.25, () => {
        health.setCurrentValue(health.effectiveMax);
      }).call();
    }
    new RandomEvent(0.075, () => {
      health.setCurrentValue(health.effectiveMax);
    }).call();
  }
  healEntity();
  arg.hurtEntity.addTag("hiddenyears:crucifix_runes_cooldown");
  system.runTimeout(() => {
    arg.hurtEntity.removeTag("hiddenyears:crucifix_runes_cooldown");
  }, 3 * TicksPerSecond);
});

const gluttonousRunes = new Artifact(
  "hiddenyears:gluttonous_runes",
  { translate: "item.hiddenyears:gluttonous_runes" },
  {
    rawtext: [
      { translate: "item.hiddenyears:gluttonous_runes.story" },
      { text: "\n\n" },
      { translate: "item.hiddenyears:gluttonous_runes.usage" }
    ]
  },
  ARTIFACT_RUNES,
  "textures/items/gluttonous_runes"
);
EventBus.getInstance().on<ArtifactBaseEvent>("artifact:equip", (arg) => {
  if (arg.artifact?.typeId !== gluttonousRunes.typeId) return;
  addEffect(arg.source, "minecraft:strength", 20000, {
    amplifier: 0,
    showParticles: false
  });
  arg.source.addEffect("minecraft:hunger", 24000, {
    amplifier: 1,
    showParticles: false
  });
});
EventBus.getInstance().on<ArtifactBaseEvent>("artifact:unequip", (arg) => {
  if (arg.artifact?.typeId !== gluttonousRunes.typeId) return;
  arg.source.removeEffect("minecraft:strength");
});

const imprisonedWing = new Artifact(
  "hiddenyears:imprisoned_wing",
  { translate: "item.hiddenyears:imprisoned_wing" },
  {
    rawtext: [
      { translate: "item.hiddenyears:imprisoned_wing.story" },
      { text: "\n\n" },
      { translate: "item.hiddenyears:imprisoned_wing.usage" }
    ]
  },
  ARTIFACT_RUNES,
  "textures/items/imprisoned_wing"
);
EventBus.getInstance().on<ArtifactHitEntityEvent>("artifact:hit_entity", (arg) => {
  if (arg.artifact?.typeId !== imprisonedWing.typeId) return;
  arg.damagingEntity.addTag("hiddenyears:imprisoned_wing");
  arg.damagingEntity.dimension
    .getEntities({
      location: arg.damagingEntity.location,
      maxDistance: 5,
      families: ["monster"]
    })
    .forEach((entity) => {
      if (entity.hasTag("hiddenyears:imprisoned_wing")) return;
      if (!entity.isValid) return;
      entity.applyDamage(Random.integer(6, 2), {
        cause: EntityDamageCause.magic,
        damagingEntity: arg.damagingEntity
      });
      entity.dimension.spawnParticle(
        "dragon_breath_lingering",
        entity.location
      );
    });
  arg.damagingEntity.removeTag("hiddenyears:imprisoned_wing");
});

const rubyRunes = new Artifact(
  "hiddenyears:ruby_runes",
  { translate: "item.hiddenyears:ruby_runes" },
  {
    rawtext: [
      { translate: "item.hiddenyears:ruby_runes.story" },
      { text: "\n\n" },
      { translate: "item.hiddenyears:ruby_runes.usage" }
    ]
  },
  ARTIFACT_RUNES,
  "textures/items/ruby_runes"
);
EventBus.getInstance().on<ArtifactBaseEvent>("artifact:equip", (arg) => {
  if (arg.artifact?.typeId !== rubyRunes.typeId) return;
  addEffect(arg.source, "minecraft:fire_resistance", "infinite", {
    amplifier: 0,
    showParticles: false
  });
  addEffect(arg.source, "minecraft:resistance", "infinite", {
    amplifier: 2,
    showParticles: false
  });
});
EventBus.getInstance().on<ArtifactBaseEvent>("artifact:unequip", (arg) => {
  if (arg.artifact?.typeId !== rubyRunes.typeId) return;
  arg.source.removeEffect("minecraft:fire_resistance");
  arg.source.removeEffect("minecraft:resistance");
});

const sandRunes = new Artifact(
  "hiddenyears:sand_runes",
  { translate: "item.hiddenyears:sand_runes" },
  {
    rawtext: [
      { translate: "item.hiddenyears:sand_runes.story" },
      { text: "\n\n" },
      { translate: "item.hiddenyears:sand_runes.usage" }
    ]
  },
  ARTIFACT_RUNES,
  "textures/items/sand_runes"
);

export const artifacts = [
  diamondBadge,
  goldenBadge,
  copperBadge,
  maskOfTheSea,
  sparklingMask,
  soldiersHelmet,
  herdersHat,
  farmersHat,
  invisibleCape,
  thornsCape,
  fireCape,
  magicFeatherCape,
  minersGlove,
  fightersGlove,
  engulfGlove,
  rubyRing,
  cursedRing,
  speedBoots,
  hareBoots,
  crucifixRunes,
  imprisonedWing,
  rubyRunes,
  sandRunes,
  gluttonousRunes
];
