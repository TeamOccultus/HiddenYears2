import {
  ItemComponentUseEvent,
  ItemStack,
  Player,
  system
} from "@minecraft/server";
import { Artifact } from "./Artifact";
import { ArtifactUtils } from "../utils/ArtifactUtils";
import { MessageFormData } from "@minecraft/server-ui";
import { EventBus, FormLike } from "@occultus/core";
import { ArtifactBaseEvent } from "./EventData";
import { TextProvider } from "../../text/types/TextProvider";
import { parseText } from "../../text";

export class ArtifactSlot extends FormLike {
  constructor(
    readonly id: string,
    public name: TextProvider,
    public description: TextProvider,
    public iconPath?: string
  ) {
    super();
  }
  display(player: Player, backTo: FormLike[]) {
    const form = new MessageFormData();
    form.title(parseText(this.name, player));
    form.body(parseText(this.description, player));
    form.button1({ translate: "gui.confirm" });
    form.button2({ translate: "gui.back" });
    form
      .show(player)
      .then((_response) => {
        this.quit(player, backTo);
      })
      .catch((err) => {
        console.log(err);
        this.quit(player, backTo);
      });
  }
  getArtifactId(player: Player): string | undefined {
    const str = player.getDynamicProperty("starock:artifactSlot." + this.id);
    if (typeof str === "string") return str;
    player.setDynamicProperty("starock:artifactSlot.");
    return;
  }
  getArtifact(player: Player): Artifact | undefined {
    const id = this.getArtifactId(player);
    if (!id) return;
    return ArtifactUtils.getArtifactRegistry().get(id);
  }
  /**
   * 向饰品槽中装备饰品
   * @param player 要装备饰品的玩家
   * @param artifact 要装备的饰品
   */
  equipArtifact(
    player: Player,
    artifact?: Artifact,
    event?: ItemComponentUseEvent
  ) {
    const art = this.getArtifact(player);
    player.setDynamicProperty(
      "starock:artifactSlot." + this.id,
      artifact?.typeId
    );
    system.waitTicks(5).then(() => {
      if (art) {
        player.dimension.spawnItem(new ItemStack(art.typeId), player.location);
        EventBus.getInstance().emit<ArtifactBaseEvent>("artifact:unequip", {
          artifact: art,
          source: player,
          itemStack: event?.itemStack
        });
      }
      if (artifact) {
        EventBus.getInstance().emit<ArtifactBaseEvent>("artifact:equip", {
          artifact,
          source: player,
          itemStack: event?.itemStack
        });
      }
    });
  }
  /**
   * 卸下玩家的饰品
   *
   * **IMPORTANT: 这是一个内部 API，功能残缺**
   * @param player
   * @returns
   */
  unequipArtifact(player: Player) {
    const art = this.getArtifact(player);
    if (!art) return;
    system.runTimeout(() => {
      player.dimension.spawnItem(new ItemStack(art.typeId), player.location);
      EventBus.getInstance().emit<ArtifactBaseEvent>("artifact:unequip", {
        artifact: art,
        source: player
      });
    }, 10);
  }
}
