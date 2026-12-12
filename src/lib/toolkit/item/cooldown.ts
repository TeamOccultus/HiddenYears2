import { ItemStack, Player } from "@minecraft/server";

/**
 * 返回物品是否处于冷却状态
 * @param item 要检查的物品
 * @param player 持有物品的玩家
 * @return 是否处于冷却状态
 */
export function isInCooldown(item: ItemStack, player: Player): boolean {
  const cooldown = item.getComponent("minecraft:cooldown");
  if (!cooldown) return false;
  return cooldown.getCooldownTicksRemaining(player) > 0;
}

/**
 * 让物品开始冷却
 * @param item 要执行冷却操作的物品
 * @param player 持有物品的玩家
 * @param [force=true] 是否强制冷却，若为`false`且物品正处于冷却中，则不会执行冷却
 * @return 是否成功执行冷却操作，若物品不支持冷却则返回`false`
 */
export function startCooldown(
  item: ItemStack,
  player: Player,
  force = true
): boolean {
  const cooldown = item.getComponent("minecraft:cooldown");
  if (!cooldown) return false;
  if (!force) {
    if (isInCooldown(item, player)) return false;
  }
  cooldown.startCooldown(player);
  return true;
}

/**
 * 返回物品的剩余冷却时间
 * @param item 要检查冷却剩余时间的物品
 * @param player 持有物品的玩家
 * @return 物品剩余冷却时间，若不支持冷却则返回`-1`
 */
export function getCooldownRemaining(item: ItemStack, player: Player): number {
  const cooldown = item.getComponent("minecraft:cooldown");
  if (!cooldown) return -1;
  return cooldown.getCooldownTicksRemaining(player);
}
