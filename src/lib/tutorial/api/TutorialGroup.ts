import { Player } from "@minecraft/server";
import { TutorialCenter } from "./TutorialCenter";
import { TextProvider } from "@occultus/text-api";
import { TutorialGroupConfig } from "../interface/TutorialGroupConfig";
import { TutorialListScreen } from "../ui/TutorialListScreen";
import { TutorialSet } from "../types";
import { FormLike } from "@occultus/core";

/**
 * 表示教程组的类
 */
export class TutorialGroup extends FormLike {
  /**
   * @param id 教程组的唯一标识符
   * @param name 教程组的名称
   * @param body 教程组的描述
   * @param config 教程组的相关配置
   */
  constructor(
    readonly id: string,
    public name: TextProvider,
    public body: TextProvider | TutorialSet[],
    public config: TutorialGroupConfig
  ) {
    super();
  }

  /**
   * 检查教程组对指定玩家是否可用
   * @param player 要检查可用性的玩家对象
   * @return 教程组是否对玩家可用
   */
  isAvailable(player: Player): boolean {
    return player.isValid;
  }

  /**
   * 向玩家显示教程组内容
   * @param player 要显示内容的玩家
   * @param backTo 可选的返回对象，用于在玩家取消选择时返回上级界面
   */
  display(player: Player, backTo: FormLike[]): void {
    const screen = TutorialListScreen.create(this, player);
    screen.form
      .show(player)
      .then((response) => {
        if (!response.selection) return this.quit(player, backTo);
        const selected = screen.list[response.selection - 1];
        this.jumpTo(player, selected, backTo);
      })
      .catch((err) => {
        console.error(err);
        this.quit(player, backTo);
      });
  }
}
