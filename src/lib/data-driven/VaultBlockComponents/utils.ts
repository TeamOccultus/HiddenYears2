import {
  Block,
  BlockComponentPlayerInteractEvent,
  Player,
  system
} from "@minecraft/server";
import { VaultBlockComponentParams } from "./ComponentParams";
import {
  consumeEquipmentAmount,
  getEquipmentItem
} from "@occultus/toolkit";
import { Vector3Utils } from "@occultus/math-api";
import { loot } from "@occultus/loot-api";

export function installVaultComponents(name: string) {
  system.beforeEvents.startup.subscribe((init) => {
    const block = init.blockComponentRegistry;
    block.registerCustomComponent(name, {
      onPlayerInteract(arg0, arg1) {
        const p = arg1.params as VaultBlockComponentParams;
        onPlayerInteract(arg0, p);
      }
    });
  });
}

function award(block: Block, player: Player, params: VaultBlockComponentParams) {
  loot(
    block.dimension,
    Vector3Utils.add(block.location, { x: 0, y: 1, z: 0 }),
    params.table
  );
  player.playSound(params.sound_event ?? "empty");
  block.setType(params.transform_to);
}

function onPlayerInteract(
  arg0: BlockComponentPlayerInteractEvent,
  params: VaultBlockComponentParams
) {
  const { player, block } = arg0;
  if (!player || !block) return;
  const item = getEquipmentItem(player);
  if (params.key === "none") {
    award(block, player, params);
    return;
  }
  if (!item) return;
  if (item.typeId === params.key) {
    award(block, player, params);
    consumeEquipmentAmount(player);
    return;
  }
  player.onScreenDisplay.setActionBar({
    translate: "message.starock:need_key"
  });
}
