import { Player, RawMessage, system, world } from "@minecraft/server";
import { VirtualEffect } from "./VirtualEffect";
import { parseToRaw, parseToRomanNumber } from "../../text/lib/parser";

function ticksToTime(ticks: number): string {
  if (ticks <= 0) return "00:00";

  const totalSeconds = Math.floor(ticks / 20);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  const minutesStr = String(minutes).padStart(2, "0");
  const secondsStr = String(seconds).padStart(2, "0");

  return `${minutesStr}:${secondsStr}`;
}

function prepareText(
  data: { name: RawMessage; amplifier: number; time: string }[]
): RawMessage | undefined {
  let message: RawMessage = { rawtext: [] };
  data.forEach((d, index) => {
    message.rawtext?.push(
      d.name,
      { text: parseToRomanNumber(d.amplifier + 1) },
      { text: " " },
      { text: d.time }
    );
    if (index < data.length - 1) {
      message.rawtext?.push({ text: "\n" });
    }
  });
  if (message.rawtext?.length === 0) return;
  return message;
}

/**
 * 一个用于提示玩家自身所获得的模拟效果的类
 * 
 * 你无需理会这个类，因为相关连接、配置已经由我们配置好
 */
export class ActionBarNoticer {
  private static instance: ActionBarNoticer;
  private playerEffectData: Map<
    string,
    Set<{
      effect: VirtualEffect;
      amplifier: number;
    }>
  > = new Map();
  static readonly UPDATE_DELAY = 10;
  private constructor() {
    world.afterEvents.playerSpawn.subscribe((event) => {
      if (!event.initialSpawn) return;
      const player = event.player;
      player.setDynamicProperty("starock:noticer_runner_id");
      player.setDynamicProperty("starock:noticer_start");
    });
  }
  /**
   * 获取提示器实例
   * @returns 
   */
  static getInstance(): ActionBarNoticer {
    if (!this.instance) {
      this.instance = new ActionBarNoticer();
    }
    return this.instance;
  }
  /**
   * 向提示器数据中添加状态效果数据
   * @param player 获得状态效果的玩家
   * @param effect 被添加的状态效果
   * @param amplifier 被添加的状态效果的等级
   * @return void
   */
  addEffectData(
    player: Player,
    effect: VirtualEffect,
    amplifier: number
  ): void {
    const data = {
      effect: effect,
      amplifier: amplifier
    };
    if (!this.playerEffectData.has(player.id)) {
      this.playerEffectData.set(player.id, new Set([data]));
      this.tryStartRunner(player);
      return;
    }
    const oldSet = this.playerEffectData.get(player.id);
    for (const item of oldSet!) {
      if (item.effect.id === effect.id) {
        oldSet!.delete(item);
        break;
      }
    }
    oldSet!.add({
      effect: effect,
      amplifier: amplifier
    });
    this.tryStartRunner(player);
  }

  getRemainEffect(player: Player) {
    return this.playerEffectData.get(player.id);
  }
  /**
   * 向玩家更新行动栏指示器
   * @param player 
   * @returns 
   */
  updateActionBar(player: Player) {
    if (
      !this.getRemainEffect(player) ||
      this.getRemainEffect(player)!.size === 0
    ) {
      player.setDynamicProperty("starock:noticer_start", false);
      system.clearRun(
        player.getDynamicProperty("starock:noticer_runner_id") as number
      );
      player.setDynamicProperty("starock:noticer_runner_id");
      return;
    }
    const data: {
      name: RawMessage;
      amplifier: number;
      time: string;
    }[] = [];
    this.getRemainEffect(player)?.forEach((element) => {
      const remainTime = element.effect.getRemainTicks(player);
      if (remainTime <= 0) {
        this.getRemainEffect(player)?.delete(element);
        return;
      }
      data.push({
        name: parseToRaw(element.effect.name, player),
        time: ticksToTime(remainTime),
        amplifier: element.amplifier
      });
    });
    const text = prepareText(data);
    if (!text) return;
    player.onScreenDisplay.setActionBar(text);
  }
  /**
   * 尝试在玩家身上开始运行行动栏指示器
   * @param player
   * @returns
   */
  tryStartRunner(player: Player) {
    if(world.gameRules.doDayLightCycle === false) return;
    if (player.getDynamicProperty("starock:noticer_start")) return;
    const handle = system.runInterval(() => {
      this.updateActionBar(player);
    }, ActionBarNoticer.UPDATE_DELAY);
    player.setDynamicProperty("starock:noticer_start", true);
    player.setDynamicProperty("starock:noticer_runner_id", handle);
  }
}

/**
 * 导出好的模拟效果行动栏指示器
 */
export const effectNoticer = ActionBarNoticer.getInstance();
