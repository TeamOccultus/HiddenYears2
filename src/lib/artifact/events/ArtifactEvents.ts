import {
  CustomCommand,
  CustomCommandSource,
  CustomCommandStatus,
  EntityHitEntityAfterEvent,
  EntityHurtAfterEvent,
  ItemComponentUseEvent,
  Player,
  PlayerBreakBlockAfterEvent,
  system,
  world
} from "@minecraft/server";
import { ArtifactUtils } from "../utils/ArtifactUtils";
import { ArtifactForm } from "../api/ArtifactForm";
import { EventBus } from "@occultus/core";
import {
  ArtifactHitEntityEvent,
  ArtifactHurtEvent,
  ArtifactMineBlockEvent
} from "../api/EventData";
import { setEquipmentItem } from "../../toolkit/entity/entityUtils";
import { parseText } from "../../text/lib/parser";

export class ArtifactEvents {
  static registryConponent(componentName: string) {
    system.beforeEvents.startup.subscribe((arg) => {
      arg.itemComponentRegistry.registerCustomComponent(componentName, {
        onUse(arg0, _arg1) {
          ArtifactEvents.onUse(arg0);
        }
      });
    });
    world.afterEvents.playerBreakBlock.subscribe((arg) => {
      ArtifactEvents.onMineBlock(arg);
    });
    world.afterEvents.entityHitEntity.subscribe((arg) => {
      ArtifactEvents.onHitEntity(arg);
    });
    world.afterEvents.entityHurt.subscribe((arg) => {
      ArtifactEvents.onHurt(arg);
    });
    world.afterEvents.playerSpawn.subscribe((arg) => {
      if (arg.player.hasTag("artifact_cooldown") && arg.player.isValid) {
        arg.player.removeTag("artifact_cooldown");
      }
    });
  }
  static onUse(arg: ItemComponentUseEvent) {
    const { itemStack, source } = arg;
    if (!itemStack) return;
    if (source.hasTag("artifact_cooldown")) {
      // 饰品冷却中！
      source.onScreenDisplay.setActionBar({
        rawtext: [{ translate: "ui.artifact_cooldown" }]
      });
      return;
    }
    const artifact = ArtifactUtils.getArtifactRegistry().get(itemStack?.typeId);
    if (!artifact) throw new Error("Invalid artifact!");
    setEquipmentItem(source);
    source.playSound(artifact.equipmentSound);
    system.waitTicks(5).then(() => {
      artifact.slot.equipArtifact(source, artifact, arg);
      const name = parseText(artifact.name, arg.source);
      source.onScreenDisplay.setActionBar({
        rawtext: [
          { translate: "ui.artifact_equipped" },
          typeof name === "string" ? { text: name } : name
        ]
      });
      source.addTag("artifact_cooldown");
      system.runTimeout(() => {
        if (source.isValid) source.removeTag("artifact_cooldown");
      }, 100);
    });
  }
  static onHitEntity(arg: EntityHitEntityAfterEvent) {
    const { damagingEntity } = arg;
    if (!(damagingEntity instanceof Player)) return;
    ArtifactUtils.getArtifactSlotRegistry()
      .getAll()
      .forEach((slot) => {
        const artifact = slot.getArtifact(damagingEntity);
        if (!artifact) return;
        EventBus.getInstance().emit<ArtifactHitEntityEvent>(
          "artifact:hit_entity",
          {
            artifact: artifact,
            ...arg
          }
        );
      });
  }
  static onMineBlock(arg: PlayerBreakBlockAfterEvent) {
    const { player } = arg;
    ArtifactUtils.getArtifactSlotRegistry()
      .getAll()
      .forEach((slot) => {
        const artifact = slot.getArtifact(player);
        if (!artifact) return;
        EventBus.getInstance().emit<ArtifactMineBlockEvent>(
          "artifact:mine_block",
          {
            artifact: artifact,
            ...arg
          }
        );
      });
  }
  static onHurt(arg: EntityHurtAfterEvent) {
    const { hurtEntity } = arg;
    if (!(hurtEntity instanceof Player)) return;
    ArtifactUtils.getArtifactSlotRegistry()
      .getAll()
      .forEach((slot) => {
        const artifact = slot.getArtifact(hurtEntity);
        if (!artifact) return;
        EventBus.getInstance().emit<ArtifactHurtEvent>("artifact:hurt", {
          artifact: artifact,
          ...arg
        });
      });
  }
  static registryFormComponent(componentName: string) {
    system.beforeEvents.startup.subscribe((arg) => {
      arg.itemComponentRegistry.registerCustomComponent(componentName, {
        onUse(arg0, _arg1) {
          new ArtifactForm().display(arg0.source, []);
        }
      });
    });
  }
  static registryFormCommand(command: CustomCommand) {
    system.beforeEvents.startup.subscribe((arg) => {
      arg.customCommandRegistry.registerCommand(command, (origin) => {
        if (origin.sourceType !== CustomCommandSource.Entity)
          return {
            status: CustomCommandStatus.Failure
          };
        if (!(origin.sourceEntity instanceof Player))
          return {
            status: CustomCommandStatus.Failure
          };
        new ArtifactForm().display(origin.sourceEntity, []);
        return {
          status: CustomCommandStatus.Success
        };
      });
    });
  }
}
