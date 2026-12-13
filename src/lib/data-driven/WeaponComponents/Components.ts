import {
  ItemComponentHitEntityEvent,
  ItemComponentMineBlockEvent,
  ItemComponentUseEvent,
  ItemStack
} from "@minecraft/server";
import { installWeaponComponent } from "./utils";

export class WeaponComponents {
  /**
   * @param name 武器材料的名称，这个名称将被注册为自定义组件
   * @param enableUseEvents 是否启用武器使用事件
   */
  constructor(
    readonly name: string,
    public enableUseEvents: boolean = false
  ) {
    installWeaponComponent(this);
  }
  onHitEntity: (arg: ItemComponentHitEntityEvent) => void = () => {};
  onMineBlock: (arg: ItemComponentMineBlockEvent) => void = () => {};
  /**
   * 武器使用事件
   *
   * **IMPORTANT: 该事件仅在武器开启了 {@link WeaponComponents.enableUseEvents} 时可用**
   */
  onUse: (arg: ItemComponentUseEvent) => void = () => {};
}
