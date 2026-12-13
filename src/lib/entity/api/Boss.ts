import { Entity, EntityDieAfterEvent, Player } from "@minecraft/server";
import { BossSkill } from "./BossSkill";

/**
 * 表示一个 Boss 的类
 *
 * 可用事件：
 * - `boss:die`<{@link EntityDieAfterEvent}>：BOSS 死亡后触发的事件
 * - `boss:skill_unleash`<{@link BossSkillUnleashEvent}>：BOSS 技能触发后触发的事件
 */
export class Boss {
  /**
   * @param typeId Boss 的类型 ID
   * @param skills Boss 拥有的技能
   * @param music Boss 战斗音乐相关配置
   */
  constructor(
    public typeId: string,
    public skills: BossSkill[],
    public client?: BossClientOptions
  ) {}
  /**
   * 向玩家播放 Boss 音乐
   * @param player
   */
  playMusic(player: Player | Player[]): void {
    if (Array.isArray(player)) {
      for (const pl of player) {
        if (this.client?.music) {
          pl.playMusic(this.client?.music.trackId, { loop: true });
        }
      }
    } else if (this.client?.music) {
      player.playMusic(this.client?.music.trackId, { loop: true });
    }
  }
  /**
   * 执行 Boss 所有技能
   * @param boss
   */
  unleashSkill(boss: Entity): void {
    for (const skill of this.skills) {
      skill.execute(boss);
    }
  }
}

export interface BossClientOptions {
  music?: BossMusicOptions;
  locatorBar?: BossLocatorBarOptions;
}

/**
 * Boss 战斗音乐相关配置
 */
export interface BossMusicOptions {
  /**
   * 要播放的音轨的 ID
   */
  trackId: string;
  /**
   * 玩家可以听到音乐的半径范围
   */
  radius: number;
}

/**
 * Boss 定位栏配置
 *
 * 描述一个 Boss 实体在玩家定位栏中显示图标的相关配置。
 *
 * @example
 * const bossData: BossLocatorBarOptions[] = [
 *   {
 *     identifier: "mypack:ancient_dragon",
 *     max_distance: 30,
 *     path: "textures/ui/boss_icons/ancient_dragon"
 *   }
 * ];
 */
export interface BossLocatorBarOptions {
  /**
   * 玩家搜索范围（单位：方块）
   *
   * @default 10
   */
  max_distance?: number;

  /**
   * 定位图标的纹理路径
   *
   * 用于在玩家定位栏中显示 Boss 图标的纹理路径。
   *
   * @example "textures/ui/boss_icons/ancient_dragon"
   */
  path: string;
}

export interface BossSkillUnleashEvent {
  boss: Boss;
  bossEntity: Entity;
  skill: BossSkill;
}
