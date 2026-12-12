import { CustomCommand, Player, system } from "@minecraft/server";
import { ActionFormData } from "@minecraft/server-ui";
import { ArtifactUtils } from "../utils/ArtifactUtils";
import { Artifact } from "./Artifact";
import { ArtifactSlot } from "./ArtifactSlot";
import { ArtifactEvents } from "../events/ArtifactEvents";
import { FormLike } from "@occultus/core";
import { parseText } from "../../text";

export class ArtifactForm extends FormLike {
  static addTrigger(itemComponent?: string, command?: CustomCommand) {
    if (itemComponent) ArtifactEvents.registryFormComponent(itemComponent);
    if (command) ArtifactEvents.registryFormCommand(command);
  }
  constructor() {
    super();
  }
  display(player: Player, backTo: FormLike[]) {
    const form = new ActionFormData();
    form.title({ translate: "ui.artifact" });
    form.body({ translate: "ui.artifact.description" });
    const artifacts: (Artifact | ArtifactSlot)[] = [];
    ArtifactUtils.getArtifactSlotRegistry()
      .getAll()
      .forEach((slot) => {
        const artifact = slot.getArtifact(player);
        if (artifact) {
          form.button(
            ArtifactUtils.getArtifactSlotName(player, slot.name, artifact.name),
            artifact.iconPath
          );
          artifacts.push(artifact);
          return;
        }
        form.button(parseText(slot.name, player), slot.iconPath);
        artifacts.push(slot);
      });
    system.run(() => {
      form.show(player).then((response) => {
        if (response.canceled || response.selection === undefined) {
          this.quit(player, backTo as readonly FormLike[]);
          return;
        }
        this.jumpTo(
          player,
          artifacts[response.selection],
          backTo as readonly FormLike[]
        );
      }).catch(err=>{
        console.error(err);
        this.quit(player, backTo as readonly FormLike[]);
      })
    });
  }
}
