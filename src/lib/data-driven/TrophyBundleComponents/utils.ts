import {
  ItemComponentUseEvent,
  CustomComponentParameters,
  ItemStack,
  world,
  system
} from "@minecraft/server";
import { TrophyBundleParams } from "./ComponentParams";
import { setEquipmentItem } from "@occultus/toolkit";
import { loot } from "@occultus/loot-api";
import { OccultusError } from "@occultus/core";

export function installTrophyBundleComponent(name: string) {
  system.beforeEvents.startup.subscribe((arg) => {
    arg.itemComponentRegistry.registerCustomComponent(name, {
      onUse(arg0, arg1) {
        onUse(arg0, arg1);
      }
    });
  });
}

function onUse(arg0: ItemComponentUseEvent, arg1: CustomComponentParameters) {
  const { source, itemStack } = arg0;
  if (!itemStack) return;
  setEquipmentItem(source);

  const p = arg1.params as TrophyBundleParams;
  system.runTimeout(() => {
    source.playSound("bundle.drop_contents");
    loot(source.dimension, source.location, getLootTable(itemStack, p));
  }, 10);
}

function getLootTable(
  itemStack: ItemStack,
  params: TrophyBundleParams
): string {
  if (params.table_source === "hardcode") {
    if (typeof params.loot_table === "string") return params.loot_table;
    throw new OccultusError("Invalid loot table!");
  }
  let table = itemStack.getDynamicProperty("starock:loot_table");
  if (!table) table = itemStack.getDynamicProperty("hiddenyears:loot_table");
  if (typeof table === "string") return table;
  throw new OccultusError("Invalid loot table!");
}
