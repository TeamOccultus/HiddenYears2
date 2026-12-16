import { EntityDamageCause, Player, world } from "@minecraft/server";
import {
  KillEntityConditions,
  KillEntityFamilyConditions,
  Conditions,
  ItemConditions,
  ItemTagConditions
} from "../../conditions/index";

import { Task } from "./Task";
import { getFamilies } from "../../toolkit/entity/entityUtils";
import { TaskStatus } from "../enum/TaskStatus";

/**
 * 用于实现任务智能提交的类
 */
export class TaskServer {
  private startUp() {
    world.afterEvents.entityDie.subscribe((event) => {
      const { deadEntity, damageSource } = event;
      const task = this.entities.get(deadEntity.typeId);
      if (!task) return;
      if (damageSource.cause !== EntityDamageCause.entityAttack) return;
      if (!damageSource.damagingEntity) return;
      if (!(damageSource.damagingEntity instanceof Player)) return;
      if (task.getStatus(damageSource.damagingEntity) === TaskStatus.Done)
        return;
      task.complete(damageSource.damagingEntity);
    });
    world.afterEvents.entityDie.subscribe((event) => {
      const { deadEntity, damageSource } = event;
      const damagingEntity = damageSource.damagingEntity;
      if (damageSource.cause !== EntityDamageCause.entityAttack) return;
      if (!damagingEntity) return;
      if (!(damagingEntity instanceof Player)) return;
      getFamilies(deadEntity)?.forEach((family) => {
        const task = this.families.get(family);
        if (!task) return;
        if (task.getStatus(damagingEntity) === TaskStatus.Done) return;
        task.complete(damagingEntity);
      });
    });
    world.afterEvents.playerInventoryItemChange.subscribe((arg) => {
      const { player, itemStack } = arg;
      if (!itemStack) return;
      if (!this.items.has(itemStack.typeId)) return;
      const task = this.items.get(itemStack.typeId);
      if (task?.getStatus(player) === TaskStatus.Done) return;
      task?.complete(player);
    });
    world.afterEvents.playerInventoryItemChange.subscribe((arg) => {
      const { player, itemStack } = arg;
      if (!itemStack) return;
      const itemTags = itemStack.getTags();
      if (!itemTags || itemTags.length === 0) return;
      itemTags.forEach((tag) => {
        if (!this.itemTags.has(tag)) return;
        const tagTask = this.itemTags.get(tag);
        if (tagTask?.getStatus(player) === TaskStatus.Done) return;
        tagTask?.complete(player);
      });
    });
    console.log("[Occultus SDK] Task Server Started");
  }
  entities: Map<string, Task> = new Map();
  families: Map<string, Task> = new Map();
  items: Map<string, Task> = new Map();
  itemTags: Map<string, Task> = new Map();
  constructor() {
    this.startUp();
  }
  addCondition(condition: Conditions, bindTo: Task) {
    if (condition instanceof KillEntityConditions) {
      this.entities.set(condition.entityType, bindTo);
    }
    if (condition instanceof KillEntityFamilyConditions) {
      this.families.set(condition.family, bindTo);
    }
    if (condition instanceof ItemConditions) {
      this.items.set(condition.itemType, bindTo);
    }
    if (condition instanceof ItemTagConditions) {
      this.itemTags.set(condition.tag, bindTo);
    }
  }
  /**
   * 向任务服务器添加任务，以启用智能提交功能
   * 
   * **IMPORTANT: 倘若启用智能提交功能，则当玩家完成`conditons`数组中任意条件时，任务都会自动设置为已完成状态**
   * @param task
   */
  addTask(...task: Task[]) {
    if (Array.isArray(task)) {
      task.forEach((task) => {
        task.options.conditions.forEach((condition) =>
          this.addCondition(condition, task)
        );
      });
      return;
    }
  }
}
