import { EntityDieAfterEvent, Player, system } from "@minecraft/server";
import { BossSkill } from "../../../lib/entity/api/BossSkill";
import { EntityHealthUtils } from "../../../lib/toolkit/entity/EntityHealthUtils";
import { getAllExp } from "../../../lib/toolkit/entity/entityUtils";
import { Boss } from "../../../lib/entity/api/Boss";
import { EventBus } from "@occultus/core";

const stealExperience = new BossSkill(
  "steal_exp",
  300,
  (excu, entities) => {
    let stolen = 0;
    excu.playAnimation("animation.humanoid.celebrating");
    entities.forEach((entity) => {
      if (entity instanceof Player) {
        entity.playSound("boss_skill.ruby");
        entity.sendMessage({
          translate: "message.hiddenyears:boss.king_of_ruby.steal_exp"
        });
        stolen += getAllExp(entity);
        entity.resetLevel();
      }
    });
    new EntityHealthUtils(excu).heal(stolen / 5);
  },
  15
);

const spawnGuardian = new BossSkill(
  "spawn_guardian",
  500,
  (excu, entities) => {
    excu.playAnimation("animation.humanoid.celebrating");
    entities.forEach((entity) => {
      if (entity instanceof Player) {
        entity.playSound("boss_skill.ruby");
        entity.sendMessage({
          translate: "message.hiddenyears:boss.king_of_ruby.spawn_guardian"
        });
      }
    });
    system.runTimeout(() => {
      excu?.dimension.spawnEntity<string>("hiddenyears:ruby_guardian", {
        x: excu.location.x + 2,
        y: excu.location.y,
        z: excu.location.z
      });
      excu?.dimension.spawnEntity<string>("hiddenyears:ruby_guardian", {
        x: excu.location.x - 2,
        y: excu.location.y,
        z: excu.location.z
      });
      excu?.dimension.spawnEntity<string>("hiddenyears:ruby_guardian", {
        x: excu.location.x,
        y: excu.location.y,
        z: excu.location.z + 2
      });
      excu?.dimension.spawnEntity<string>("hiddenyears:ruby_guardian", {
        x: excu.location.x,
        y: excu.location.y,
        z: excu.location.z - 2
      });
    }, 40);
  },
  15
);

const lightningFromPast = new BossSkill(
  "past_lightning",
  800,
  (excu, entities) => {
    excu.playAnimation("animation.humanoid.celebrating");
    entities.forEach((entity) => {
      if (entity instanceof Player) {
        entity.playSound("boss_skill.ruby");
        entity.sendMessage({
          translate: "message.hiddenyears:boss.king_of_ruby.past_lightning"
        });
      }
      system.runTimeout(() => {
        if (!entity.matches({ families: ["ruby"] })) {
          entity.dimension.spawnEntity(
            "minecraft:lightning_bolt",
            entity.location
          );
        }
      });
    });
  },
  15
);

export function getKingOfRuby() {
  const kingOfRuby = new Boss(
    "hiddenyears:king_of_ruby",
    [stealExperience, spawnGuardian, lightningFromPast],
    { music: { trackId: "music.boss.ruby", radius: 20 } }
  );
  EventBus.getInstance().on<EntityDieAfterEvent>("boss:die", (callback) => {
    callback.deadEntity.dimension.setBlockType(
      callback.deadEntity.location,
      "hiddenyears:ruby_griffin_egg"
    );
  });
  return kingOfRuby;
}
