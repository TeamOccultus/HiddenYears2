import { Player } from "@minecraft/server";
import { Job } from "../api/Job";

export interface JobTransformEvent {
  player: Player;
  newJob: Job;
  oldJob: Job;
}
