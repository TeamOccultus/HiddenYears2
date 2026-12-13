import {
  Player,
  WeatherType,
  EquipmentSlot,
  system,
  EntityDamageCause,
  EntityDieAfterEvent
} from "@minecraft/server";
import { listenIsisMonologue } from "../../data/monologues";
import { Vector3Utils } from "../../../lib/math/api/Vector3Utils";
import { BossSkill } from "../../../lib/entity/api/BossSkill";
import { RandomEvent } from "../../../lib/random/api/RandomEvent";
import { getEquipmentItem } from "../../../lib/toolkit/entity/entityUtils";
import { Boss } from "../../../lib/entity/api/Boss";
import { EventBus } from "@occultus/core";

const kahe = new BossSkill(
  "kahe",
  400,
  (boss, entities) => {
    boss.playAnimation("animation.mutas_wrath.kahe_skill");
    entities.forEach((entity) => {
      if (!entity.isValid) return;
      if (entity.matches({ families: ["boss"] })) return;
      if (entity.matches({ families: ["mutas_friend"] })) return;
      if (entity instanceof Player) {
        entity.playSound("mob.shulker.shoot");
        entity.sendMessage({
          translate: "message.hiddenyears:boss.mutas_wrath.kahe"
        });
      }
      entity.addEffect("weakness", 400, { amplifier: 2 });
      entity.addEffect("poison", 400);
    });
  },
  20
);

const osiris = new BossSkill(
  "osiris",
  230, //830
  (boss, entities) => {
    entities.forEach((entity) => {
      if (entity instanceof Player) {
        entity.playSound("mob.shulker.shoot");
        entity.sendMessage({
          translate: "message.hiddenyears:boss.mutas_wrath.osiris"
        });
      }
    });
    boss.isSneaking = true;
    boss.playAnimation("animation.mutas_wrath.osiris_skill");
    system.runTimeout(() => {
      boss.dimension.spawnEntity<string>(
        "hiddenyears:mummy",
        Vector3Utils.add(boss.location, { x: 4, y: 0, z: 0 })
      );
      boss.dimension.spawnEntity<string>(
        "hiddenyears:mummy",
        Vector3Utils.add(boss.location, { x: -4, y: 0, z: 0 })
      );
      boss.dimension.spawnEntity<string>(
        "hiddenyears:drift_sand_bodyguard",
        Vector3Utils.add(boss.location, { x: 0, y: 0, z: 4 })
      );
      boss.dimension.spawnEntity<string>(
        "hiddenyears:drift_sand_bodyguard",
        Vector3Utils.add(boss.location, { x: 0, y: 0, z: -4 })
      );
      entities.forEach((entity) => {
        if (!entity.isValid) return;
        if (entity.matches({ families: ["boss"] })) return;
        if (entity.matches({ families: ["mutas_friend"] })) return;
        try {
          entity.applyKnockback({ x: 0, z: -1 }, 1);
        } catch (error) {}
      });
    }, 14);
    system.runTimeout(() => {
      if (boss.isValid) boss.isSneaking = false;
    }, 30);
  },
  20
);

const isis = new BossSkill(
  "isis",
  1000,
  (boss, entities) => {
    boss.playAnimation("animation.mutas_wrath.kahe_skill");
    boss.dimension.setWeather(WeatherType.Thunder);
    entities.forEach((entity) => {
      if (!entity.isValid) return;
      if (entity.matches({ families: ["boss"] })) return;
      if (entity.matches({ families: ["mutas_friend"] })) return;
      if (entity instanceof Player) {
        entity.sendMessage({
          translate: "message.hiddenyears:boss.mutas_wrath.isis"
        });
        entity.playSound("mob.shulker.shoot");
      }
      new RandomEvent(0.9, () => {
        entity.dimension.spawnEntity("minecraft:lightning_bolt", entity.location);
      }).call();
    });
  },
  20
);

const muta = new BossSkill(
  "muta",
  1285,
  (boss, entities) => {
    boss.isSneaking = true;
    boss.playAnimation("animation.mutas_wrath.muta_skill");
    entities.forEach((entity) => {
      if (!entity.isValid) return;
      if (entity.matches({ families: ["boss"] })) return;
      if (entity.matches({ families: ["mutas_friend"] })) return;
      if (entity instanceof Player) {
        entity.playSound("mob.shulker.shoot");
        entity.sendMessage({
          translate: "message.hiddenyears:boss.mutas_wrath.muta"
        });
      }
      if (
        getEquipmentItem(entity, EquipmentSlot.Head)?.typeId ===
        "hiddenyears:drift_sand_coronet"
      ) {
        entity.applyDamage(10, {
          cause: EntityDamageCause.magic,
          damagingEntity: boss
        });
        return;
      }
      entity.applyDamage(20, {
        cause: EntityDamageCause.magic,
        damagingEntity: boss
      });
    });
    system.runTimeout(() => {
      if (boss.isValid) boss.isSneaking = false;
    }, 85);
  },
  25
);


export function getMutasWrath() {
  const muatsWarth = new Boss(
    "hiddenyears:mutas_wrath",
    [kahe, osiris, isis, muta],
    {
      music: { trackId: "music.boss.isis", radius: 15 }
    }
  );
  EventBus.getInstance().on<EntityDieAfterEvent>("boss:die", (callback) => {
    const dim = callback.deadEntity.dimension;
    const boss = callback.deadEntity;
    dim
      .getEntities({ location: boss.location, minDistance: 0, maxDistance: 20 })
      .forEach((entity) => {
        if (entity instanceof Player) {
          if (
            entity.getDynamicProperty("hiddenyears:has_listened_isis_monologue")
          ) {
            return;
          }
          listenIsisMonologue(entity);
        }
      });
  });
  return muatsWarth;
}
