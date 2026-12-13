import { OccultusError } from "@occultus/core";
import { installTooltipComponents } from "./utils";

export class TooltipComponents {
  private static instance: TooltipComponents | undefined;
  /**
   * @param name 组件名称，这个名称将会被注册为自定义组件
   */
  private constructor(readonly name: string) {
    installTooltipComponents(name);
  }
  /**
   * 创建绑定
   * @param config
   * @throws OccultusError 如果已经创建过绑定
   */
  static create(name: string): void {
    if (this.instance) {
      throw new OccultusError("Tooltip Components already created!");
    }
    this.instance = new this(name);
  }
  static getInstance(): TooltipComponents {
    if (!this.instance) {
      throw new OccultusError("Tooltip Components Components not created!");
    }
    return this.instance;
  }
}
