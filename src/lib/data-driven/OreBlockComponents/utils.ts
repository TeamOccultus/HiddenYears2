import { GameMode, system } from "@minecraft/server";
import { OreBlockComponents } from "./Components";
import { OreBlockComponentParams } from "./ComponentParams";
import { RandomEvent } from "@/lib/random/api/RandomEvent";

/**
 * 向游戏中注册 {@link OreBlockComponents}
 * @param name
 */
export function installOreBlockComponent(name: string) {
  system.beforeEvents.startup.subscribe((arg) => {
    arg.blockComponentRegistry.registerCustomComponent(name, {
      onPlayerBreak(callback, param) {
        const p = param.params as OreBlockComponentParams;
        if (!callback.player) return;
        if (callback.player.getGameMode() === GameMode.Creative) return;
        if (p.exp && typeof p.exp === "number") {
          new RandomEvent(p.exp_chance ?? 1, () => {
            if (typeof p.exp !== "number") return;
            callback.player!.addExperience(p.exp);
          }).call();
        }
      }
    });
  });
}
