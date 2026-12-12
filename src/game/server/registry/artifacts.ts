/**
 * @module server/registry/artifact
 * @category Registry Bus
 */
import { CommandPermissionLevel } from "@minecraft/server";
import {
  ArtifactForm,
  ArtifactRegistries,
  ArtifactSlotRegistries
} from "@occultus/api";
import * as slots from "../../data/artifactSlots";
import { artifacts } from "../../data/artifacts";

export function registerArtifacts() {
  const registry = new ArtifactRegistries("hiddenyears:artifacts");
  artifacts.forEach((artifact) => {
    registry.add(artifact);
  });
  registry.register();
}

export function registerArtifactSlots() {
  const registry = new ArtifactSlotRegistries();
  registry.add(slots.ARTIFACT_HEAD);
  registry.add(slots.ARTIFACT_BODY);
  registry.add(slots.ARTIFACT_HAND);
  registry.add(slots.ARTIFACT_FEET);
  registry.add(slots.ARTIFACT_RUNES);
  registry.register();
}

export function registerArtifactForm() {
  ArtifactForm.addTrigger(undefined, {
    name: "hiddenyears:artifact",
    description: " %command.artifact.description",
    permissionLevel: CommandPermissionLevel.Any,
    cheatsRequired: false
  });
}
