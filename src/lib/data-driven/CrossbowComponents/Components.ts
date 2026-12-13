import { OccultusError } from "@occultus/core";
import { installCrossbowComponents } from "./utils";

export class CrossbowComponents {
  private static instance: CrossbowComponents | undefined;
  /**
   * @param name 组件名称，这个名称将会被注册为自定义组件
   */
  private constructor(readonly name: string) {
    installCrossbowComponents(name)
  }
  /**
   * 创建绑定
   * @param config
   * @throws OccultusError 如果已经创建过绑定
   */
  static create(name: string): void {
    if (this.instance) {
      throw new OccultusError("Crossbow Components already created!");
    }
    this.instance = new this(name);
  }
  static getInstance(): CrossbowComponents {
    if (!this.instance) {
      throw new OccultusError("Crossbow Components not created!");
    }
    return this.instance;
  }
}
