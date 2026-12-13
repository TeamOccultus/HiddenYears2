import { OccultusError } from "@occultus/core";
import { installSpecificDamageComponents } from "./utils";

export class SpecificDamageComponents {
  private static instance: SpecificDamageComponents | undefined;
  /**
   * @param name 组件名称，这个名称将会被注册为自定义组件
   */
  private constructor(readonly name: string) {
    installSpecificDamageComponents
  }
  /**
   * 创建绑定
   * @param config
   * @throws OccultusError 如果已经创建过绑定
   */
  static create(name: string): void {
    if (this.instance) {
      throw new OccultusError("Specific Damage Components already created!");
    }
    this.instance = new this(name);
  }
  static getInstance(): SpecificDamageComponents {
    if (!this.instance) {
      throw new OccultusError("Specific Damage Components not created!");
    }
    return this.instance;
  }
}
