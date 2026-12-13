import {
  DataDrivenEntityTriggerAfterEvent,
  ItemStack,
  PlayerInteractWithBlockAfterEvent
} from "@minecraft/server";
import { CrusherRecipeManager } from "../recipe/crusher/CrusherRecipeManager";
import { BlockWithEntity } from "../../../lib/entity/api/BlockWithEntity";
import { consumeAmount } from "../../../lib/toolkit/item/item";
import { BlockEntity } from "../../../lib/entity/api/BlockEntity";
import { setEquipmentItem } from "../../../lib/toolkit/entity/entityUtils";
import { Vector3Utils } from "../../../lib/math/api/Vector3Utils";

export class Crusher extends BlockWithEntity {
  constructor() {
    super(
      "hiddenyears:crusher",
      "hiddenyears:crusher",
      // "hiddenyears:crusher_tick"
    );
  }
  onInteract(event: PlayerInteractWithBlockAfterEvent): void {
    const [item, entityData, player, block] = [
      event.beforeItemStack,
      this.getBlockEntityData(event.block),
      event.player,
      event.block
    ];
    if (!item) return;
    if (!entityData) return;
    const filledItem = BlockEntity.getStoredItem(entityData);
    if (!filledItem) {
      if (!CrusherRecipeManager.ingredients.includes(item?.typeId)) {
        player.sendMessage({
          translate: "message.hiddenyears:cant_be_crushed"
        });
        return;
      }
      BlockEntity.storeItem(new ItemStack(item.typeId), entityData);
      const eqItem = consumeAmount(item, 1);
      setEquipmentItem(player, eqItem);
      player.playSound("fall.stone");
      return;
    }
    if (item?.hasTag("minecraft:is_pickaxe")) {
      const output = CrusherRecipeManager.getResult(filledItem[0].typeId);
      if (!output) return;
      player.dimension.spawnItem(
        output,
        Vector3Utils.add(event.block.location, { x: 0, y: 1, z: 0 })
      );
      player.playSound("random.anvil_use");
      BlockEntity.clearStoredItem(entityData);
    }
  }
  onTick(args: DataDrivenEntityTriggerAfterEvent): void {
    const entityData = BlockEntity.getData(args.entity);
    if (!entityData) return;
    const filledItem = BlockEntity.getStoredItem(entityData);
    if (!filledItem) return;
    const { x, y, z } = entityData.block.location;
    entityData.entity.dimension.spawnParticle(filledItem[0].typeId, {
      x: x,
      y: y + 1,
      z: z
    });
  }
}
