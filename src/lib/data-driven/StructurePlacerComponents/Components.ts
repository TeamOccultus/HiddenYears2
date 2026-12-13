import { OccultusError } from "@occultus/core";
import { installStructurePlacerComponent } from "./utils";

export class StructurePlacerComponents {
  private static instance: StructurePlacerComponents | undefined;
  /**
   * @param name 组件名称，这个名称将会被注册为自定义组件
   */
  private constructor(readonly name: string) {
    installStructurePlacerComponent(name);
  }
  /**
   * 创建绑定
   * @param config
   * @throws OccultusError 如果已经创建过绑定
   */
  static create(name: string): void {
    if (this.instance) {
      throw new OccultusError("Structure Placer Components already created!");
    }
    this.instance = new this(name);
  }
  static getInstance(): StructurePlacerComponents {
    if (!this.instance) {
      throw new OccultusError("Structure Placer Components not created!");
    }
    return this.instance;
  }
}
