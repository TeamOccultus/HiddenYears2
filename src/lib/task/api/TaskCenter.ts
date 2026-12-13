import { CustomCommand, Player } from "@minecraft/server";
import { TextProvider } from "@occultus/text-api";
import { TaskCenterOptions } from "../interface/TaskCenterOptions";
import { TaskListScreen } from "../ui/TaskListScreen";
import { TaskUtils } from "../utils/TaskUtils";
import { FormLike } from "@occultus/core";

/**
 * 表示任务中心的类，即所谓「任务书/任务面板」
 */
export class TaskCenter extends FormLike {
  constructor(
    readonly id: string,
    public name: TextProvider,
    public description: TextProvider,
    public options: TaskCenterOptions
  ) {
    super();
  }
  /**
   * 向玩家展示任务中心
   * @param player 要展示的玩家
   */
  display(player: Player, backTo: FormLike[]) {
    const { screen, tasks } = TaskListScreen.create(this, player);
    screen
      .show(player)
      .then((response) => {
        if (response.canceled) return this.quit(player, backTo);
        if (response.selection === undefined) return this.quit(player, backTo);
        return this.jumpTo(player, tasks[response.selection], backTo);
      })
      .catch((err) => {
        console.error(err);
        this.quit(player, backTo);
      });
  }
  addTrigger(itemComponent?: string, command?: CustomCommand) {
    if (itemComponent) TaskUtils.registryComponent(itemComponent, this);
    if (command) TaskUtils.registryCommand(command, this);
  }
}
