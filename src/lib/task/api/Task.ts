import { parseText, parseToRaw, TextProvider } from "@occultus/text-api";
import { Player, world } from "@minecraft/server";
import { TaskOptions } from "../interface/TaskOptions";
import { TaskStatus } from "../enum/TaskStatus";
import { ActionFormData } from "@minecraft/server-ui";
import { TaskUtils } from "../utils/TaskUtils";
import { LockedScreen } from "../ui/LockedScreen";
import { TaskServer } from "./TaskServer";
import { FormLike } from "@occultus/core";

export class Task extends FormLike {
  private compeleteEvent: (player: Player, task: Task) => void = ()=>{};
  /**
   * @param id 任务的唯一标识符
   * @param name 任务名称
   * @param description 任务描述
   * @param options 任务的配置选项
   */
  constructor(
    readonly id: string,
    public name: TextProvider,
    public description: TextProvider,
    public options: TaskOptions
  ) {
    super();
  }
  /**
   * 向玩家展示任务
   * @param player 要展示任务的玩家
   * @param backTo 关闭任务 UI 后返回的界面
   */
  display(player: Player, backTo: FormLike[]) {
    if (this.getStatus(player) === TaskStatus.Locked) {
      this.lockedDisplay(player, backTo);
      return;
    }
    const form = new ActionFormData();
    form.title(parseText(this.name, player));
    form.body(TaskUtils.generateTaskBody(this, player));
    form.button({ translate: "gui.back" });
    if (this.getStatus(player) === TaskStatus.Done) {
      // 任务已完成
      form.button({ translate: "ui.task.done" });
    } else {
      // 提交任务
      form.button({ translate: "ui.task.submit" });
    }
    form.show(player).then((result) => {
      if (result.selection === 1) {
        if (this.getStatus(player) === TaskStatus.Done)
          return this.quit(player, backTo);
        if (this.checkConditions(player)) {
          this.complete(player);
          return this.quit(player, backTo);
        }
        player.sendMessage(TaskUtils.generateFailMessage(this, player));
        return this.quit(player, backTo);
      }
      this.quit(player, backTo);
    });
  }
  /**
   * 返回玩家是否可以在任务列表中看到该任务
   * @param player
   * @return 倘若玩家可以在任务列表中看到该任务返回`true`，否则返回`false`
   */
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
  /**
   * 获取任务状态
   * @param player 要获取任务状态的玩家
   * @return 玩家的任务状态
   */
  getStatus(player: Player): TaskStatus {
    if (player.hasTag("done:" + this.id)) return TaskStatus.Done;
    if (this.options.previousTask === "none") return TaskStatus.Undone;
    if (this.options.previousTask.getStatus(player) === TaskStatus.Done) {
      return TaskStatus.Undone;
    }
    return TaskStatus.Locked;
  }
  /**
   * 检查玩家是否能完成任务
   * @param player
   * @returns
   */
  protected checkConditions(player: Player): boolean {
    const conditions = this.options.conditions;
    if (conditions.length === 0) return true;
    return conditions.every((condition) => condition.check(player));
  }
  /**
   * 向玩家给予奖励
   * @param player
   */
  protected giveAwards(player: Player) {
    this.options.awards.forEach((award) => award.give(player));
  }
  complete(player: Player) {
    player.addTag("done:" + this.id);
    this.giveAwards(player);
    player.onScreenDisplay.setActionBar({
      rawtext: [
        // 你完成了任务：
        { translate: "ui.task.complete" },
        parseToRaw(this.name, player)
      ]
    });
    world.sendMessage({
      rawtext: [
        { translate: "ui.task.complete.world", with: [player.name] },
        parseToRaw(this.name, player)
      ]
    });
    this.compeleteEvent(player, this);
    player.playSound(this.options.completeSound ?? "random.levelup");
  }
  /**
   * 直接将任务上传到服务端监听器中
   *
   * **IMPORTANT: 除非任务使用的条件有特殊说明，否则此方法一般无用**
   * @param server
   */
  pushToServer(server: TaskServer) {
    server.addTask(this);
  }
  onComplete(event: (player: Player, task: Task) => void) {
    this.compeleteEvent = event;
  }
}
