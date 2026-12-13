import { system } from "@minecraft/server";
import { EventList } from "@occultus/random-api";
import { getEquipmentItem, consumeEquipmentAmount } from "@occultus/toolkit";
import { TransformableBlockComponentParams } from "./ComponentParams";

export function installTransformableBlockComponents(name: string) {
  system.beforeEvents.startup.subscribe((arg) => {
    arg.blockComponentRegistry.registerCustomComponent(name, {
      onPlayerInteract(arg0, arg1) {
        const { player, block, dimension } = arg0;
        const parmas = arg1.params as TransformableBlockComponentParams;
        if (!player) return;
        if (getEquipmentItem(player)?.typeId !== parmas.transform_item) {
          if (!parmas.tips || parmas.tips.length === 0) return;
          const list = new EventList([]);
          parmas.tips.forEach((str) => {
            list.data.push({
              weight: 10,
              event: () => {
                player.sendMessage({ translate: str });
              }
            });
          });
          list.call();
          return;
        }
        block.setType(parmas.transform_to);
        consumeEquipmentAmount(player, parmas.transform_count ?? 1);
        if (parmas.sound_event) {
          player.playSound(parmas.sound_event);
        }
        dimension.spawnParticle(
          parmas.particle ?? "minecraft:crop_growth_emitter",
          block.location
        );
      }
    });
  });
}
