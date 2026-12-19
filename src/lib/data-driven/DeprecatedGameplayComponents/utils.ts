import {
  ItemStack,
  PlayerSpawnAfterEvent,
  system,
  world
} from "@minecraft/server";
import { ModInitializer, OccultusError } from "@occultus/core";
import { DeprecatedGameplayParams } from "./ComponentParams";
import { getContainer } from "@/lib/toolkit/entity/entityUtils";

export function installDeprecatedComponents(name: string) {
  registryComponent(name);
  world.afterEvents.playerSpawn.subscribe((event) => {
    listeningForSpawn(event, name);
  });
}

function registryComponent(name: string) {
  system.beforeEvents.startup.subscribe((init) => {
    const [item, block] = [
      init.itemComponentRegistry,
      init.blockComponentRegistry
    ];
    item.registerCustomComponent(name, {});
    block.registerCustomComponent(name, {});
  });
}

function listeningForSpawn(event: PlayerSpawnAfterEvent, name: string) {
  const container = getContainer(event.player);
  if (!container) {
    throw new OccultusError("Cannot get container from the player!");
  }
  let total: number = 0;
  for (let slot = 0; slot < container.size; slot++) {
    const itemStack: undefined | ItemStack = container.getItem(slot);
    if (!itemStack) continue;
    if (!itemStack.hasComponent(name)) continue;
    total++;
    const params = itemStack.getComponent(name)?.customComponentParameters
      .params as DeprecatedGameplayParams;
    if (!params.replace_to) {
      container.setItem(slot);
      continue;
    }
    container.setItem(
      slot,
      new ItemStack(
        params.replace_to,
        params.replace_amount ?? itemStack.amount
      )
    );
  }
  console.log(
    `${ModInitializer.getInitializer().getModName()} Deprecated Gameplay Check: ${total} items or blocks were replaced`
  );
  if (total > 0) {
    event.player.sendMessage({
      translate: "starock:message.deprecated_gameplay",
      with: [total.toString()]
    });
  }
}
