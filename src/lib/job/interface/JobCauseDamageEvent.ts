import { EntityHitEntityAfterEvent, EntityHurtAfterEvent } from "@minecraft/server";
import { Job } from "../api/Job";

export interface JobCauseDamageEvent extends EntityHurtAfterEvent {
  job: Job
}
