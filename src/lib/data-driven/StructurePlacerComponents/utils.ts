import {
  CustomComponentParameters,
  ItemComponentUseEvent,
  Player,
  StructureAnimationMode,
  StructurePlaceOptions,
  system,
  world
} from "@minecraft/server";
import { StructurePlacerComponentParams } from "./ComponentsParams";
import { consumeEquipmentAmount } from "@occultus/toolkit";
import { WarningForm } from "./WarningForm";

export function installStructurePlacerComponent(name: string) {
  system.beforeEvents.startup.subscribe((arg) => {
    arg.itemComponentRegistry.registerCustomComponent(name, {
      onUse(arg0, arg1) {
        const p = arg1.params as StructurePlacerComponentParams;
        if (p.show_warning) {
          WarningForm.display(arg0.source).then((response) => {
            if (response.selection === undefined || response.selection === 2)
              return;
            if (response.selection === 1) onUse(arg0, arg1);
          });
          return;
        }
        onUse(arg0, arg1);
      }
    });
  });
}

function parseAnimationMode(mode: string): StructureAnimationMode {
  switch (mode) {
    case "blocks":
      return StructureAnimationMode.Blocks;
    case "layers":
      return StructureAnimationMode.Layers;
    case "none":
      return StructureAnimationMode.None;
    default:
      return StructureAnimationMode.Blocks;
  }
}

function checkHeight(
  player: Player,
  max: number = 256,
  min: number = -64
): boolean {
  if (player.location.y < min || player.location.y > max) {
    return false;
  }
  return true;
}

function onUse(arg0: ItemComponentUseEvent, arg1: CustomComponentParameters) {
  const { source, itemStack } = arg0;
  const p = arg1.params as StructurePlacerComponentParams;
  if (!checkHeight(source, p.max_height, p.min_height)) {
    source.onScreenDisplay.setActionBar({
      translate: "message.hiddenyears:cant_place",
      with: [p.min_height.toString(), p.max_height.toString()]
    });
    return;
  }
  consumeEquipmentAmount(source, 1);
  let struc = world.structureManager.get(p.id);
  let options: StructurePlaceOptions = {};
  if (!struc) {
    throw new Error("Cannot find structure with id " + p.id + "!");
  }
  if (!p.place_offset) {
    p.place_offset = [0, 0, 0];
  }
  if (p.animation) {
    options = {
      animationMode: parseAnimationMode(p.animation.type),
      animationSeconds: p.animation.seconds
    };
  }
  world.structureManager.place(
    struc,
    arg0.source.dimension,
    {
      x: arg0.source.location.x + p.place_offset[0],
      y: arg0.source.location.y + p.place_offset[1],
      z: arg0.source.location.z + p.place_offset[2]
    },
    options
  );
}
