import {
  Entity,
  EntityDieAfterEvent,
  EntityWaypoint,
  Player,
  system,
  world
} from "@minecraft/server";
import { Boss, BossSkillUnleashEvent } from "../Boss";
import { EventBus } from "@occultus/core";

/**
 * 用于向游戏服务端添加 BOSS 脚本层行为的类
 */
export class BossServer {
  private boss = new Map<string, Boss>();
  private registriesBoss(entity: Entity) {
    if (!this.boss.get(entity.typeId)) return;
    const boss = this.boss.get(entity.typeId)!;
    entity.setDynamicProperty("occultus:start_skill", true);
    for (const skill of boss.skills) {
      const handle = system.runInterval(() => {
        skill.execute(entity);
        EventBus.getInstance().emit<BossSkillUnleashEvent>(
          "boss:skill_unleash",
          {
            boss: boss,
            skill: skill,
            bossEntity: entity
          }
        );
      }, skill.cooldownTime);
      world.afterEvents.entityDie.subscribe((event) => {
        if (event.deadEntity.id === entity.id) {
          system.clearRun(handle);
        }
      });
      world.afterEvents.entityRemove.subscribe((event) => {
        if (event.removedEntityId === entity.id) {
          system.clearRun(handle);
        }
      });
    }
  }
  private registriesMusic(entity: Entity) {
    if (!this.boss.get(entity.typeId)) return;
    const boss = this.boss.get(entity.typeId)!;
    if (!boss.client?.music) return;
    const music = boss.client?.music;
    const players: Player[] = [];
    for (const aroundEntity of entity.dimension.getEntities({
      location: entity.location,
      minDistance: 0,
      maxDistance: music.radius
    })) {
      if (aroundEntity instanceof Player) {
        aroundEntity.playMusic(music.trackId, { loop: true });
        players.push(aroundEntity);
      }
    }
    world.afterEvents.entityDie.subscribe((event) => {
      if (event.deadEntity.id === entity.id) {
        for (const player of players) {
          player.stopMusic();
        }
      }
    });
    world.afterEvents.entityRemove.subscribe((event) => {
      if (event.removedEntityId === entity.id) {
        for (const player of players) {
          player.stopMusic();
        }
      }
    });
  }
  private registriesLocatorBar(entity: Entity) {
    if (!this.boss.get(entity.typeId)) return;
    const boss = this.boss.get(entity.typeId)!;
    if (!boss.client?.locatorBar) return;
    const options = boss.client.locatorBar;
    entity.dimension
      .getPlayers({
        location: entity.location,
        maxDistance: options.max_distance ?? 10,
        minDistance: 0
      })
      .forEach((player) => {
        player.locatorBar.addWaypoint(
          new EntityWaypoint(
            entity,
            {
              textureBoundsList: [
                {
                  texture: {
                    iconHeight: 1,
                    iconWidth: 1,
                    path: options.path
                  },
                  lowerBound: 0
                }
              ]
            },
            {
              showDead: false
            }
          )
        );
      });
  }
  private startUp() {
    world.afterEvents.entityDie.subscribe((event) => {
      const { deadEntity } = event;
      if (this.boss.has(deadEntity.typeId)) {
        EventBus.getInstance().emit<EntityDieAfterEvent>("boss:die", event);
      }
    });
    world.afterEvents.entitySpawn.subscribe((event) => {
      const entity = event.entity;
      this.registriesBoss(entity);
      this.registriesMusic(entity);
      this.registriesLocatorBar(entity);
    });
    world.afterEvents.entityLoad.subscribe((event) => {
      const entity = event.entity;
      this.registriesBoss(entity);
      this.registriesMusic(entity);
      this.registriesLocatorBar(entity);
    });
  }
  constructor() {
    this.startUp();
  }
  addBoss(boss: Boss) {
    this.boss.set(boss.typeId, boss);
  }
}
