import {
  PlayerBreakBlockAfterEvent
} from "@minecraft/server";
import { Job } from "../api/Job";

export interface JobMineBlockEvent extends PlayerBreakBlockAfterEvent {
  job: Job;
}
