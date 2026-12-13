
import { installBossSpawnerComponent } from "./utils";
import { OccultusError } from "@occultus/core";

/**
 * 允许玩家与方块交互的组件
 */
export class BossSpawnerBlockComponents {
  private static instance: BossSpawnerBlockComponents | undefined;
  /**
   * @param name 组件名称，这个名称将会被注册为自定义组件
   */
  private constructor(readonly name: string) {
    installBossSpawnerComponent(name);
  }
  /**
   * 创建绑定
   * @param config
   * @throws OccultusError 如果已经创建过绑定
   */
  static create(name: string): void {
    if (this.instance) {
      throw new OccultusError("Boss Spawner Block Components already created!");
    }
    this.instance = new this(name);
  }
  static getInstance(): BossSpawnerBlockComponents {
    if (!this.instance) {
      throw new OccultusError("Boss Spawner Block Components not created!");
    }
    return this.instance;
  }
}
