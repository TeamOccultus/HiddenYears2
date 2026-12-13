import { OccultusError } from "@occultus/core";
import { installVaultComponents } from "./utils";

export class VaultBlockComponents {
  private static instance: VaultBlockComponents | undefined;
  /**
   * @param name 组件名称，这个名称将会被注册为自定义组件
   */
  private constructor(readonly name: string) {
    installVaultComponents(name);
  }
  /**
   * 创建绑定
   * @param config
   * @throws OccultusError 如果已经创建过绑定
   */
  static create(name: string): void {
    if (this.instance) {
      throw new OccultusError("Vault Block Components already created!");
    }
    this.instance = new this(name);
  }
  static getInstance(): VaultBlockComponents {
    if (!this.instance) {
      throw new OccultusError("Vault Block Components not created!");
    }
    return this.instance;
  }
}
