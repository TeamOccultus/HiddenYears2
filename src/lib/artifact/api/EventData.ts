import {
  EntityHitEntityAfterEvent,
  EntityHurtAfterEvent,
  ItemStack,
  Player,
  PlayerBreakBlockAfterEvent
} from "@minecraft/server";
import { Artifact } from "./Artifact";

export interface ArtifactBaseEvent {
  /**
   * @remarks
   * The item stack when the item was used.
   *
   */
  readonly itemStack?: ItemStack;
  /**
   * @remarks
   * The player who used the item.
   *
   */
  readonly source: Player;
  readonly artifact?: Artifact;
}

export interface ArtifactHitEntityEvent extends EntityHitEntityAfterEvent {
  readonly artifact: Artifact;
}

export interface ArtifactMineBlockEvent extends PlayerBreakBlockAfterEvent {
    readonly artifact: Artifact
}

export interface ArtifactHurtEvent extends EntityHurtAfterEvent {
    readonly artifact: Artifact
}