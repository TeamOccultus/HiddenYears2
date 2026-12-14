import { Entity, ItemStack } from "@minecraft/server";
import { Skill } from "./base/Skill";
import { SkillRegistrires } from "./base/SkillRegistrires";

/**
 * 用于定义物品可以触发的技能行为、条件和范围
 */
export class ItemSkill extends Skill {
  /**
   * @param id 技能的唯一标识符
   * @param event 技能执行时的回调函数，定义技能的具体行为
   * @param condition 技能执行前的条件判断函数，返回布尔值决定是否可以执行
   * @param range 技能的有效范围，默认为 5
   */
  constructor(
    readonly id: string,
    public event: (executor: Entity, targets: Entity[]) => void,
    public condition: (executor: Entity, targets: Entity[]) => boolean,
    public range: number = 5
  ) {
    super(id, event, condition, range);
    if (!this.condition) this.condition = () => true;
  }
  /**
   * 获取技能类型
   */
  getSkillType(): string {
    return "Item";
  }
  /**
   * 将技能添加到指定物品上
   * @param item 要添加技能的物品实例
   */
  addToItem(item: ItemStack) {
    item.setDynamicProperty(`${SkillRegistrires.prefix}:${this.id}`, true);
  }
  /**
   * 从物品上移除技能
   * @param item 要移除技能的物品实例
   */
  removeFromItem(item: ItemStack) {
    item.setDynamicProperty(`${SkillRegistrires.prefix}:${this.id}`, false);
  }
  /**
   * 检查物品是否拥有该技能
   * @param item 要检查的物品实例
   * @returns 返回布尔值，表示物品是否拥有该技能
   */
  owned(item: ItemStack) {
    return item.getDynamicProperty(
      `${SkillRegistrires.prefix}:${this.id}`
    ) as boolean;
  }
}

/**
 * 表示一个物品使用技能的类
 */
export class ItemUseSkill extends ItemSkill {
  /**
   * @param id 技能的 ID
   * @param event 技能执行时的回调函数，接收执行者和目标作为参数
   * @param condition 判断技能是否可以执行的条件函数，接收执行者和目标作为参数
   * @param range 技能的作用范围，默认值为5
   */
  constructor(
    readonly id: string,
    public event: (executor: Entity, targets: Entity[]) => void,
    public condition: (executor: Entity, targets: Entity[]) => boolean,
    public range: number = 5
  ) {
    super(id, event, condition, range);
    if (!this.condition) this.condition = () => true;
  }
  /**
   * 获取技能类型
   */
  getSkillType(): string {
    return "ItemUse";
  }
}

/**
 * 表示一个攻击类型的物品技能类
 */
export class ItemAtkSkill extends ItemSkill {
  /**
   * @param id 技能的唯一标识符
   * @param event 技能执行时的回调函数，接收执行者和目标实体作为参数
   * @param condition 技能执行的条件判断函数，返回布尔值表示是否满足条件
   * @param range 技能的有效作用范围，默认值为 5
   */
  constructor(
    readonly id: string,
    public event: (executor: Entity, targets: Entity[]) => void,
    public condition: (executor: Entity, targets: Entity[]) => boolean,
    public range: number = 5
  ) {
    super(id, event, condition, range);
    if (!this.condition) this.condition = () => true;
  }

  /**
   * 获取技能的类型标识
   */
  getSkillType(): string {
    return "ItemAtk";
  }
}
