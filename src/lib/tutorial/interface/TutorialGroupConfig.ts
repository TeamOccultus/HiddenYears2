import { Tutorial } from "../api/Tutorial";

/**
 * 表示教程组相关的配置参数的接口
 */
export interface TutorialGroupConfig {
  /**
   * 教程显示在界面中的图标
   * @example "textures/items/diamond_badge"
   */
  iconPath?: string;
  /** 教程组包含的教程 */
  tutorials: Tutorial[];
}
