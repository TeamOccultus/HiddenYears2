import { effectTranslates } from "../data/effectTranslates";

/**
 * 用于获取游戏元素**一般情况下**的本地化字符串
 */
export class TranslateProvider {
  /**
   * 从物品获取本地化字符串
   * @param itemId
   * @param [legacy=false] 是否使用旧版格式输出本地化字符串，即`item.example:id.name`格式
   * @returns
   */
  static fromItem(itemId: string, legacy = false): string {
    if (!legacy) return "item." + itemId;
    return "item." + itemId + ".name";
  }
  /**
   * 从方块获取本地化字符串
   * @param blockId
   * @returns
   */
  static fromBlock(blockId: string): string {
    return "tile." + blockId + ".name";
  }
  /**
   * 从状态效果获取本地化字符串
   * @param effectId 状态效果的 ID
   * @return 状态效果对应的本地化字符串
   */
  static fromEffect(effectId: string): string {
    if (effectTranslates[effectId]) return effectTranslates[effectId];
    return "potion." + effectId;
  }
  /**
   * 从实体获取本地化字符串
   * @param entityId 
   * @returns 
   */
  static fromEntity(entityId: string): string {
    return "entity." + entityId + ".name";
  }
  static ok = "gui.ok";
  static cancel = "gui.cancel";
}
