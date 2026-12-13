import { Entity } from "@minecraft/server";
import { VirtualEffect } from "./VirtualEffect";

export interface VirtualEffectEvent {
  readonly entity: Entity;
  readonly amplifier: number;
  readonly effect: VirtualEffect;
}
