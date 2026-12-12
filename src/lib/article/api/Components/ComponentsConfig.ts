import { RawMessage } from "@minecraft/server";

/**
 * 文章绑定配置
 */
export type ArticleComponentConfig = {
  /**
   * 主组件名称
   */
  componentName: string;
  /**
   * 文章中心组件名称
   */
  centerComponentName: string;
  /**
   * 文章内容组件名称
   */
  contentComponentName: string;
  /**
   * 文章中心相关配置
   */
  centerConfig: {
    /**
     * 文章标题
     */
    title: RawMessage | string;
    /**
     * 文章描述
     */
    description: RawMessage | string;
    /**
     * 文章的图标路径
     * @example "textures/items/diamond"
     */
    icon_path?: string;
  };
};
