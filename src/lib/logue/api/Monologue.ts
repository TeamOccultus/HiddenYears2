import { Player, system } from "@minecraft/server";
import { OccultusError } from "@occultus/core";
import { TextProvider } from "../../text/types/TextProvider";
import { parseText } from "../../text/lib/parser";

export class Monologue {
  /**
   * 该独白的所有数据（`delay`为当前段与上一段的间隔时间）
   */
  private monologueData: Array<{ text: TextProvider; delay: number }> = [];
  /**
   * @param id 该段独白的 ID
   * @param trackId 该段独白的背景音乐
   */
  constructor(
    readonly id: string,
    readonly trackId?: string
  ) {}
  /**
   * 向玩家播放独白
   * @param player 将要被播放独白的玩家
   */
  play(player: Player) {
    if (!player.isValid)
      throw new OccultusError("Invalid player object!", "Monologue");
    if (this.monologueData.length === 0) {
      console.warn("No monologue data detected!");
      return;
    }
    if (this.trackId) player.playMusic(this.trackId);
    let cumulativeDelay = 0;
    this.monologueData.forEach((config, index) => {
      if (index > 0) cumulativeDelay += config.delay;
      else cumulativeDelay = config.delay;
      const send = () => player.sendMessage(parseText(config.text, player));
      cumulativeDelay === 0 ? send() : system.runTimeout(send, cumulativeDelay);
    });
  }
  /**
   * 向独白中添加一句独白
   * @param text 独白的文本
   * @param delay 该独白与上一段独白的间隔，以游戏刻为单位
   * @return 当前独白对象
   */
  addMonologue(text: TextProvider, delay: number): Monologue {
    this.monologueData.push({ text, delay });
    return this;
  }
  /**
   * 设置当前所有独白配置
   * @param data 
   * @returns 
   */
  setMonologues(data: Array<{ text: TextProvider; delay: number }>): Monologue {
    this.monologueData = data;
    return this;
  }
  /**
   * 清空所有已添加的独白配置
   */
  clearMonologues(): void {
    this.monologueData = [];
  }
  /**
   * 获取当前独白数据
   */
  getMonologues(): Array<{ text: TextProvider; delay: number }> {
    return [...this.monologueData]; // 返回副本，避免外部修改内部数据
  }
}
