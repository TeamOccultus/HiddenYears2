import { CustomCommand, Player, system } from "@minecraft/server";
import { CenterElement } from "../types/CenterElement";
import { TutorialListScreen } from "../ui/TutorialListScreen";
import { FormLike, OccultusError } from "@occultus/core";
import { Tutorial } from "./Tutorial";
import { RawTutorialData } from "../types/RawTutorialData";
import { registerTutorialCommand, registerTutorialComponent } from "../utils/utils";
import { TextProvider } from "@/lib/text/types/TextProvider";

/**
 * 表示教程中心的类
 */
export class TutorialCenter extends FormLike {
  /**
   * @param id 教程中心的唯一标识符
   * @param name 教程中心的名称
   * @param body 教程中心的描述
   * @param tutorials 教程中心要包含的教程与教程组
   */
  constructor(
    readonly id: string,
    public name: TextProvider,
    public body: TextProvider,
    public tutorials: CenterElement[]
  ) {
    super();
  }
  openToPlugin() {
    system.afterEvents.scriptEventReceive.subscribe((arg) => {
      if (arg.id !== `${this.id}.addTutorial`) return;
      if (!arg.message) return;
      try {
        const data = JSON.parse(arg.message) as RawTutorialData;
        this.tutorials.push(Tutorial.parse(data));
      } catch (err) {
        console.warn(`Failed to add tutorial to center ${this.id}!`);
        throw new OccultusError("Invalid tutorial data detected");
      }
    });
  }
  /**
   * 检查教程中心对指定玩家是否可用
   * @param player 要检查可用性的玩家对象
   * @return 教程中心是否对玩家可用
   */
  isAvailable(player: Player): boolean {
    return player.isValid;
  }

  /**
   * 添加触发器，可以通过物品组件或自定义命令来触发教程中心
   * @param itemComponent 可选的物品组件标识符，用于物品触发
   * @param command 可选的自定义命令对象，用于命令触发
   */
  addTrigger(itemComponent?: string, command?: CustomCommand): void {
    if (itemComponent) registerTutorialComponent(itemComponent, this);
    if (command) registerTutorialCommand(command, this);
  }

  /**
   * 向玩家显示教程中心内容
   * @param player 要显示内容的玩家
   */
  display(player: Player, backTo: FormLike[]): void {
    const screen = TutorialListScreen.createFromCenter(this, player);
    screen.form
      .show(player)
      .then((response) => {
        if (response.canceled || response.selection === undefined)
          return this.quit(player, backTo);
        const selected = screen.list[response.selection];
        this.jumpTo(player, selected, backTo);
      })
      .catch((err) => {
        console.error(err);
        this.quit(player, backTo);
      });
  }
}
