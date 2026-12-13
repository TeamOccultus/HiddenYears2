import { OccultusError } from "@occultus/core";
import { installOreBlockComponent } from "./utils";

/**
 * 允许玩家与方块交互的组件
 */
export class OreBlockComponents {
  private static instance: OreBlockComponents | undefined;
  /**
   * @param name 可交互方块的名称，这个名称将会被注册为自定义组件
   */
  private constructor(readonly name: string) {
    installOreBlockComponent(name);
  }
  /**
   * 创建绑定
   * @param config
   * @throws OccultusError 如果已经创建过绑定
   */
  static create(name: string): void {
    if (this.instance) {
      throw new OccultusError("Ore Block Components already created!");
    }
    this.instance = new this(name);
  }
  static getInstance(): OreBlockComponents {
    if (!this.instance) {
      throw new OccultusError("Ore Block Components not created!");
    }
    return this.instance;
  }
}
