import {
  Player,
  system,
} from "@minecraft/server";
import { TextProvider, parseToRaw } from "../../text/index";
import { JobUpgradeEvent } from "../interface/JobUpgradeEvent";
import { JobConfig } from "../interface/JobConfig";
import { JobInternalUtils } from "../utils/JobUtils";
import { JobTransformEvent } from "../interface/JobTransformEvent";
import { NumberRangeUtils } from "../../math/index";
import { Conditions } from "../../conditions/index";
import { EventBus } from "@occultus/core";
import { JobOwnEvent } from "../interface/JobOwnEvent";
import { JobHitEntityEvent } from "../interface/JobHitEntityEvent"

/**
 * 表示游戏中职业的类
 * 
 * 可用事件回调：
 * - `job:own`，在职业被添加到玩家后被发送，事件数据：{@link JobOwnEvent}
 * - `job:upgrade`，在玩家尝试升级后（无论是否实际升级成功）被发送，事件数据：{@link JobUpgradeEvent}
 * - `job:transform`，在玩家成功转职后被发送，事件数据：{@link JobTransformEvent}
 * - `job:hit_entity`，在拥有职业的玩家击中实体后被发送，事件数据：{@link JobHitEntityEvent}
 * - `job:mine_block`，在拥有职业的玩家破坏方块后被发送，事件数据：{@link JobMineBlockEvent}
 * - `job:hurt`，在拥有职业的玩家受到伤害后被发送，事件数据：{@link JobHurtEvent}
 * - `job:cause_damage`，在拥有职业的玩家作为伤害来源、对非玩家实体造成伤害后被发送（与 `job:hurt` 互斥），事件数据：{@link JobCauseDamageEvent}
 * - `job:projectile_hit`，在拥有职业的玩家发射的投射物命中实体后被发送，事件数据：{@link JobProjectileHitEvent}
 */
export class Job {
  /**
   * @param id 职业的 ID
   * @param name 职业的显示名称
   * @param body 职业的描述
   * @param config 职业的相关配置
   */
  constructor(
    readonly id: string,
    public name: TextProvider,
    public body: TextProvider,
    public config: JobConfig
  ) {}
  /**
   * 忽略原有职业，强制向玩家添加该职业
   * @param player
   */
  forceAdd(player: Player) {
    player.setDynamicProperty(
      JobInternalUtils.getDynamicPropertyName(),
      this.id
    );
    system.waitTicks(10).then(() => {
      player.onScreenDisplay.setActionBar({
        rawtext: [{ translate: "ui.job.get" }, parseToRaw(this.name, player)]
      });
      EventBus.getInstance().emit<JobOwnEvent>("job:own", {
        job: this,
        player: player
      });
    });
    system.waitTicks(30).then(() => {
      JobInternalUtils.removeJobSkills(player);
      JobInternalUtils.giveJobSkills(player, this);
    });
  }
  /**
   * 尝试向玩家添加该职业
   * @param player
   * @return 是否添加成功
   */
  add(player: Player) {
    if (!this.canBeAdded(player)) {
      player.onScreenDisplay.setActionBar({
        rawtext: [{ translate: "ui.job.get.fail" }]
      });
      return false;
    }
    this.forceAdd(player);
    return true;
  }
  /**
   * 返回玩家是否拥有该职业
   * @param player
   * @return 玩家是否拥有该职业
   */
  isOwned(player: Player): boolean {
    return JobInternalUtils.getJobId(player) === this.id;
  }
  /**
   * 返回该职业能否被某一玩家获取
   * @param player 要检查的玩家
   * @return 该职业能否被其获取
   */
  canBeAdded(player: Player) {
    if (JobInternalUtils.getJobId(player)) {
      console.log(JobInternalUtils.getJobId(player));
      return false;
    }
    return true;
  }
  /**
   * 返回玩家可以转职的列表
   * @param player
   * @returns
   */
  getTransformList(player: Player): Job[] {
    if (!this.config.transform) return [];
    const jobs: Job[] = [];
    this.config.transform.forEach((tranform) => {
      if (tranform.condition.check(player, true)) jobs.push(tranform.job);
    });
    return jobs;
  }
  getTransformConditionList(player: Player): Conditions[] {
    if (!this.config.transform) return [];
    const conditions: Conditions[] = [];
    this.config.transform.forEach((tranform) => {
      if (tranform.condition.check(player, true)) {
        conditions.push(tranform.condition);
      }
    });
    return conditions;
  }
  /**
   * 获取玩家的职业等级
   * @param player
   * @return 玩家的职业等级，默认为 0
   */
  getLevel(player: Player) {
    const level = player.getDynamicProperty(`${this.id}:level`);
    if (!level || typeof level !== "number") return 0;
    return level;
  }
  /**
   * 重置玩家的职业等级
   * @param player
   */
  resetLevel(player: Player) {
    return player.setDynamicProperty(`${this.id}:level`, 0);
  }
  /**
   * 设置玩家的职业等级
   * @param player 要设置等级的玩家
   * @param level 设置的等级
   * @return 玩家新的职业等级
   */
  setLevel(player: Player, level: number) {
    if (level > this.config.maxLevel)
      throw new RangeError(
        `Invalid level! The maximum level is ${this.config.maxLevel}`
      );
    return player.setDynamicProperty(`${this.id}:level`, level);
  }
  /**
   * 向玩家添加等级
   * @param player 要添加等级的玩家
   * @param level 要添加的等级，默认为 1
   */
  addLevel(player: Player, level: number = 1) {
    const [lev, max] = [this.getLevel(player), this.config.maxLevel];
    if (lev + level >= max) this.setLevel(player, max);
    this.setLevel(player, lev + level);
  }
  /**
   * 尝试让玩家升级
   * @param player
   */
  private tryUpgradeOnce(player: Player) {
    const level = this.getLevel(player);
    if (level >= this.config.maxLevel) return false;
    for (const condition of this.config.upgradeCondition) {
      if (!NumberRangeUtils.isInRange(level, condition.min, condition.max)) {
        continue;
      }
      if (!condition.condition.every((condition) => condition.check(player))) {
        continue;
      }
      this.addLevel(player);
      return true;
    }
    return false;
  }
  /**
   * 尝试让玩家升级，其功能对应职业中的「升级」按钮
   * @param player
   * @param count 尝试的升级次数，默认为 1
   */
  upgrade(player: Player, count: number = 1) {
    const before = this.getLevel(player);
    let addedLevel = 0;
    for (let i = 0; i < count; i++) {
      const result = this.tryUpgradeOnce(player);
      if (result) addedLevel++;
    }
    player.sendMessage({
      translate: "ui.job.upgrade.result",
      with: [count.toString(), addedLevel.toString()]
    });
    EventBus.getInstance().emit<JobUpgradeEvent>("job:upgrade", {
      recentLevel: this.getLevel(player),
      levelBeforeUpgrade: before,
      player: player,
      job: this
    });
  }
  /**
   * 对玩家进行转职操作
   * @param player
   * @param job
   * @returns
   */
  transfer(player: Player, job: Job): boolean {
    if (!this.getTransformList(player)) return false;
    job.forceAdd(player);
    EventBus.getInstance().emit<JobTransformEvent>("job:transform", {
      player: player,
      newJob: job,
      oldJob: this
    });
    return true;
  }
  isReleasingSkills(player: Player): boolean {
    this.config.skills?.forEach((skill) => {
      if (skill.isReleasing(player)) return true;
    });
    return false;
  }
}
