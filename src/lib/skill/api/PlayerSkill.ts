import { Entity } from "@minecraft/server";
import { Skill } from "./base/Skill";

/**
 * 表示玩家技能的类
 */
export class PlayerSkill extends Skill {
  /**
   * @param id 技能的 ID
   * @param event 技能执行时的回调函数，接收执行者和目标实体作为参数
   * @param condition 技能执行条件的判断函数，接收执行者和目标实体作为参数，返回是否满足条件
   * @param range 技能的有效范围，默认值为 5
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
    return "Player";
  }
}
