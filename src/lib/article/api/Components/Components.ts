import { StartupEvent, system } from "@minecraft/server";
import { ArticleComponentConfig as ArticleComponentsConfig } from "./ComponentsConfig";
import { OccultusError } from "@occultus/core";
import { ChapterData } from "../../interface/ChapterData";
import { ReadableArticle } from "../../types/ReadableArticle";
import { ArticleCenter } from "../ArticleCenter";
import {
  getArticle,
} from "../../lib/utils";
import { TextProvider } from "../../../text";

/**
 * 文章内容类型别名
 */
export type ArticleContent =
  | TextProvider
  | { chapter: ChapterData[]; description: TextProvider };

/**
 * 用于实现数据驱动组件绑定到服务端文章系统的类
 */  
export class ArticleComponents {
  private static instance: ArticleComponents | undefined;
  private static center: ArticleCenter | undefined;
  private preloadedContent: Map<string, ArticleContent> = new Map();
  private articles: Map<string, ReadableArticle> = new Map();
  private initCenter(config: ArticleComponentsConfig) {
    const center = new ArticleCenter(
      "starock:bindings.article_center",
      config.centerConfig.title,
      config.centerConfig.description,
      "auto",
      undefined,
      config.centerConfig.icon_path
    );
    ArticleComponents.center = center;
  }
  private registryArticleComponent(
    event: StartupEvent,
    config: ArticleComponentsConfig
  ) {
    const self = this;
    event.itemComponentRegistry.registerCustomComponent(config.componentName, {
      onUse(event) {
        const { itemStack, source } = event;
        if (!itemStack) return;
        if (self.articles.has(itemStack.typeId)) {
          self.articles.get(itemStack.typeId)?.display(source, []);
          return;
        }
        const article = getArticle(itemStack);
        self.articles.set(itemStack.typeId, article);
        article.display(source, []);
      }
    });
  }
  private registryArticleContentComponent(
    event: StartupEvent,
    config: ArticleComponentsConfig
  ) {
    event.itemComponentRegistry.registerCustomComponent(
      config.contentComponentName,
      {}
    );
  }
  private registryArticleCenterContent(
    event: StartupEvent,
    config: ArticleComponentsConfig
  ) {
    event.itemComponentRegistry.registerCustomComponent(
      config.centerComponentName,
      {
        onUse(event) {
          const { itemStack, source } = event;
          if (!itemStack) return;
          const center = ArticleComponents.center;
          if (!center) {
            return;
          }
          center.display(source, []);
        }
      }
    );
  }
  private constructor(public config: ArticleComponentsConfig) {
    if (!config) {
      throw new OccultusError("ArticleBindingConfig is required!");
    }
    system.beforeEvents.startup.subscribe((event) => {
      this.registryArticleComponent(event, config);
      this.registryArticleContentComponent(event, config);
      this.initCenter(config);
      this.registryArticleCenterContent(event, config);
    });
  }
  /**
   * 创建绑定
   * @param config 
   * @throws OccultusError 如果已经创建过绑定
   */
  static create(config: ArticleComponentsConfig): void {
    if (ArticleComponents.instance) {
      throw new OccultusError("ArticleServerBindings already created!");
    }
    ArticleComponents.instance = new ArticleComponents(config);
  }
  static getInstance(): ArticleComponents {
    if (!ArticleComponents.instance) {
      throw new OccultusError("ArticleServerBindings not created!");
    }
    return ArticleComponents.instance;
  }
  static getCenter(): ArticleCenter {
    if (!ArticleComponents.center) {
      throw new OccultusError("ArticleCenter not found!");
    }
    return ArticleComponents.center;
  }
  /**
   * 预载文章内容
   * @param id
   * @param content
   */
  preloadContent(
    id: string,
    content:
      | TextProvider
      | { chapter: ChapterData[]; description: TextProvider }
  ) {
    if (!id || !content) {
      console.warn(`Preload data failed with id: ${id}`);
      return;
    }
    this.preloadedContent.set(id, content);
  }
  /**
   * 读取预载文章内容
   * @param id 
   * @return ID 对应的文章预载内容
   */
  readPreloadedContent(
    id: string
  ):
    | TextProvider
    | { chapter: ChapterData[]; description: TextProvider }
    | undefined {
    return this.preloadedContent.get(id);
  }
  getArticle(id: string): ReadableArticle | undefined {
    return this.articles.get(id);
  }
}
