/**
 * 描述自定义矿石方块组件参数的类型
 */
export type OreBlockComponentParams = {
  /**
   * 方块被挖掘后掉落的战利品
   * @example "block/ore/ruby_ore"
   * @deprecated
   */
  loot_table: string;
  /**
   * 挖掘矿石所需最低工具等级
   * @deprecated
   */
  item_tier?: string;
  /**
   * 挖掘矿石所需的物品标签
   * @deprecated
   */
  tag?: string;
  /**
   * 挖掘矿石所需的特定物品
   * @deprecated
   */
  item?: string;
  /**
   * 破坏矿石时给予玩家的经验值
   */
  exp?: number;
  /**
   * 破坏矿石时给予玩家的经验值的概率，默认为 1(100%)
   */
  exp_chance?: number;
};
