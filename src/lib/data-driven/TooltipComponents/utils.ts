import { system, world } from "@minecraft/server";
import { getContainer } from "@occultus/toolkit";
import { TooltipComponentParams } from "./ComponentParams";

export function installTooltipComponents(name: string) {
  registryComponent(name);
  listeningForAddLore(name);
}

function registryComponent(name: string) {
  system.beforeEvents.startup.subscribe((arg) => {
    arg.itemComponentRegistry.registerCustomComponent(name, {});
  });
}

function listeningForAddLore(name: string) {
  world.afterEvents.playerInventoryItemChange.subscribe((arg) => {
    if (!arg.itemStack) return;
    if (!arg.itemStack.hasComponent(name)) return;
    if (arg.itemStack.getLore().length > 0) return;
    const { itemStack, slot, player } = arg;
    const params = arg.itemStack.getComponent(name)?.customComponentParameters
      .params as TooltipComponentParams;
    const [newItem, lore] = [itemStack, itemStack.getRawLore()];
    params.tooltips.forEach((str, index) => {
      if (index === 0 && !params.remove_first_blank_line) {
        lore.push({ text: "§r" });
      }
      lore.push({ translate: str });
    });
    newItem.setLore(lore);
    getContainer(player)?.setItem(slot, newItem);
  });
}
