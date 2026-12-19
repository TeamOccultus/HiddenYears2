import {
  Block,
  BlockComponentPlayerInteractEvent,
  Player,
  system
} from "@minecraft/server";
import { BossSpawnerParams } from "./ComponentParams";
import { consumeEquipmentAmount, getEquipmentItem } from "../../toolkit/entity/entityUtils";
import { Vector3Utils } from "../../math/index";
import { OccultusError } from "@occultus/core";

/**
 * 注册 {@link BossSpawnerBlockComponents}
 * @param componentName
 */
export function installBossSpawnerComponent(componentName: string) {
  system.beforeEvents.startup.subscribe((init) => {
    const block = init.blockComponentRegistry;
    block.registerCustomComponent(componentName, {
      onPlayerInteract(arg0, arg1) {
        const p = arg1.params as BossSpawnerParams;
        onPlayerInteract(arg0, p);
      }
    });
  });
}

function onPlayerInteract(
  arg0: BlockComponentPlayerInteractEvent,
  params: BossSpawnerParams
) {
  const { player, block } = arg0;
  if (!player) throw new OccultusError("Cannot find player object!");
  const item = getEquipmentItem(player);
  if (params.key === "none") {
    onSpawn(block, player, params);
    return;
  }
  if (item?.typeId === params.key) {
    onSpawn(block, player, params);
    consumeEquipmentAmount(player, 1);
    return;
  }
  player.onScreenDisplay.setActionBar({
    translate: "message.hiddenyears:need_boss_key"
  });
}

function onSpawn(block: Block, player: Player, params: BossSpawnerParams) {
  block.dimension.spawnEntity<string>(
    params.boss,
    Vector3Utils.add(block.location, { x: 2, y: 0, z: 0 })
  );
  player.playSound(params.client_events.sound_event ?? "empty");
  block.setType(params.transform_to);
  if (params.client_events.title) {
    player.onScreenDisplay.setTitle({
      translate: params.client_events.title
    });
  }
  if (params.client_events.subtitle) {
    player.onScreenDisplay.updateSubtitle({
      translate: params.client_events.subtitle
    });
  }
  if (params.fade) {
    const { fade_in: fadeIn, fade_out: fadeOut, hold } = params.fade;
    player.camera.fade({
      fadeTime: {
        fadeInTime: fadeIn,
        fadeOutTime: fadeOut,
        holdTime: hold
      }
    });
  }
}
