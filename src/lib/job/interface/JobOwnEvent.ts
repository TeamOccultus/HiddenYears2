import { Player } from "@minecraft/server";
import { Job } from "../api/Job";

export interface JobOwnEvent {
  player: Player;
  job: Job
}
