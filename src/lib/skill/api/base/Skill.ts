import { Entity } from "@minecraft/server";

/**
 * 技能抽象类，用于定义游戏中的技能行为和属性
 *
 * 该类提供了技能的基本框架，包括技能的执行条件、效果范围、权重等属性，其子类需要实现 getSkillType 方法来定义具体的技能类型
 */
export abstract class Skill {
  /**
   * @param id 技能的 ID
   * @param event 技能执行时的回调函数，接收执行者和目标实体数组
   * @param condition 技能执行的条件判断函数
   * @param range 技能作用范围，默认为 5
   * @param weight 技能被选中的权重，默认为 1
   */
  constructor(
    readonly id: string,
    public event: (executor: Entity, targets: Entity[]) => void,
    public condition: (executor: Entity, targets: Entity[]) => boolean,
    public range: number = 5,
    public weight: number = 1
  ) {}
  /**
   * 执行技能
   * @param executor - 技能的执行者实体
   */
  execute(executor: Entity) {
    const entities = executor.dimension.getEntities({
      location: executor.location,
      maxDistance: this.range
    });
    if (this.condition(executor, entities)) {
      this.event(executor, entities);
    }
  }
  /**
   * 获取技能的目标实体
   * @param executor - 技能的执行者实体
   * @returns 返回范围内的所有实体数组
   */
  getTargets(executor: Entity) {
    return executor.dimension.getEntities({
      location: executor.location,
      maxDistance: this.range
    });
  }
  /**
   * 获取技能类型
   * @returns 返回技能类型的字符串标识
   */
  abstract getSkillType(): string;
}
