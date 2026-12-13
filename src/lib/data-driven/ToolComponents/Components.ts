import {
  ItemComponentHitEntityEvent,
  ItemComponentMineBlockEvent,
  ItemComponentUseEvent,
  ItemComponentUseOnEvent,
  ItemStack
} from "@minecraft/server";
import { OccultusError } from "@occultus/core";
import { installToolComponent } from "./utils";

export class ToolComponents {
  private static instance: ToolComponents | undefined;
  /**
   * @param name 可交互方块的名称，这个名称将会被注册为自定义组件
   */
  private constructor(
    readonly name: string,
    public enableUseEvents: boolean = false
  ) {
    installToolComponent(this);
  }
  /**
   * 创建绑定
   * @param config
   * @throws OccultusError 如果已经创建过绑定
   */
  static create(name: string): void {
    if (this.instance) {
      throw new OccultusError("Components already created!");
    }
    this.instance = new this(name);
  }
  static getInstance(): ToolComponents {
    if (!this.instance) {
      throw new OccultusError("Components not created!");
    }
    return this.instance;
  }
  /**
   * 设置工具击打实体时的事件
   */
  onHitEntity: (arg: ItemComponentHitEntityEvent) => void = () => {};
  /**
   * 设置工具挖掘方块时的事件
   */
  onMineBlock: (arg: ItemComponentMineBlockEvent) => void = () => {};
  /**
   * 设置工具使用时的事件
   *
   * **IMPORTANT: 该事件仅在工具开启了 {@link ToolComponents.enableUseEvents} 时可用**
   */
  onUse: (arg: ItemComponentUseEvent) => void = () => {};
  /**
   * 设置工具使用在方块上时的事件
   *
   * **IMPORTANT: 该事件仅在工具开启了 {@link ToolComponents.enableUseEvents} 时可用**
   */
  onUseOn: (arg: ItemComponentUseOnEvent) => void = () => {};
}
