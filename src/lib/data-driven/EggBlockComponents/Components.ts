import { OccultusError } from "@occultus/core";
import { installEggBlockComponents } from "./utils";


/**
 * 此组件需要与`minecraft:tick`组件搭配工作
 */
export class EggBlockComponents {
  private static instance: EggBlockComponents | undefined;
  /**
   * @param name 组件名称，这个名称将会被注册为自定义组件
   */
  private constructor(readonly name: string) {
    installEggBlockComponents(name)
  }
  /**
   * 创建绑定
   * @param config
   * @throws OccultusError 如果已经创建过绑定
   */
  static create(name: string): void {
    if (this.instance) {
      throw new OccultusError("Egg Block Components already created!");
    }
    this.instance = new this(name);
  }
  static getInstance(): EggBlockComponents {
    if (!this.instance) {
      throw new OccultusError("Egg Block Components Components not created!");
    }
    return this.instance;
  }
}
