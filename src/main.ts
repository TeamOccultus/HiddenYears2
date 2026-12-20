/**
 *《隐藏之年²：天边的迦万涅尔》脚本主入口点
 *
 * 这个模块没有任何类、函数或变量，它只是负责调用编写好的初始化函数
 *
 * > 在这一刻，我的心平静如水
 * >
 * > 没有谁能迫我退悔
 * >
 * > 四面楚歌，这颗心无惧无畏
 * >
 * > 铁花飞，飘逸不残灰
 * >
 * > 千年之后还剩下什么？
 * >
 * > 灵魂的重量又怎能取舍？
 * >
 * > 有共存才有未来可说
 * >
 * > 不一定牵着手
 * >
 * > 但一定永远向前走
 * >
 * > 正确了又能证明什么？
 * >
 * > 就算能从过去找出差错
 * >
 * > 身世境遇不由人选择
 * >
 * > 有理解，就足够
 * >
 * > 盼日夜，细水长流
 * >
 * > ——Mili《铁花飞》
 *
 * @module HiddenYears2
 * @category Core
 */
import { initialize } from "@initialize";
import { HandSlot, world } from "@minecraft/server";
import { isInHandSlot } from "./lib/toolkit";

initialize();
world.afterEvents.chatSend.subscribe((arg) => {
  console.warn(
    isInHandSlot(arg.sender, arg.sender.getItemInHandSlot(HandSlot.Mainhand))
  );
});
