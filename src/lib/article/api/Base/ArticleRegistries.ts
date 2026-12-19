import { Registries } from "@occultus/core";
import { Article } from "../Article";
import { articleRegister } from "../../lib/utils";
import { ArticleCenter } from "../ArticleCenter";
import { ReadableArticle } from "../../types/ReadableArticle";
import { system } from "@minecraft/server";

/**
 * 管理文章数据的类
 *
 * 该类提供了获取所有文章和文章ID列表的方法，以及根据ID获取特定文章的功能。
 *
 * @category Stable
 * @since 1.0.0
 */
export class ArticleRegistries extends Registries {
  /**
   * @category Internal
   * @since 1.0.0
   */
  private registry: Map<string, Article | ArticleCenter> = new Map();
  constructor(){
    super("ArticleRegistries")
  }
  add(value: ReadableArticle | ReadableArticle[]): void {
    if (Array.isArray(value)) {
      value.forEach((article) => this.add(article));
      return;
    }
    this.registry.set(value.id, value);
  }
  register(): void {
    system.beforeEvents.startup.subscribe((arg) => {
      this.registry.forEach((article) => {
        articleRegister(article.id, article, arg);
      });
    });
  }
  delete(id: string) {
    return this.registry.delete(id);
  }
  /**
   * 获取该注册表下所有文章
   * @returns 一个包含该注册表下所有文章的数组
   */
  getAll() {
    return Array.from(this.registry.values());
  }
  /**
   * 根据文章ID获取文章
   * @param id 文章ID
   * @return 返回找到的文章，如果没有找到则返回`undefined`
   */
  get(id: string): undefined | ReadableArticle {
    return this.registry.get(id);
  }
  /**
   * 判断注册表中是否含有某一特定文章
   * @param id 文章的 ID
   * @return 如果含有该文章，则返回`true`，否则返回`false`
   */
  has(id: string): boolean {
    return this.registry.has(id);
  }
}
