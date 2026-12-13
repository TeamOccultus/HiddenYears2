import { Player } from "@minecraft/server";
import { TextProvider } from "@occultus/text-api";
import { TaskGroupOptions } from "../interface/TaskGroupOptions";
import { TaskStatus } from "../enum/TaskStatus";
import { Task } from "./Task";
import { TaskCenter } from "./TaskCenter";
import { LockedScreen } from "../ui/LockedScreen";
import { TaskListScreen } from "../ui/TaskListScreen";
import { FormLike } from "@occultus/core";

export class TaskGroup extends FormLike {
  constructor(
    readonly id: string,
    public name: TextProvider,
    public description: TextProvider,
    public options: TaskGroupOptions
  ) {
    super();
  }
  display(player: Player, backTo: FormLike[]) {
    if (this.getStatus(player) === TaskStatus.Locked) {
      this.lockedDisplay(player, backTo);
      return;
    }
    const { screen, tasks } = TaskListScreen.create(this, player);
    screen
      .show(player)
      .then((response) => {
        if (response.canceled) {
          return this.quit(player, backTo);
        }
        if (response.selection === undefined) {
          return this.quit(player, backTo);
        }
        if (response.selection === 0) {
          if (this.hasOwnedAward(player)) {
            // 你已经领取过该奖励！
            player.onScreenDisplay.setActionBar({
              translate: "ui.taskGroup.award.owned"
            });
            return this.quit(player, backTo);
          }
          if (this.getStatus(player) === TaskStatus.Done) {
            this.giveAward(player);
          }
          return this.quit(player, backTo);
        }
        const selected = tasks[response.selection - 1];
        this.jumpTo(player, selected, backTo);
      })
      .catch((err) => {
        console.log(err);
        this.quit(player, backTo);
      });
  }
  isVisible(player: Player): boolean {
    if (this.isAvailable(player)) return true;
    if (this.options.hiddenWhenLocked) return false;
    return true;
  }
  isAvailable(player: Player): boolean {
    if (this.getStatus(player) === TaskStatus.Done) return true;
    if (this.options.previousTask === "none") return true;
    if (this.options.previousTask.getStatus(player) === TaskStatus.Done)
      return true;
    return false;
  }
  getStatus(player: Player): TaskStatus {
    if (
      this.options.tasks.every(
        (task) => task.getStatus(player) === TaskStatus.Done
      )
    ) {
      return TaskStatus.Done;
    }
    if (this.options.previousTask === "none") return TaskStatus.Undone;
    if (this.options.previousTask.getStatus(player) === TaskStatus.Done)
      return TaskStatus.Undone;
    return TaskStatus.Locked;
  }
  hasOwnedAward(player: Player): boolean {
    return player.hasTag(`taskGroup.${this.id}.award`);
  }
  ownAward(player: Player) {
    player.addTag(`taskGroup.${this.id}.award`);
  }
  protected lockedDisplay(player: Player, backTo: FormLike[]) {
    const screen = LockedScreen.create(this, player);
    screen.show(player).then((response) => {
      if (this.options.previousTask === "none")
        return this.quit(player, backTo);
      if (response.selection === 1) {
        const previous = this.options.previousTask;
        this.jumpTo(player, previous, backTo);
      }
      this.quit(player, backTo);
    });
  }
  protected giveAward(player: Player) {
    this.options.awards.forEach((award) => award.give(player));
    this.ownAward(player);
  }
}
