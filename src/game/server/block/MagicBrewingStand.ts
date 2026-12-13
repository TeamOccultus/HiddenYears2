import {
  DataDrivenEntityTriggerAfterEvent,
  ItemStack,
  PlayerInteractWithBlockAfterEvent,
  RawMessage,
  system
} from "@minecraft/server";
import { ComplexPotionRecipeManager } from "../recipe/complexPotion/ComplexPotionRecipeManager";
import { ComplexPotionRecipeType } from "../recipe/complexPotion/ComplexPotionRecipeType";
import { default as translationMap } from "../../../../config/effect.json";
import { BlockEntity } from "../../../lib/entity/api/BlockEntity";
import { Vector3Utils } from "../../../lib/math/api/Vector3Utils";
import { consumeEquipmentAmount } from "../../../lib/toolkit/entity/entityUtils";
import { toVec3 } from "@occultus/api";
import { BlockWithEntity } from "../../../lib/entity/api/BlockWithEntity";
import { parseToRomanNumber } from "../../../lib/text/lib/parser";

function setLore(item: ItemStack, recipe: ComplexPotionRecipeType) {
  let lore = item.getLore();
  if (lore.length === 0) {
    item.setLore([
      "",
      { translate: "ui.complex_potion.effect" },
      {
        rawtext: [
          {
            text: "§r§f"
          },
          {
            // @ts-ignore
            translate: translationMap[recipe.effect]!
          },
          {
            text: ` ${parseToRomanNumber(recipe.amplifier + 1)}`
          },
          {
            text: ` (${recipe.duration / 20}`
          },
          {
            translate: "ui.complex_potion.second"
          }
        ]
      }
    ]);
    return;
  }
  let newLore: (string | RawMessage)[] = lore;
  newLore.push({
    rawtext: [
      {
        text: "§r§f"
      },
      {
        // @ts-ignore
        translate: translationMap[recipe.effect]!
      },
      {
        text: ` ${parseToRomanNumber(recipe.amplifier + 1)}`
      },
      {
        text: ` (${recipe.duration / 20}`
      },
      {
        translate: "ui.complex_potion.second"
      }
    ]
  });
  item.setLore(newLore);
}

export class MagicBrewingStand extends BlockWithEntity {
  constructor() {
    super(
      "hiddenyears:magic_brewing_stand",
      "hiddenyears:magic_brewing_stand"
      // "hiddenyears:magic_brewing_stand_tick"
    );
  }
  onInteract(event: PlayerInteractWithBlockAfterEvent): void {
    // Basic check
    const [item, entityData, player, block] = [
      event.beforeItemStack,
      this.getBlockEntityData(event.block),
      event.player,
      event.block
    ];
    if (!item) return;
    if (!entityData) return;
    const filledItem = BlockEntity.getStoredItem(entityData);

    if (filledItem.length === 0 && item?.hasTag("hiddenyears:complex_basic")) {
      player.onScreenDisplay.setActionBar({
        translate: "message.hiddenyears:ingredient_first"
      });
      return;
    }

    // When empty: add ingredient
    if (filledItem.length === 0) {
      if (!ComplexPotionRecipeManager.ingredients.includes(item?.typeId)) {
        player.onScreenDisplay.setActionBar({
          translate: "message.hiddenyears:not_a_ingredient"
        });
        return;
      }
      BlockEntity.storeItem(new ItemStack(item.typeId), entityData);
      consumeEquipmentAmount(player, 1);
      player.playSound("fall.stone");
      return;
    }
    if (filledItem.length !== 0 && !item?.hasTag("hiddenyears:complex_basic")) {
      player.onScreenDisplay.setActionBar({
        translate: "message.hiddenyears:has_ingredient"
      });
      return;
    }
    if (item?.hasTag("hiddenyears:complex_basic")) {
      const recipe = ComplexPotionRecipeManager.getRecipe(filledItem[0].typeId);
      if (!recipe) return;
      if (!ComplexPotionRecipeManager.canBeAdded(recipe, item)) return;
      const result = ComplexPotionRecipeManager.getResultItem(item, recipe);
      setLore(result, recipe);
      consumeEquipmentAmount(player, 1);
      system.waitTicks(10).then(() => {
        player.dimension.spawnItem(
          result,
          Vector3Utils.add(block.location, toVec3(0, 1, 0))
        );
        player.playSound("random.potion.brewed");
        BlockEntity.clearStoredItem(entityData);
      });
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
