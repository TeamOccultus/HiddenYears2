import {
  ItemStack,
  Entity,
  ItemComponent,
  ItemComponentTypes,
  ItemDurabilityComponent,
  Player,
  GameMode,
  EnchantmentTypeNotCompatibleError
} from "@minecraft/server";
import { OccultusError } from "@occultus/core";

/**
 * 添加物品的损坏值，即消耗其耐久。当`entity`是创造模式或是`undefined`，会直接返回`item`
 * @param item 要添加损坏值的物品
 * @param value 要添加的损坏值
 * @param entity 当物品损坏时，向手持物品的实体播放声音
 * @returns 添加损坏值的 {@link ItemStack}
 * @author RawDiamondMC, FangLimao
 */
export function consumeDurability(
  item: ItemStack,
  value: number,
  entity?: Entity
): ItemStack | undefined {
  const isPlayer = entity instanceof Player;
  if (isPlayer && entity.getGameMode() === GameMode.Creative) {
    // 创造模式下不消耗物品耐久
    return item;
  }
  const durability: undefined | ItemComponent = item.getComponent(
    ItemComponentTypes.Durability
  );
  if (
    durability === undefined ||
    !(durability instanceof ItemDurabilityComponent)
  ) {
    return item;
  }
  if (durability.damage + value >= durability.maxDurability) {
    if (isPlayer) {
      entity.playSound("random.break");
    }
    return undefined;
  }
  durability.damage += value;
  return item;
}

/**
 * 消耗物品的数量
 *
 * 注意！这个函数不会直接修改传入的物品堆，而是返回一个新的物品堆。在原版，直接修改物品堆的数量不会正确同步，需要重新设定。
 * F**K U Mojang
 *
 * @param item 要消耗物品的数量
 * @param value 要消耗的数量
 * @returns 消耗后的物品堆
 * @throws 如果物品数量不足，则抛出错误
 * @author RawDiamondMC
 */
export function consumeAmount(
  item: ItemStack,
  value: number
): ItemStack | undefined {
  const amount: number = item.amount;
  if (amount === value) {
    return undefined;
  }
  if (amount - value < 0) {
    throw new OccultusError(
      `The number of items is insufficient! Actual amount: ${amount} Consume amount: ${value}`,
      `${item.typeId}`
    );
  }
  if (amount - value > item.maxAmount) {
    throw new OccultusError(
      `The max stack of items is insufficient!`,
      `${item.typeId}`
    );
  }
  const newItem: ItemStack = item.clone();
  newItem.amount = amount - value;
  return newItem;
}

/**
 * 向物品添加新的 Lore
 * @param loreText 要添加的 Lore文本
 * @param item 要添加 Lore 文本的物品
 * @returns 更新 Lore 后的物品
 * @author FangLimao
 */
export function pushLore(loreText: string, item: ItemStack): ItemStack {
  const lore = item.getLore();
  lore.push(loreText);
  item.setLore(lore);
  return item;
}

/**
 * 迁移物品的附魔数据
 * @param from 附魔数据的源
 * @param to 将会被迁移到的目标
 * @author FangLimao
 * @return void
 */
export function migrateEnchantments(from: ItemStack, to: ItemStack): void {
  const [fromCom, toCom] = [
    from.getComponent("minecraft:enchantable"),
    to.getComponent("minecraft:enchantable")
  ];
  if (fromCom === undefined || toCom === undefined) {
    return;
  }
  const enchantments = fromCom.getEnchantments().filter((enchantment) =>{
    return toCom.canAddEnchantment(enchantment);
  });
  toCom.addEnchantments(enchantments);
}

/**
 * 迁移物品的损坏值
 * @param from 损坏值数据的源
 * @param to 将会被迁移到的目标
 * @author FangLimao
 * @return void
 */
export function migrateDamage(from: ItemStack, to: ItemStack): void {
  const [fromCom, toCom] =[
    from.getComponent("minecraft:durability"),
    to.getComponent("minecraft:durability")
  ]
  if (fromCom === undefined || toCom === undefined) {
    return;
  }
  toCom.damage = fromCom.damage;
}