import { ProjectileHitEntityAfterEvent } from "@minecraft/server";
import { Job } from "../api/Job";

export interface JobProjectileHitEvent extends ProjectileHitEntityAfterEvent {
  job: Job;
}
