import { system } from "@minecraft/server";
import { InteractableBlockComponents } from "./Components";

/**
 * 向游戏中注册 {@link InteractableBlockComponents}
 * @param name 
 */
export function installInteractableBlockComponent(name: string) {
  system.beforeEvents.startup.subscribe((arg) => {
    arg.blockComponentRegistry.registerCustomComponent(name, {
      onPlayerInteract(_arg) {}
    });
  });
}
