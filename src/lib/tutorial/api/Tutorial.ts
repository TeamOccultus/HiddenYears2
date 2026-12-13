import { parseToRaw, TextProvider } from "@occultus/text-api";
import { TutorialConfig } from "../interface/TutorialConfig";
import { Player } from "@minecraft/server";
import { TutorialScreen } from "../ui/TutorialScreen";
import { TutorialSet } from "../types";
import { FormLike, OccultusError } from "@occultus/core";
import { RawTutorialData } from "../types/RawTutorialData";
import { TutorialGroup } from "./TutorialGroup";

/**
 * 表示教程的类，管理这个教程的解锁状态、显示逻辑和回调事件
 */
export class Tutorial extends FormLike {
  /**
   * 从原始数据解析教程对象
   * @param raw
   * @return
   */
  static parse(raw: RawTutorialData): Tutorial | TutorialGroup {
    if (raw.config.tutorials) {
      const tutorials: Tutorial[] = []
      raw.config.tutorials.forEach(element => {
        const tutorial = Tutorial.parse(element);
        if (tutorial instanceof Tutorial) tutorials.push(tutorial);
      });
      return new TutorialGroup(raw.id, raw.name, raw.body, {
        iconPath: raw.config.iconPath,
        tutorials: tutorials
      });
    }
    try {
      return new Tutorial(raw.id, raw.name, raw.body, raw.config);
    } catch (err) {
      throw new OccultusError("Failed to parse tutorial:" + raw);
    }
  }
  /** 教程解锁时的回调事件 */
  private unlockEvent: (player: Player) => void = () => {};

  /**
   * @param id 教程的唯一标识符
   * @param name 教程的名称
   * @param body 教程的内容
   * @param config 教程的配置对象
   */
  constructor(
    readonly id: string,
    public name: TextProvider,
    public body: TextProvider | TutorialSet[],
    public config: TutorialConfig
  ) {
    super();
  }

  /**
   * 检查教程对指定玩家是否可用
   * @param player 要检查可用性的玩家对象
   * @return 教程是否可用
   */
  isAvailable(player: Player): boolean {
    if (this.config.type === "alwaysAvailable") return true;
    if (player.getDynamicProperty(`${this.id}.tutorial`) === true) return true;
    return false;
  }

  /**
   * 解锁教程
   * @param player 要为其解锁教程的玩家
   */
  unlock(player: Player): void {
    if (this.isAvailable(player)) return;
    player.setDynamicProperty(`${this.id}.tutorial`, true);
    player.playSound(this.config.unlockSound ?? "random.levelup");
    player.onScreenDisplay.setActionBar({
      rawtext: [
        // 已解锁教程：
        { translate: "ui.tutorial.unlock" },
        parseToRaw(this.name, player)
      ]
    });
    this.unlockEvent(player);
  }

  /**
   * 向玩家显示教程内容
   * @param player 要显示教程的玩家
   * @param backTo 可选的返回对象，用于在教程结束后返回上级界面
   */
  display(player: Player, backTo: FormLike[]): void {
    TutorialScreen.create(this, player)
      .show(player)
      .then((_response) => {
        this.quit(player, backTo);
      })
      .catch((err) => {
        console.error(err);
        this.quit(player, backTo);
      });
  }

  /**
   * 设置教程解锁时的回调函数
   * @param callback 解锁时执行的回调函数，接收玩家对象作为参数
   */
  onUnlock(callback: (player: Player) => void): void {
    this.unlockEvent = callback;
  }
}
