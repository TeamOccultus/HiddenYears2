import { RawMessage } from "@minecraft/server";

/**
 * 文章组件参数
 */
export type ArticleComponentParams = {
  /**
   * 文章标题
   */
  title: RawMessage | string;
  /**
   * 文章图标路径
   * @example "textures/items/diamond"
   */
  icon_path?: string;
};

/**
 * 文章内容组件参数
 */
export type ArticleContentParams = RawMessage[] | string;

export type ArticleCenterComponentParams = {};
