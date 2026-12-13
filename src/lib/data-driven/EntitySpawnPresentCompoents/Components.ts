import { OccultusError } from "@occultus/core";
import { installSpawnPresentComponent } from "./utils";
import { Block, Dimension, ItemStack, Vector3 } from "@minecraft/server";
import { EntitySpawnPresentComponentParams } from "./ComponentParams";
import { toVec3, Vector3Utils } from "@occultus/math-api";

/**
 * 允许玩家与方块交互的组件
 */
export class EntitySpawnPresentComponents {
  private static instance: EntitySpawnPresentComponents | undefined;
  /**
   * @param name 可交互方块的名称，这个名称将会被注册为自定义组件
   */
  private constructor(readonly name: string) {
    installSpawnPresentComponent(name);
  }
  static spawn(
    source: ItemStack | Block,
    origin: Vector3,
    dimension: Dimension
  ) {
    const name = this.getInstance().name;
    const component = source.getComponent(name);
    if (!component) return false;
    const params = component.customComponentParameters
      .params as EntitySpawnPresentComponentParams;
    if (params.length === 0) return false;
    params.forEach((present) => {
      dimension.spawnEntity(
        present.entity_type,
        Vector3Utils.add(
          origin,
          toVec3(present.offset[0], present.offset[1], present.offset[2])
        ),
        {
          initialPersistence: present.initial_persistence,
          initialRotation: present.initial_rotation,
          spawnEvent: present.spawn_event
        }
      );
    });
    return true;
  }
  /**
   * 创建绑定
   * @param config
   * @throws OccultusError 如果已经创建过绑定
   */
  static create(name: string): void {
    if (this.instance) {
      throw new OccultusError(
        "Entity Spawn Present Components Components already created!"
      );
    }
    this.instance = new this(name);
  }
  static getInstance(): EntitySpawnPresentComponents {
    if (!this.instance) {
      throw new OccultusError("Entity Spawn Present Components not created!");
    }
    return this.instance;
  }
}
