import { OccultusError } from "@occultus/core";
import { installTransformableBlockComponents } from "./utils";

export class TransformableBlockComponents {
  private static instance: TransformableBlockComponents | undefined;
  /**
   * @param name 组件名称，这个名称将会被注册为自定义组件
   */
  private constructor(readonly name: string) {
    installTransformableBlockComponents(name);
  }
  /**
   * 创建绑定
   * @param config
   * @throws OccultusError 如果已经创建过绑定
   */
  static create(name: string): void {
    if (this.instance) {
      throw new OccultusError(
        "Transformable Block Components already created!"
      );
    }
    this.instance = new this(name);
  }
  static getInstance(): TransformableBlockComponents {
    if (!this.instance) {
      throw new OccultusError("Transformable Block Components not created!");
    }
    return this.instance;
  }
}
