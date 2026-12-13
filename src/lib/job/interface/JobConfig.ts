import { Conditions } from "@occultus/condition-api";
import { Job } from "../api/Job";
import { UpgradeCondition } from "./UpgradeCondition";
import { JobSkill } from "../api/JobSkill";

/**
 * 职业的相关配置
 */
export interface JobConfig {
  /**
   * 职业的最大等级
   */
  maxLevel: number;
  /**
   * 职业的升级条件
   */
  upgradeCondition: UpgradeCondition[];
  /**
   * 职业的转职配置
   */
  transform?: JobTransformConfig[];
  /**
   * 职业对应的物品技能
   */
  skills?: JobSkill[];
}

export interface JobTransformConfig {
  /**
   * 转职条件
   */
  condition: Conditions;
  /**
   * 转职时是否消耗条件所需的物品、经验，默认为`true`
   */
  consume?: boolean;
  /**
   * 职业可以转职到的职业
   */
  job: Job;
}
