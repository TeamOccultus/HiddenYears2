import { OccultusError } from "@occultus/core";
import { installTrophyBundleComponent } from "./utils";

export class TrophyBundleComponents {
  private static instance: TrophyBundleComponents | undefined;
  /**
   * @param name 组件名称，这个名称将会被注册为自定义组件
   */
  private constructor(readonly name: string) {
    installTrophyBundleComponent(name);
  }
  /**
   * 创建绑定
   * @param config
   * @throws OccultusError 如果已经创建过绑定
   */
  static create(name: string): void {
    if (this.instance) {
      throw new OccultusError("Trophy Bundle Components already created!");
    }
    this.instance = new this(name);
  }
  static getInstance(): TrophyBundleComponents {
    if (!this.instance) {
      throw new OccultusError("Trophy Bundle Components not created!");
    }
    return this.instance;
  }
}
