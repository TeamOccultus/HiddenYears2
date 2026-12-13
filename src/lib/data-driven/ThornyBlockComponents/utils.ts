import { system, EntityDamageCause } from "@minecraft/server";
import { RandomEvent } from "@occultus/random-api";
import { ThornyBlockComponentParams } from "./ComponentParams";

export function installThornyBlockComponents(name: string) {
  system.beforeEvents.startup.subscribe((event) => {
    event.blockComponentRegistry.registerCustomComponent(name, {
      onTick(arg0, arg1) {
        const p = arg1.params as ThornyBlockComponentParams;
        if (!p.exclude_entities) p.exclude_entities = [];
        const entities = arg0.dimension.getEntitiesAtBlockLocation(
          arg0.block.location
        );
        const damagedEntities = entities.filter((entity) => {
          return p.exclude_entities?.includes(entity.typeId);
        });
        new RandomEvent(p.chance, () => {
          damagedEntities.forEach((entity) => {
            entity.applyDamage(p.damage, {
              cause: EntityDamageCause.contact
            });
          });
        });
      }
    });
  });
}
