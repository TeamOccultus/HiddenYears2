import { EntityHurtAfterEvent } from "@minecraft/server";
import { Job } from "../api/Job";

export interface JobHurtEvent extends EntityHurtAfterEvent {
  job: Job
}
