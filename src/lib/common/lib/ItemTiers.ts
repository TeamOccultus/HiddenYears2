/**
 * 物品材质等级
 */
export enum ItemTiers {
  Wooden = 0,
  Golden = 1,
  Stone = 2,
  Copper = 3,
  Iron = 4,
  Diamond = 5,
  Netherite = 6,
  Custom = 7,
  None = -1
}

export const tierMap = {
  wooden: ItemTiers.Wooden,
  gold: ItemTiers.Golden,
  stone: ItemTiers.Stone,
  iron: ItemTiers.Iron,
  diamond: ItemTiers.Diamond,
  netherite: ItemTiers.Netherite,
  custom: ItemTiers.Custom,
  none: ItemTiers.None
};
