import {
  EquipmentSlot,
  ItemComponentCompleteUseEvent,
  ItemComponentUseEvent,
  ItemStack,
  Player,
  system,
  world
} from "@minecraft/server";
import {
  consumeDurability,
  getEquipmentItem,
  migrateDamage,
  migrateEnchantments,
  setEquipmentItem
} from "@occultus/toolkit";
import {
  CrossbowComponentParams,
  CrossbowPullingLevels
} from "./ComponentParams";

export function installCrossbowComponents(name: string) {
  world.afterEvents.itemReleaseUse.subscribe((arg) => {
    if (!arg.itemStack) return;
    const component = arg.itemStack.getComponent(name);
    if (!component) return;
    onReleaseUse(arg, name);
  });
  system.beforeEvents.startup.subscribe((arg) => {
    arg.itemComponentRegistry.registerCustomComponent(name, {
      onCompleteUse(arg0, arg1) {
        onComplete(arg0, name);
      },
      onUse(arg0, arg1) {
        onUse(arg0, name);
      }
    });
  });
}

function copyItem(oldItem: ItemStack, to?: string, amount?: number) {
  if (!to) to = oldItem.typeId;
  if (!amount) amount = oldItem.amount;
  const newItem = new ItemStack(to, amount);
  migrateDamage(oldItem, newItem);
  migrateEnchantments(oldItem, newItem);
  newItem.lockMode = oldItem.lockMode;
  if (oldItem.nameTag) {
    newItem.nameTag = oldItem.nameTag;
  }
  if (oldItem.getLore().length > 0) {
    newItem.setLore(oldItem.getLore());
  }
  if (oldItem.getDynamicPropertyIds().length > 0) {
    oldItem.getDynamicPropertyIds().forEach((id) => {
      newItem.setDynamicProperty(id, oldItem.getDynamicProperty(id));
    });
  }
  return newItem;
}

/**
 * 获取物品的蓄力等级
 * @param item
 * @returns
 */
function getPullingLevels(
  item: ItemStack,
  name: string
): CrossbowPullingLevels {
  const component = item.getComponent(name);
  if (!component) {
    if (item.typeId.includes("loaded")) return "loaded";
    return "standby";
  }
  const params = component.customComponentParameters
    .params as CrossbowComponentParams;
  if (!params) return "standby";
  if (!params.pulling_level) return "standby";
  return params.pulling_level;
}
function getNextLevelItem(
  item: ItemStack,
  player: Player,
  name: string
): ItemStack | undefined {
  const component = item.getComponent(name);
  if (!component) throw new Error();
  const params = component.customComponentParameters
    .params as CrossbowComponentParams;
  if (!params) throw new Error();
  const newItem = copyItem(item, params.next_level_item);
  if (params.pulling_level === "loaded") {
    return consumeDurability(newItem, 1, player);
  }
  return newItem;
}
function getAmmunitions(item: ItemStack, name: string): string[] {
  const component = item.getComponent(name);
  if (!component) throw new Error();
  const params = component.customComponentParameters
    .params as CrossbowComponentParams;
  if (!params) throw new Error();
  return params.ammunitions;
}
function hasAmmunition(item: ItemStack, player: Player, name: string): boolean {
  if (player.getGameMode() === "Creative") return true;
  const offhandItem = getEquipmentItem(player, EquipmentSlot.Offhand);
  if (offhandItem) {
    if (getAmmunitions(item, name).includes(offhandItem.typeId)) return true;
  }
  const container = player.getComponent("inventory")!.container;
  let result: boolean = false;
  getAmmunitions(item, name).forEach((ammunition) => {
    if (container.contains(new ItemStack(ammunition))) result = true;
  });
  return result;
}
function consumeAmmunition(item: ItemStack, player: Player, name: string) {
  if (player.getGameMode() === "Creative") return;
  const offhandItem = getEquipmentItem(player, EquipmentSlot.Offhand);
  if (offhandItem) {
    if (getAmmunitions(item, name).includes(offhandItem.typeId)) {
      offhandItem.amount--;
      setEquipmentItem(player, offhandItem, EquipmentSlot.Offhand);
      return;
    }
  }
  const container = player.getComponent("inventory")!.container;
  getAmmunitions(item, name).forEach((ammunition) => {
    const index = container.find(new ItemStack(ammunition));
    if (index) {
      const newItem = container.getItem(index);
      if (!newItem) return;
      newItem.amount--;
      container.setItem(index, newItem);
    }
  });
}

function onUse(arg0: ItemComponentUseEvent, name: string) {
  const [player, item] = [arg0.source, arg0.itemStack];
  if (!item) return;
  const pullingLevel = getPullingLevels(item, name);
  if (pullingLevel === "standby") {
    player.playSound("crossbow.loading.start");
  }
}

function onComplete(arg0: ItemComponentCompleteUseEvent, name: string) {
  const [player, item] = [arg0.source, arg0.itemStack];
  const pullingLevel = getPullingLevels(item, name);
  if (pullingLevel === "standby") {
    if (!hasAmmunition(item, player, name)) return;
    consumeAmmunition(item, player, name);
    player.playSound("crossbow.loading.end");
    setEquipmentItem(player, getNextLevelItem(item, player, name));
    return;
  }
  setEquipmentItem(player, getNextLevelItem(item, player, name));
}

function onReleaseUse(arg0: ItemComponentUseEvent, name: string) {
  const [player, item] = [arg0.source, arg0.itemStack];
  if (!item) return;
  const pullingLevel = getPullingLevels(item, name);
  if (pullingLevel === "loaded") {
    setEquipmentItem(player, getNextLevelItem(item, player, name));
    return;
  }
}
