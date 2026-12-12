import { OccultusError, RegistriesManager } from "@occultus/core";
import { ArtifactRegistries } from "../api/base/ArtifactRegistries";
import { ArtifactSlotRegistries } from "../api/base/ArtifactSlotRegistries";
import { Player, RawMessage } from "@minecraft/server";
import { TextProvider } from "../../text/types/TextProvider";
import { parseText } from "../../text/lib/parser";
import { Color } from "../../text/api/Color";
import { Format } from "../../text/api/Format";

export class ArtifactUtils {
  static getArtifactRegistry() {
    const registry = RegistriesManager.getRegistry(
      "ArtifactRegistries"
    ) as ArtifactRegistries;
    if (!registry) throw new OccultusError("No artifact registry found!");
    return registry;
  }
  static getArtifactSlotRegistry() {
    const registry = RegistriesManager.getRegistry(
      "ArtifactSlotRegistries"
    ) as ArtifactSlotRegistries;
    if (!registry) {
      throw new OccultusError("No artifact slot registry found!");
    }
    return registry;
  }
  static getArtifactSlotName(
    player: Player,
    slotName: TextProvider,
    artifactName: TextProvider
  ): RawMessage {
    const [slot, artifact] = [
      parseText(slotName, player),
      parseText(artifactName, player)
    ];
    const rawtexts: RawMessage[] = [];
    rawtexts.push({ text: Color.darkPurple });
    rawtexts.push({ text: "[" });
    rawtexts.push(typeof slot === "string" ? { text: slot } : slot);
    rawtexts.push({ text: "]" });
    rawtexts.push({ text: Format.reset });
    rawtexts.push({ text: " " });
    rawtexts.push(typeof artifact === "string" ? { text: artifact } : artifact);
    return {
      rawtext: rawtexts
    };
  }
}
