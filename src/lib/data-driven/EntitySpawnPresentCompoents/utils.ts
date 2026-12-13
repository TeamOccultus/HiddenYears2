import { system } from "@minecraft/server";
import { EntitySpawnPresentComponents } from "./Components";

/**
 * 向游戏中注册 {@link EntitySpawnPresentComponents}
 * @param name
 */
export function installSpawnPresentComponent(name: string) {
  system.beforeEvents.startup.subscribe((arg) => {
    arg.blockComponentRegistry.registerCustomComponent(name, {});
    arg.itemComponentRegistry.registerCustomComponent(name, {});
  });
}
