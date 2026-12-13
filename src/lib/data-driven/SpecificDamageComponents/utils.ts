import {
  ItemComponentHitEntityEvent,
  CustomComponentParameters,
  EntityDamageCause,
  Player,
  Entity,
  system
} from "@minecraft/server";
import { Random } from "@occultus/random-api";
import { hasFamily } from "@occultus/toolkit";
import { SpecificDamageParams } from "./ComponentParams";

export function installSpecificDamageComponents(name: string) {
  system.beforeEvents.startup.subscribe((init) => {
    const item = init.itemComponentRegistry;
    item.registerCustomComponent(name, {
      onHitEntity(arg0, arg1) {
        onSpecificDamageHitEntity(arg0, arg1);
      }
    });
  });
}

function onSpecificDamageHitEntity(
  arg0: ItemComponentHitEntityEvent,
  arg1: CustomComponentParameters
) {
  const params = arg1.params as SpecificDamageParams;
  const specificDamage = getSpecificDamage(arg0.hitEntity, params);
  if (specificDamage > 0) {
    arg0.hitEntity.applyDamage(specificDamage, {
      cause: EntityDamageCause.none,
      damagingEntity: arg0.attackingEntity
    });
    if (arg0.attackingEntity instanceof Player) {
      arg0.attackingEntity.onScreenDisplay.setActionBar({
        translate: "ui.specific_damage",
        with: [specificDamage.toString()]
      });
    }
  }
}
function getSpecificDamage(
  entity: Entity,
  params: SpecificDamageParams
): number {
  const data = params;
  if (!data) return 0;
  if (data.length === 0) return 0;
  for (const d of data) {
    if (hasFamily(entity, d.family))
      return typeof d.damage === "number"
        ? d.damage
        : Random.integer(d.damage[0], d.damage[1]);
  }
  return 0;
}
