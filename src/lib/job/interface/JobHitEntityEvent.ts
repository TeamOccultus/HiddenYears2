import { EntityHitEntityAfterEvent } from "@minecraft/server";
import { Job } from "../api/Job";

export interface JobHitEntityEvent extends EntityHitEntityAfterEvent {
  job: Job
}
