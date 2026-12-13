/**
 * 可转化方块组件参数配置
 *
 * 用于定义方块在特定条件下转化为另一种方块的行为,
 * 并可选地触发音效、粒子效果和提示信息。
 *
 * @example
 * const params: TransformableBlockComponentParams = {
 *   transform_to: "mypack:transformed_block",
 *   transform_item: "minecraft:diamond",
 *   transform_count: 1,
 *   sound_event: "random.orb",
 *   particle: "minecraft:critical_hit_emitter",
 *   tips: ["§a方块已转化！"]
 * };
 */
export type TransformableBlockComponentParams = {
  /**
   * 转化后的方块 ID
   */
  transform_to: string;

  /**
   * 触发转化所需的物品 ID
   */
  transform_item: string;

  /**
   * 触发转化所需的物品数量
   *
   * @default 1
   */
  transform_count?: number;

  /**
   * 转化时播放的音效事件
   */
  sound_event?: string;

  /**
   * 转化时生成的粒子效果
   */
  particle?: string;

  /**
   * 转化时显示的提示信息
   */
  tips?: string[];
};