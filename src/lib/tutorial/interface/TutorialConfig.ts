import { TutorialType } from "../types/TutorialType";

/**
 * 表示教程相关的配置参数的接口
 */
export interface TutorialConfig {
  /**
   * 教程显示在界面中的图标
   * @example "textures/items/diamond_badge"
   */
  iconPath?: string;
  /** 解锁时播放的音效 */
  unlockSound?: string;
  /** 教程的类型，这将决定该教程的解锁逻辑 */
  type: TutorialType;
}
