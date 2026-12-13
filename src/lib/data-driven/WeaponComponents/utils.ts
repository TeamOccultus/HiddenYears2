import { ItemCustomComponent, StartupEvent, system } from "@minecraft/server";
import { WeaponComponents } from "./Components";
import { consumeDurability, setEquipmentItem } from "@occultus/toolkit";

/**
 * 为武器材料注册自定义物品组件
 * @param weapon 要注册为自定义物品组件的武器材料
 */
export function installWeaponComponent(weapon: WeaponComponents) {
  system.beforeEvents.startup.subscribe((init) => {
    init.itemComponentRegistry.registerCustomComponent(weapon.name, getComponentEvents(weapon));
  });
}
/**
 * 获取武器材料的自定义组件事件
 * @param weapon 要获取事件的武器材料
 * @return 自定义组件事件
 */
function getComponentEvents(weapon: WeaponComponents): ItemCustomComponent {
  if (weapon.enableUseEvents) {
    return {
      onHitEntity(arg0) {
        weapon.onHitEntity(arg0);
      },
      onMineBlock(arg0, arg1) {
        weapon.onMineBlock(arg0);
        if (!arg0.itemStack) return;
        setEquipmentItem(
          arg0.source,
          consumeDurability(arg0.itemStack, 2, arg0.source)
        );
      },
      onUse(arg0, _arg1) {
        if (!arg0.itemStack) return;
        weapon.onUse(arg0);
      }
    };
  }
  return {
    onHitEntity(arg0) {
      weapon.onHitEntity(arg0);
    },
    onMineBlock(arg0, _arg1) {
      weapon.onMineBlock(arg0);
      const { itemStack, source } = arg0;
      if (!itemStack) return;
      setEquipmentItem(source, consumeDurability(itemStack, 2, source));
    }
  };
}
