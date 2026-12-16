import {
  CustomCommand,
  CustomCommandSource,
  CustomCommandStatus,
  ItemLockMode,
  ItemStack,
  Player,
  RawMessage,
  system
} from "@minecraft/server";
import { parseToRaw } from "../../text/index";
import { Job } from "../api/Job";
import { ModInitializer, RegistriesManager } from "@occultus/core";
import { getContainer, giveItem } from "../../toolkit/entity/entityUtils";
import { JobCenter } from "../api/JobCenter";
import { JobServer } from "../api/JobServer";
import { NumberRangeUtils } from "../../math/index";

export class JobInternalUtils {
  private constructor() {}
  static getFormTitle(player: Player, job: Job) {
    const rawtexts: RawMessage[] = [];
    // [职业]
    rawtexts.push({ translate: "ui.job.title" });
    rawtexts.push(parseToRaw(job.name, player));
  }
  /**
   * 获得玩家当前职业的 ID
   * @param player 要查询职业的玩家
   * @returns
   */
  static getJobId(player: Player) {
    const id = player.getDynamicProperty(
      JobInternalUtils.getDynamicPropertyName()
    );
    if (!id || typeof id !== "string")
      return player.setDynamicProperty(
        JobInternalUtils.getDynamicPropertyName()
      );
    return id;
  }
  static removeJobSkills(player: Player) {
    const contianer = getContainer(player);
    if (!contianer) throw new Error("Why the player doesn't have a container?");
    for (let i = 0; i < contianer.size; i++) {
      const item = contianer.getItem(i);
      if (!item) continue;
      if (item.hasTag("starock:job_skill")) contianer.setItem(i);
    }
  }
  static giveJobSkills(player: Player, job: Job) {
    if (!job.config.skills) return;
    const items: ItemStack[] = [];
    for (const skill of job.config.skills) {
      const item = new ItemStack(skill.typeId);
      item.keepOnDeath = true;
      item.lockMode = ItemLockMode.inventory;
      items.push(item);
    }
    giveItem(player, items);
  }
  static getDynamicPropertyName() {
    return `${ModInitializer.getInitializer().getModId()}:job`;
  }
  static registryComponent(
    componentName: string,
    center: JobCenter,
    server: JobServer
  ) {
    system.beforeEvents.startup.subscribe((arg) => {
      arg.itemComponentRegistry.registerCustomComponent(componentName, {
        onUse(arg0) {
          center.display(arg0.source, []);
        }
      });
    });
  }
  static getTransformName(job: Job, player: Player): RawMessage[] {
    const arr: RawMessage[] = [];
    job.config.transform?.forEach((item) => {
      arr.push(parseToRaw(item.job.name, player));
      arr.push({ text: " " });
    });
    if (arr.length === 0) return [{ translate: "ui.job.transform.none" }];
    return arr;
  }
  static getSkillName(job: Job, player: Player): RawMessage[] {
    const arr: RawMessage[] = [];
    job.config.skills?.forEach((item) => {
      arr.push(parseToRaw(item.name, player));
      arr.push({ text: " " });
    });
    if (arr.length === 0) return [{ translate: "ui.job.skill.none" }];
    return arr;
  }
  static getUpgradeCost(job: Job, player: Player): RawMessage[] {
    const arr: RawMessage[] = [];
    const level = job.getLevel(player);
    job.config.upgradeCondition.forEach((condition) => {
      if (!NumberRangeUtils.isInRange(level, condition.min, condition.max))
        return;
      condition.condition.forEach((item) => {
        arr.push(parseToRaw(item.getTextProvider(), player));
      });
    });
    if (arr.length === 0) return [{ translate: "ui.job.upgrade_cost.none" }];
    return arr;
  }
  static getUpgradeTooltip(job: Job, player: Player): RawMessage {
    if (job.getLevel(player) === job.config.maxLevel)
      return { translate: "ui.job.upgrade.max" };
    return {
      rawtext: [
        { translate: "ui.job.upgrade.tooltip" },
        ...JobInternalUtils.getUpgradeCost(job, player)
      ]
    };
  }
  static registryCommand(
    command: CustomCommand,
    center: JobCenter,
    server: JobServer
  ) {
    system.beforeEvents.startup.subscribe((arg) => {
      arg.customCommandRegistry.registerCommand(command, (origin) => {
        system.run(() => {
          if (origin.sourceType !== CustomCommandSource.Entity)
            return {
              status: CustomCommandStatus.Failure
            };
          if (!(origin.sourceEntity instanceof Player))
            return {
              status: CustomCommandStatus.Failure
            };
          center.display(origin.sourceEntity, []);
          return {
            status: CustomCommandStatus.Success
          };
        });
        return {
          status: CustomCommandStatus.Failure
        };
      });
    });
  }
}
