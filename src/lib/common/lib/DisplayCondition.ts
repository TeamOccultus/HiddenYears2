import { ItemStack } from "@minecraft/server";

/**
 * 控制何时展示界面的条件
 */
export interface DisplayCondition {
  /**
   * 默认情况
   */
  default?: boolean;
  /**
   * 当玩家使用物品时显示界面
   */
  itemStack?: ItemStack;
  /**
   * 当世界加载后显示界面
   */
  firstLoad?: boolean;
}
