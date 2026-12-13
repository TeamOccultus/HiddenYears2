import { RawMessage } from "@minecraft/server";

export type RawTutorialData = {
  readonly id: string;
  /**
   * 教程的名称
   */
  name: RawMessage | string;
  /** 教程的内容 */
  body:
    | RawMessage
    | string
    | { title: RawMessage | string; body: RawMessage | string }[];
  config: {
    /** 将教程设置为教程集，这将会弃用`type`属性 */
    tutorials?: RawTutorialData[]
    /**
     * 教程显示在界面中的图标
     * @example "textures/items/diamond_badge"
     */
    iconPath?: string;
    /** 解锁时播放的音效 */
    unlockSound?: string;
    /** 教程的类型，这将决定该教程的解锁逻辑 */
    type:
      | "item"
      | "block"
      | "entity"
      | "dimension"
      | "alwaysAvailable"
      | "none";
  };
};
