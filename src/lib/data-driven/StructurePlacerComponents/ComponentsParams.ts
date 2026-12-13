/**
 * 结构放置组件的参数配置
 *
 * @example
 * const params: StructurePlacerComponentParams = {
 *   max_height: 64,
 *   min_height: 0,
 *   id: "mypack:my_structure",
 *   place_offset: [0, 0, 0],
 *   show_warning: true,
 *   animation: {
 *     type: "blocks",
 *     seconds: 2
 *   }
 * };
 */
export type StructurePlacerComponentParams = {
  /**
   * 结构放置的最大高度，超过此高度的结构将不会被放置
   * 
   * @default 256
   */
  max_height: number;
  /**
   * 结构放置的最小高度，低于此高度的结构将不会被放置
   * 
   * @default -64
   */
  min_height: number;
  /**
   * 要放置的结构 ID
   */
  id: string;
  /**
   * 结构放置的偏移量
   *
   * 以`[x, y, z]`格式表示，用于调整结构相对于放置点的位置
   */
  place_offset?: [number, number, number];

  /**
   * 是否显示放置警告，当为 `true` 时，放置结构前会向玩家显示警告提示
   *
   * @default false
   */
  show_warning?: boolean;
  /**
   * 设置结构放置时的动画效果
   */
  animation?: {
    /**
     * 动画类型：
     *
     * - `"blocks"`：逐方块显示
     * - `"layers"`：逐层显示
     * - `"none"`：无动画，瞬间放置
     */
    type: "blocks" | "layers" | "none";

    /**
     * 动画持续时间（单位：秒）
     */
    seconds: number;
  };
};