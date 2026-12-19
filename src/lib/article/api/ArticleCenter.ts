import { Player } from "@minecraft/server";
import { MessageFormData } from "@minecraft/server-ui";
import { ArticleRegistries } from "./Base/ArticleRegistries";
import { autoGetArticles, generateContentForm } from "../lib/utils";
import { FormLike, OccultusError } from "@occultus/core";
import { ReadableArticle } from "../types/ReadableArticle";
import { TextProvider } from "@/lib/text";

/**
 * 集中显示文章的类
 *
 * 核心功能包括：
 * - 显示文章列表给玩家
 * - 处理文章的解锁和显示
 *
 * 注意：
 * - 如果`articles`参数为布尔值，如果为`true`，则会从该脚本环境注册的所有文章中显示已经解锁的文章，反之则显示无文章提示
 * - 如果`articles`参数为文章列表，则只从提供的文章中显示已解锁的文章
 *
 * @example
 * const articleCenter = new ArticleCenter("article:id", title, body, true);
 * articleCenter.display(player); // 显示文章中心给玩家
 * articleCenter.subscribeEvent("itemId"); // 注册文章事件
 * articleCenter.registryComponent("componentName"); // 注册自定义组件
 *
 * @category Stable
 * @since 1.0.0
 */
export class ArticleCenter extends FormLike {
  /**
   * @param id 文章中心ID
   * @param title 文章中心标题
   * @param body 文章中心内容
   * @param articleSource 文章来源，如果为`true`，则会从该脚本环境注册的所有文章中显示已经解锁的文章，反之则显示无文章提示，如果为文章列表，则只从提供的文章中显示已解锁的文章
   */
  constructor(
    public readonly id: string,
    public title: TextProvider,
    public body: TextProvider,
    public articleSource: ReadableArticle[] | "registry" | "auto",
    public readonly bindTo?: ArticleRegistries,
    public iconPath?: string
  ) {
    super();
  }
  /**
   * 向玩家展示文章中心
   * @param player 要展示文章中心的玩家
   */
  display(player: Player, backTo: FormLike[]): void {
    const contentForm = generateContentForm(
      player,
      this.title,
      this.body,
      this.getAvailableArticles(player)
    );

    if (!contentForm) {
      this.warn(player, backTo);
      return;
    }
    contentForm.form
      .show(player)
      .then((response) => {
        if (response.canceled || response.selection === undefined) {
          this.quit(player, backTo);
          return;
        }
        this.jumpTo(player, contentForm.list[response.selection], backTo);
      })
      .catch((err) => {
        console.error(
          `[ArticleCenter] Failed to display article center: ${err}`
        );
        this.quit(player, backTo as readonly FormLike[]);
      });
  }
  private getAvailableArticles(player: Player): ReadableArticle[] {
    if (this.articleSource === "registry") {
      if (!this.bindTo) {
        throw new OccultusError(
          "You must bind article registries to the center when using the boolean parameter!"
        );
      }
      return this.bindTo.getAll();
    }
    if (this.articleSource === "auto") {
      return autoGetArticles(player);
    }
    return this.articleSource;
  }
  /**
   * 当没有可用的文章时，向玩家显示警告
   * @param player 被显示提示的玩家
   * @private
   */
  private warn(player: Player, backTo: FormLike[]): void {
    const warningForm = new MessageFormData()
      .title({ translate: "article.nothing.title" })
      .body({ translate: "article.nothing.body" })
      .button1({ translate: "gui.back" })
      .button2({ translate: "gui.close" });
    warningForm
      .show(player)
      .then((response) => {
        if (response.selection === undefined || response.canceled) {
          this.quitAll();
          return;
        }
        if (response.selection === 0) {
          this.quit(player, backTo as readonly FormLike[]);
          return;
        }
      })
      .catch((err) => {
        console.error(`[ArticleCenter] Failed to display warning form: ${err}`);
        this.quit(player, backTo as readonly FormLike[]);
        return;
      });
  }
}
