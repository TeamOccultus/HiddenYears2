import {
  EntityHitEntityAfterEvent,
  Player,
  PlayerBreakBlockAfterEvent,
  EntityHurtAfterEvent,
  ProjectileHitEntityAfterEvent
} from "@minecraft/server";
import { JobServer } from "../api/JobServer";
import { EventBus } from "@occultus/core";
import { JobHitEntityEvent } from "../interface/JobHitEntityEvent";
import { JobMineBlockEvent } from "../interface/JobMineBlockEvent";
import { JobCauseDamageEvent } from "../interface/JobCauseDamageEvent";
import { JobHurtEvent } from "../interface/JobHurtEvent";
import { JobProjectileHitEvent } from "../interface/JobProjectileHitEvent";

export class JobEvents {
  private constructor() {}
  static onHitEntity(callback: EntityHitEntityAfterEvent, server: JobServer) {
    const { damagingEntity } = callback;
    if (!(damagingEntity instanceof Player)) return;
    const job = server.getJob(damagingEntity);
    if (!job) return;
    EventBus.getInstance().emit<JobHitEntityEvent>("job:hit_entity", {
      job: job,
      ...callback
    });
  }
  static onMineBlock(callback: PlayerBreakBlockAfterEvent, server: JobServer) {
    const { player } = callback;
    const job = server.getJob(player);
    if (!job) return;
    EventBus.getInstance().emit<JobMineBlockEvent>("job:mine_block", {
      job: job,
      ...callback
    });
  }
  static onHurt(callback: EntityHurtAfterEvent, server: JobServer) {
    const { hurtEntity } = callback;
    if (!(hurtEntity instanceof Player)) {
      const damagingEntity = callback.damageSource.damagingEntity;
      if (!(damagingEntity instanceof Player)) return;
      // 处理玩家对实体造成伤害
      const job = server.getJob(damagingEntity);
      if (!job) return;
      EventBus.getInstance().emit<JobCauseDamageEvent>("job:cause_damage", {
        job: job,
        ...callback
      });
      return;
    }
    const job = server.getJob(hurtEntity);
    if (!job) return;
    EventBus.getInstance().emit<JobHurtEvent>("job:hurt", {
      job: job,
      ...callback
    });
    return;
  }
  static onProjectileHit(
    arg: ProjectileHitEntityAfterEvent,
    server: JobServer
  ) {
    const { source } = arg;
    if (!(source instanceof Player)) return;
    const job = server.getJob(source);
    if (!job) return;
    EventBus.getInstance().emit<JobProjectileHitEvent>("job:projectile_hit", {
      job: job,
      ...arg,
      getEntityHit: arg.getEntityHit
    });
  }
}
