import { OccultusError } from "@occultus/core";
import { installDeprecatedComponents } from "./utils";

/**
 * 允许玩家与方块交互的组件
 */
export class DeprecatedGameplayComponents {
  private static instance: DeprecatedGameplayComponents | undefined;
  /**
   * @param name 这个名称将会被注册为自定义组件
   */
  private constructor(readonly name: string) {
    installDeprecatedComponents(name);
  }
  /**
   * 创建绑定
   * @param config
   * @throws OccultusError 如果已经创建过绑定
   */
  static create(name: string): void {
    if (this.instance) {
      throw new OccultusError(
        "Deprecated Gameplay Components already created!"
      );
    }
    this.instance = new this(name);
  }
  static getInstance(): DeprecatedGameplayComponents {
    if (!this.instance) {
      throw new OccultusError("Deprecated Gameplay Components not created!");
    }
    return this.instance;
  }
}
