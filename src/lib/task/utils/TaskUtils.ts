import {
  CustomCommand,
  CustomCommandSource,
  CustomCommandStatus,
  Player,
  RawMessage,
  system
} from "@minecraft/server";
import { Task } from "../api/Task";
import { parseToRaw } from "@occultus/text-api";
import { Format, Color } from "@occultus/text-api";
import { TaskStatus } from "../enum/TaskStatus";
import { TaskGroup } from "../api/TaskGroup";
import { TaskCenter } from "../api/TaskCenter";

export class TaskUtils {
  static generateTaskBody(task: Task, player: Player): RawMessage {
    const texts: RawMessage[] = [];
    texts.push(parseToRaw(task.description, player));
    texts.push({ text: Format.newLine }, { text: Format.newLine });
    // 提示：
    if (task.options.tips) {
      texts.push(
        { translate: "ui.task.tips" },
        parseToRaw(task.options.tips, player)
      );
      texts.push({ text: Format.newLine });
    }

    // 完成条件：
    texts.push({ translate: "ui.task.condition" });
    task.options.conditions.forEach((condition) => {
      texts.push(parseToRaw(condition.getTextProvider(), player));
    });
    texts.push({ text: Format.newLine });

    // 奖励：
    texts.push({ translate: "ui.task.award" });
    task.options.awards.forEach((award) => {
      texts.push(parseToRaw(award.getTextProvider(), player));
    });
    texts.push({ text: Format.newLine });

    return {
      rawtext: texts
    };
  }
  static generateFailMessage(task: Task, player: Player): RawMessage {
    const texts: RawMessage[] = [];
    // 你无法提交该任务，因为：
    texts.push({ translate: "ui.task.failed_reason" });
    task.options.conditions.forEach((condition) => {
      if (condition.check(player)) return;
      // eg. 你没有获取 114514 个方漓猫
      texts.push(parseToRaw(condition.getFailedReason(), player));
    });
    return {
      rawtext: texts
    };
  }
  static getTaskListButtonName(
    task: Task | TaskGroup,
    player: Player
  ): RawMessage {
    const raw: RawMessage[] = [];
    if (task.getStatus(player) === TaskStatus.Done) {
      raw.push({ text: Color.darkGreen });
      raw.push({ text: "✔" });
      raw.push({ text: Format.reset }, { text: "" });
    }
    raw.push(parseToRaw(task.name, player));
    return { rawtext: raw };
  }
  static generateGroupAwardButton(task: TaskGroup, player: Player): RawMessage {
    const raw: RawMessage[] = [];
    if (task.hasOwnedAward(player)) {
      raw.push({ text: Color.darkGreen });
      raw.push({ text: "✔" });
      raw.push({ text: Format.reset }, { text: "" });
    }
    raw.push({ translate: "ui.task.getAward" });
    return { rawtext: raw };
  }
  static registryComponent(componentName: string, center: TaskCenter) {
    system.beforeEvents.startup.subscribe((arg) => {
      arg.itemComponentRegistry.registerCustomComponent(componentName, {
        onUse(arg0) {
          center.display(arg0.source, []);
        }
      });
    });
  }
  static registryCommand(command: CustomCommand, center: TaskCenter) {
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
}
