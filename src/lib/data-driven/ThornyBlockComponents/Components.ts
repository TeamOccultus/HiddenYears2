import { OccultusError } from "@occultus/core";
import { installThornyBlockComponents } from "./utils";

export class ThornyBlockComponents {
  private static instance: ThornyBlockComponents | undefined;
  /**
   * @param name 组件名称，这个名称将会被注册为自定义组件
   */
  private constructor(readonly name: string) {
    installThornyBlockComponents(name)
  }
  /**
   * 创建绑定
   * @param config
   * @throws OccultusError 如果已经创建过绑定
   */
  static create(name: string): void {
    if (this.instance) {
      throw new OccultusError("Thorny Block Components already created!");
    }
    this.instance = new this(name);
  }
  static getInstance(): ThornyBlockComponents {
    if (!this.instance) {
      throw new OccultusError("Thorny Block Components not created!");
    }
    return this.instance;
  }
}
