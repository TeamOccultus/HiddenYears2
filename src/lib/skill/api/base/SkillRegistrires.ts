import { Registries } from "@occultus/core";
import { Skill } from "./Skill";
import { system } from "@minecraft/server";

export class SkillRegistrires extends Registries {
  static prefix: string = "starock.skill:";
  constructor() {
    super();
  }
  private registry: Map<string, Skill> = new Map();
  id = "skill";
  delete(id: string) {
    return this.registry.delete(id);
  }
  get(id: string) {
    return this.registry.get(id);
  }
  has(id: string) {
    return this.registry.has(id);
  }
  getAll() {
    return Array.from(this.registry.values());
  }
  /**
   * 根据技能类型获取注册表中的技能
   * @param type 技能类型
   * @return 包含对应类型技能的数组
   */
  getBySkillType(type: string): Skill[] {
    return this.getAll().filter((x) => x.getSkillType() === type);
  }
  /**
   * 向注册表中添加技能
   * @param value
   */
  add(value: Skill | Skill[]) {
    if (Array.isArray(value)) {
      value.forEach((x) => this.registry.set(x.id, x));
    } else {
      this.registry.set(value.id, value);
    }
  }
  /**
   * 对当前注册表内所有技能进行注册
   */
  register(): void {
    system.beforeEvents.startup.subscribe((arg) => {
      this.registry.forEach((skill) => {
        arg.itemComponentRegistry.registerCustomComponent(skill.id, {
          onUse(arg) {
            skill.execute(arg.source);
          }
        });
      });
    });
  }
}
