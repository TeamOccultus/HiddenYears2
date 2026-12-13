import { Conditions } from "@occultus/condition-api";

/**
 * 职业的升级条件
 */
export interface UpgradeCondition {
  /**
   * 该条件适用的最低等级
   */
  min: number;
  /**
   * 该条件适用的最高等级
   */
  max: number;
  /**
   * 该条件对应的条件列表
   */
  condition: Conditions[];
  /**
   * 升级时是否消耗条件所需的物品、经验，默认为`true`
   */
  consume?: boolean;
}
