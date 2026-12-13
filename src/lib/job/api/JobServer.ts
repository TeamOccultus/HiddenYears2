import { world, Player } from "@minecraft/server";
import { ModInitializer, RegistriesManager } from "@occultus/core";
import { Job } from "./Job";
import { JobEvents } from "../events/JobEvents";

/**
 * 负责管理职业及其事件的类
 * @example
 * const jobServer = new JobServer();
 * jobServer.addJob(<someJob>);
 */
export class JobServer {
  private jobs: Map<string, Job> = new Map();
  private startUp() {
    world.afterEvents.playerBreakBlock.subscribe((arg) => {
      JobEvents.onMineBlock(arg, this);
    });
    world.afterEvents.entityHitEntity.subscribe((arg) => {
      JobEvents.onHitEntity(arg, this);
    });
    world.afterEvents.entityHurt.subscribe((arg) => {
      JobEvents.onHurt(arg, this);
    });
    world.afterEvents.projectileHitEntity.subscribe((arg) => {
      JobEvents.onProjectileHit(arg, this);
    });
  }
  constructor() {
    this.startUp();
  }
  addJob(job: Job) {
    this.jobs.set(job.id, job);
  }
  getJob(player: Player) {
    const id = player.getDynamicProperty(
      `${ModInitializer.getInitializer().getModId()}:job`
    );
    if (typeof id !== "string") return;
    return this.jobs.get(id);
  }
}
