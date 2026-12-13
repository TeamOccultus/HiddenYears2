import { MessageFormData } from "@minecraft/server-ui";
import { Task } from "../api/Task";
import { TaskGroup } from "../api/TaskGroup";
import { Player } from "@minecraft/server";
import { Format } from "@occultus/text-api";
import { parseToRaw } from "@occultus/text-api";

export class LockedScreen {
  static create(task: Task | TaskGroup, player: Player): MessageFormData {
    const previous = task.options.previousTask;
    if (previous === "none") {
      throw new Error("Previous task is not set");
    }
    const form = new MessageFormData();
    // 任务未解锁
    form.title({ translate: "task.locked" });
    // 你需要完成以下任务来解锁这组任务：
    form.body({
      rawtext: [
        { translate: "task.locked.body" },
        { text: Format.newLine },
        parseToRaw(previous.name, player)
      ]
    });
    form.button1({ translate: "gui.back" });
    // 前往完成
    form.button2({ translate: "ui.task.goto" });
    return form;
  }
}
