import { ActionFormData } from "@minecraft/server-ui";
import { TaskCenter } from "../api/TaskCenter";
import { TaskGroup } from "../api/TaskGroup";
import { Player } from "@minecraft/server";
import { parseToRaw } from "@occultus/text-api";
import { Task } from "../api/Task";
import { TaskUtils } from "../utils/TaskUtils";

export class TaskListScreen {
  private constructor(
    readonly screen: ActionFormData,
    readonly tasks: (Task | TaskGroup)[]
  ) {}
  static create(
    origin: TaskCenter | TaskGroup,
    player: Player
  ): TaskListScreen {
    const form = new ActionFormData();
    form.title(parseToRaw(origin.name, player));
    form.body(parseToRaw(origin.description, player));
    if (origin instanceof TaskGroup) {
      // 获取奖励
      form.button({ translate: "ui.getAward" });
    }
    const tasks: (Task | TaskGroup)[] = [];
    origin.options.tasks.forEach((task) => {
      if (!task.isVisible(player)) return;
      form.button(
        TaskUtils.getTaskListButtonName(task, player),
        task.options.iconPath
      );
      tasks.push(task);
    });
    return { screen: form, tasks: tasks };
  }
}
