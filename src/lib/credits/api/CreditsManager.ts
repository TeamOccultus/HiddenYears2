import {
  CustomCommand,
  CustomCommandSource,
  CustomCommandStatus,
  Player,
  system
} from "@minecraft/server";
import { parseCredits } from "../lib/parseCredits";
import { Credits } from "../types/Credits";
import { CreditsScreen } from "../ui/CreditsScreen";

export class CreditsManager {
  constructor(
    public title: string,
    public data: Credits
  ) {}
  parse() {
    return parseCredits(this.title, this.data);
  }
  /**
   * 注册一个自定义命令使玩家可以看到鸣谢名单
   * @param command
   */
  registerCommand(command: CustomCommand) {
    system.beforeEvents.startup.subscribe((arg) => {
      arg.customCommandRegistry.registerCommand(command, (origin) => {
        system.run(() => {
          if (origin.sourceType !== CustomCommandSource.Entity)
            return {
              status: CustomCommandStatus.Failure
            };
          if (!origin.sourceEntity)
            return {
              status: CustomCommandStatus.Failure
            };
          if (!(origin.sourceEntity instanceof Player))
            return {
              status: CustomCommandStatus.Failure
            };
          new CreditsScreen(this.title, this.data).display(
            origin.sourceEntity,
            []
          );
          return {
            status: CustomCommandStatus.Success
          };
        });
        return {
          status: CustomCommandStatus.Success
        };
      });
    });
  }
}
