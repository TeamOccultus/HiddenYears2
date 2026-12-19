import { OccultusError } from "@occultus/core";
import { MusicDiscComponentConfig } from "./BindingConfig";
import {
  ItemStack,
  system,
  Vector3,
  world,
  PlayerBreakBlockBeforeEvent,
  PlayerInteractWithBlockBeforeEvent
} from "@minecraft/server";

import { MusicDiscComponentParams } from "./ComponentParams";
import { Color } from "@/lib/text";

/**
 * 实现数据驱动组件绑定到服务端音乐唱片系统的类
 */
export class MusicDiscComponents {
  private static instance: MusicDiscComponents;
  /**
   * 获取音乐唱片组件的音轨名称
   * @param itemStack 
   * @returns 
   */
  static getTrackName(itemStack: ItemStack) {
    const config = MusicDiscComponents.getInstance().config;
    const params = itemStack.getComponent(config.componentName)
      ?.customComponentParameters.params as MusicDiscComponentParams;
    return params.track_name;
  }
  private registryComponent(config: MusicDiscComponentConfig) {
    system.beforeEvents.startup.subscribe((arg) => {
      arg.itemComponentRegistry.registerCustomComponent(
        config.componentName,
        {}
      );
    });
  }
  private subscribeEvents(config: MusicDiscComponentConfig) {
    world.beforeEvents.playerInteractWithBlock.subscribe((arg) => {
      inputListener(arg, config);
    });
    world.beforeEvents.playerInteractWithBlock.subscribe((arg) => {
      removeListener(arg);
    });
    world.beforeEvents.playerBreakBlock.subscribe((arg) => {
      breakListener(arg);
    });
  }
  private constructor(public config: MusicDiscComponentConfig) {
    this.registryComponent(config);
    this.subscribeEvents(config);
  }
  /**
   * 创建绑定实例
   * @param config
   * @throws OccultusError 倘若已创建绑定实例
   */
  static create(config: MusicDiscComponentConfig) {
    if (MusicDiscComponents.instance) {
      throw new OccultusError("MusicDiscServerBindings already created!");
    }
    MusicDiscComponents.instance = new MusicDiscComponents(config);
  }
  /**
   * 获取绑定实例
   * @returns
   * @throws OccultusError 倘若未创建绑定实例
   */
  static getInstance(): MusicDiscComponents {
    if (!MusicDiscComponents.instance) {
      throw new OccultusError("MusicDiscServerBindings not created!");
    }
    return MusicDiscComponents.instance;
  }
}

export function breakListener(event: PlayerBreakBlockBeforeEvent) {
  const block = event.block;
  const player = event.player;
  if (block?.typeId !== "minecraft:jukebox") return;
  if (player?.isSneaking) return;
  const recordComponent = block.getComponent("record_player");
  if (!recordComponent) return;
  const record = recordComponent.getRecord();
  if (!record) return;
  const sound = MusicDiscComponents.getTrackName(record);
  if (sound) {
    system.run(() => {
      player.runCommand(`stopsound @a ${sound}`);
    });
  }
}

export function removeListener(event: PlayerInteractWithBlockBeforeEvent) {
  const block = event.block;
  const player = event.player;
  if (block?.typeId !== "minecraft:jukebox") return;
  if (player?.isSneaking) return;
  const record = block?.getComponent("record_player")?.getRecord();
  if (!record) return;
  const sound = MusicDiscComponents.getTrackName(record);
  if (sound) {
    system.run(() => {
      player.runCommand(`stopsound @a ${sound}`);
    });
  }
}

export function inputListener(
  event: PlayerInteractWithBlockBeforeEvent,
  config: MusicDiscComponentConfig
) {
  const { player, itemStack, block } = event;
  if (!itemStack) return;
  if (block?.typeId !== "minecraft:jukebox") return;
  if (player?.isSneaking) return;
  const component = itemStack.getComponent(config.componentName);
  if (!component) return;
  const { track_name, artist, name } = component.customComponentParameters
    .params as MusicDiscComponentParams;
  if (itemStack) {
    if (track_name && !block?.getComponent("record_player")?.isPlaying()) {
      system.run(() => {
        block.dimension.playSound(track_name, block.location);
        block.dimension
          .getPlayers({
            location: block.location,
            minDistance: 0,
            maxDistance: 10
          })
          .forEach((player) => {
            player.onScreenDisplay.setActionBar([
              Color.lightPurple,
              {
                translate: "record.nowPlaying",
                with: [`${artist} - ${name}`]
              }
            ]);
          });
      });
    } else if (
      track_name &&
      block?.getComponent("record_player")?.isPlaying()
    ) {
      system.run(() => {
        player.runCommand(`stopsound @a ${track_name}`);
      });
    }
  }
}
