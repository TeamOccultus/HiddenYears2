import { ItemStack } from "@minecraft/server";
import { ItemTiers, tierMap } from "@occultus/common";
import { OccultusError } from "@occultus/core";

/**
 * 根据物品的标签获取其等级
 *
 * @param item 要获取等级的物品
 * @returns  返回物品的等级，如果未找到匹配的标签则返回自定义等级或无等级
 */
export function getTier(item: ItemStack): ItemTiers {
  const tags = item.getTags();
  if (tags.includes("minecraft:netherite_tier")) return ItemTiers.Netherite;
  if (tags.includes("minecraft:diamond_tier")) return ItemTiers.Diamond;
  if (tags.includes("minecraft:iron_tier")) return ItemTiers.Iron;
  if (tags.includes("minecraft:stone_tier")) return ItemTiers.Stone;
  if (tags.includes("minecraft:golden_tier")) return ItemTiers.Golden;
  if (tags.includes("minecraft:wooden_tier")) return ItemTiers.Wooden;
  tags.forEach((tag) => {
    if (tag.includes("tier")) return ItemTiers.Custom;
  });
  return ItemTiers.None;
}

/**
 * 检查指定物品是否满足给定等级的等级
 * @param tier 要检查的等级
 * @param item 要检查的物品
 * @returns 如果物品的等级等于或高于给定等级，则返回 true；否则返回 false
 */
export function satisfiedTier(tier: ItemTiers, item: ItemStack): boolean {
  const ownedTier = getTier(item);
  return ownedTier >= tier;
}

/**
 * 将字符串转换为物品等级枚举值。
 *
 * @param str 要转换的字符串
 * @returns 转换后的物品等级枚举值
 * @throws 如果输入的字符串不是有效的物品等级，则抛出错误
 */
export function stringfyTier(str: string): ItemTiers {
  if (tierMap[str as keyof typeof tierMap])
    return tierMap[str as keyof typeof tierMap];
  throw new OccultusError("Invalid tier string!", "stringfyTier");
}
