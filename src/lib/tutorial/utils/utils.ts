import {
  system,
  CustomCommand,
  CustomCommandSource,
  CustomCommandStatus,
  Player
} from "@minecraft/server";
import { TutorialCenter } from "../api/TutorialCenter";

export function registerTutorialComponent(
  componentName: string,
  center: TutorialCenter
) {
  system.beforeEvents.startup.subscribe((arg) => {
    arg.itemComponentRegistry.registerCustomComponent(componentName, {
      onUse(arg0) {
        center.display(arg0.source, []);
      }
    });
  });
}

export function registerTutorialCommand(
  command: CustomCommand,
  center: TutorialCenter
) {
  system.beforeEvents.startup.subscribe((arg) => {
    arg.customCommandRegistry.registerCommand(command, (origin) => {
      system.run(() => {
        if (origin.sourceType !== CustomCommandSource.Entity)
          return {
            status: CustomCommandStatus.Failure
          };
        if (!(origin.sourceEntity instanceof Player))
          return {
            status: CustomCommandStatus.Failure
          };
        center.display(origin.sourceEntity, []);
        return {
          status: CustomCommandStatus.Success
        };
      });
      return {
        status: CustomCommandStatus.Failure
      };
    });
  });
}
