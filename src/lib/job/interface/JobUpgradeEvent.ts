import { Player } from "@minecraft/server";
import { Job } from "../api/Job";

export interface JobUpgradeEvent {
  job: Job
  player: Player;
  levelBeforeUpgrade: number;
  recentLevel: number;
}
