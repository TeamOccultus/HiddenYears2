import {
  Container,
  EquipmentSlot,
  HandSlot,
  ItemStack,
  Player
} from "@minecraft/server";
import {
  getContainer,
  getEquipmentItem,
  setEquipmentItem
} from "../entity/entityUtils";

/**
 * 获取容器中指定含指定物品标签的物品的数量
 * @param container 容器对象
 * @param tag 要获取的物品标签
 * @returns 容器中指定物品的数量
 * @author RawDiamondMC, FangLiulii
 */

export function getTagItemAmountInContainer(
  container: Container,
  tag: string
): number {
  let amount = 0;
  for (let slot = 0; slot < container.size; slot++) {
    const itemStack: undefined | ItemStack = container.getItem(slot);
    if (itemStack?.hasTag(tag)) {
      amount += itemStack.amount;
    }
  }
  return amount;
}

/**
 * 从容器中移除指定数量的含有特定标签的物品
 * @param container 容器对象
 * @param tag 物品标签
 * @param amount 要移除物品的数量
 * @author RawDiamondMC, FangLiulii
 */
export function removeTagItemInContainer(
  container: Container,
  tag: string,
  amount: number
): void {
  for (let slot = 0; slot < container.size; slot++) {
    const itemStack: undefined | ItemStack = container.getItem(slot);
    if (itemStack?.hasTag(tag)) {
      if (itemStack.amount > amount) {
        itemStack.amount -= amount;
        container.setItem(slot, itemStack);
        return;
      }
      container.setItem(slot);
      amount -= itemStack.amount;
    }
  }
}

/**
 * 获取容器中指定物品的数量
 * @param container 容器对象
 * @param typeId 要获取的物品 ID
 * @returns 容器中指定物品的数量
 * @author RawDiamondMC
 */

export function getItemAmountInContainer(
  container: Container,
  typeId: string
): number {
  let amount = 0;
  for (let slot = 0; slot < container.size; slot++) {
    const itemStack: undefined | ItemStack = container.getItem(slot);
    if (itemStack?.typeId === typeId) {
      amount += itemStack.amount;
    }
  }
  return amount;
}

/**
 * 获取玩家身上的所有物品（包含装备栏与副手）
 * @param player 玩家对象
 * @param typeId 要获取的物品 ID
 * @returns 容器中指定物品的数量
 * @author RawDiamondMC
 */

export function getItemAmountOfPlayer(player: Player, typeId: string): number {
  const container = player.getComponent("minecraft:inventory")?.container;
  if (!container) return 0;
  let amount = getItemAmountInContainer(container, typeId);
  // 不包含主手，防止重复计算
  const slots = [
    EquipmentSlot.Head,
    EquipmentSlot.Chest,
    EquipmentSlot.Legs,
    EquipmentSlot.Feet,
    EquipmentSlot.Offhand
  ];
  for (const slot of slots) {
    const itemStack = getEquipmentItem(player, slot);
    if (itemStack?.typeId === typeId) {
      amount += itemStack.amount;
    }
  }
  return amount;
}

/**
 * 从容器中移除指定数量的物品
 * @param container 容器对象
 * @param typeId 物品 ID
 * @param amount 要移除物品的数量
 * @returns 未能够移除完的物品数量
 * @author RawDiamondMC
 */
export function removeItemInContainer(
  container: Container,
  typeId: string,
  amount: number
): number {
  for (let slot = 0; slot < container.size; slot++) {
    // 物品已经移除完毕
    if (amount <= 0) return 0;
    const itemStack: undefined | ItemStack = container.getItem(slot);
    if (itemStack?.typeId === typeId) {
      // 这个槽位的物品数量足够移除
      if (itemStack.amount > amount) {
        itemStack.amount -= amount;
        container.setItem(slot, itemStack);
        // 直接返回，因为肯定移除完毕了
        return 0;
      }
      container.setItem(slot);
      amount -= itemStack.amount;
    }
  }
  return amount;
}

/**
 * 从玩家身上移除一定量的物品
 * @param player 玩家对象
 * @param typeId 物品 ID
 * @param amount 要移除物品的数量
 * @returns 未能够移除完的物品数量
 * @author RawDiamondMC
 */
export function removeItemOfPlayer(
  player: Player,
  typeId: string,
  amount: number
): number {
  // 玩家肯定得有inventory组件
  let remaining = removeItemInContainer(getContainer(player)!, typeId, amount);
  // 已经移除完毕
  if (remaining <= 0) return 0;
  // 不包含主手，防止重复计算
  const slots = [
    EquipmentSlot.Head,
    EquipmentSlot.Chest,
    EquipmentSlot.Legs,
    EquipmentSlot.Feet,
    EquipmentSlot.Offhand
  ];
  for (const slot of slots) {
    // 物品已经移除完毕
    if (remaining <= 0) return 0;
    const itemStack = getEquipmentItem(player, slot);
    if (itemStack?.typeId === typeId) {
      // 这个槽位的物品数量足够移除
      if (itemStack.amount > remaining) {
        itemStack.amount -= remaining;
        setEquipmentItem(player, itemStack, slot);
        // 直接返回，因为肯定移除完毕了
        return 0;
      }
      setEquipmentItem(player, itemStack, slot);
      remaining -= itemStack.amount;
    }
  }
  return remaining;
}

/**
 * 在容器中查找替换物品
 * @param item 要替换的物品，如果为`undefined`，则替换所有空槽
 * @param newItem 替换后的物品，如果为`undefined`，则清空所有物品
 * @param container 要搜索的容器
 * @author RawDiamondMC
 */
export function replaceItemStack(
  item: ItemStack | undefined,
  newItem: ItemStack | undefined,
  container: Container
): number {
  let amount = 0;
  for (let slot = 0; slot < container.size; slot++) {
    const itemStack: undefined | ItemStack = container.getItem(slot);
    if (itemStack?.typeId === item?.typeId) {
      container.setItem(slot, newItem);
      amount++;
    }
  }
  return amount;
}

/**
 * 在容器中根据标签查找替换物品
 * @param itemTag 要替换的物品标签
 * @param newItem 替换后的物品，如果为`undefined`，则清空所有物品
 * @param container 要搜索的容器
 */

export function replaceItemByTag(
  itemTag: string,
  newItem: ItemStack | undefined,
  container: Container
): number {
  let amount = 0;
  for (let slot = 0; slot < container.size; slot++) {
    const itemStack: undefined | ItemStack = container.getItem(slot);
    if (itemStack?.hasTag(itemTag)) {
      container.setItem(slot, newItem);
      amount++;
    }
  }
  return amount;
}

export function toEquipSlot(handSlot: HandSlot): EquipmentSlot {
  if (handSlot === HandSlot.Mainhand) return EquipmentSlot.Mainhand;
  if (handSlot === HandSlot.Offhand) return EquipmentSlot.Offhand;
  throw new Error();
}

export function toHandSlot(equipSlot: EquipmentSlot): HandSlot {
  if (equipSlot === EquipmentSlot.Mainhand) return HandSlot.Mainhand;
  if (equipSlot === EquipmentSlot.Offhand) return HandSlot.Offhand;
  throw new Error();
}

export function isInHandSlot(player: Player, item: ItemStack) {
  if (player.getItemInHandSlot(HandSlot.Mainhand).type.id === item.type.id) {
    console.log(item.type.id);
    return HandSlot.Mainhand;
  }

  if (player.getItemInHandSlot(HandSlot.Offhand).type.id === item.type.id) {
    console.log(item.type.id);
    return HandSlot.Offhand;
  }

  return undefined;
}
