import { Player } from "@minecraft/server";
import { ActionFormData } from "@minecraft/server-ui";
import { ChapterData } from "../interface/ChapterData";
import { FormLike, OccultusError } from "@occultus/core";
import { TextProvider } from "../../text/types/TextProvider";
import { parseText } from "../../text/lib/parser";

/**
 * 创建一个文章
 */
export class Article extends FormLike {
  static DYNAMIC_DATA_ID = "starock:unlocked_articles";
  /**
   * @param id 文章ID
   * @param title 文章标题
   * @param body 文章内容，支持字符串、RawMessage 和动态生成
   * @param chapters 文章的章节
   * @param iconPath 文章的图标路径
   * @param needUnlock 是否需要解锁
   */
  constructor(
    public readonly id: string,
    public title: TextProvider,
    public body: TextProvider,
    public chapters?: ChapterData[],
    public iconPath?: string,
    public needUnlock = true
  ) {
    super();
  }
  /**
   * 向玩家展示文章（文章无章节时）
   * @param player 要展示文章的玩家
   * @param backTo 关闭文章后返回的界面
   * @private
   */
  private simpleDisplay(player: Player, backTo: FormLike[]): void {
    if (!this.checkUnlock(player)) {
      this.unlock(player);
    }
    const [title, body] = [
      parseText(this.title, player),
      parseText(this.body, player)
    ];
    const mainForm = new ActionFormData()
      .title(title)
      .body(body)
      .button({ translate: "gui.back" });
    mainForm
      .show(player)
      .then((response) => {
        if (response.canceled) {
          this.quitAll();
          return;
        }
        if (response.selection === 0) {
          this.quit(player, backTo);
          return;
        }
      })
      .catch((err) => {
        console.error(`[Article] Failed to display article: ${err}`);
        this.quit(player, backTo as readonly FormLike[]);
      });
  }
  /**
   * 向玩家展示文章（文章有章节时）
   * @param player 要展示文章的玩家
   * @param backTo 关闭文章后返回的界面
   * @private
   */
  private chapterDisplay(player: Player, backTo: FormLike[]): void {
    if (!this.checkUnlock(player)) {
      this.unlock(player);
    }
    const [title, body] = [
      parseText(this.title, player),
      parseText(this.body, player)
    ];
    const contentsForm = new ActionFormData().title(title).body(body);
    this.chapters?.forEach((chapter) => {
      const chapterTitle = parseText(chapter.title, player);
      contentsForm.button(chapterTitle, chapter.iconPath);
    });
    contentsForm
      .show(player)
      .then((response) => {
        if (response.canceled || response.selection === undefined) {
          this.quitAll();
          return;
        }
        const [chapterTitle, chapterBody] = [
          parseText(this.chapters![response.selection].title, player),
          parseText(this.chapters![response.selection].body, player)
        ];
        const chapter = new Article(
          `${this.id}:chapter:${response.selection}`,
          chapterTitle,
          chapterBody,
          undefined,
          undefined,
          false
        );
        this.jumpTo(player, chapter, backTo);
      })
      .catch((err) => {
        console.error(`[Article] Failed to display article: ${err}`);
        this.quit(player, backTo as readonly FormLike[]);
      });
  }
  /**
   * 向玩家展示文章
   * @param player 要展示文章的玩家
   * @param backTo 关闭文章后返回的界面
   */
  display(player: Player, backTo: FormLike[]): void {
    if (this.chapters) {
      this.chapterDisplay(player, backTo);
      return;
    }
    this.simpleDisplay(player, backTo);
  }
  /**
   * 在文章中心里解锁文章
   * @param player
   * @return `true`如果文章需要解锁，并且成功解锁；否则返回`false`
   */
  unlock(player: Player): boolean {
    if (!this.needUnlock || this.checkUnlock(player)) return false;
    try {
      const raw = player.getDynamicProperty(Article.DYNAMIC_DATA_ID);
      let unlockedIds: string[] = [];
      if (raw && typeof raw === "string") {
        const parsed = JSON.parse(raw);
        unlockedIds = Array.isArray(parsed) ? parsed : [];
      }
      player.setDynamicProperty(
        Article.DYNAMIC_DATA_ID,
        JSON.stringify([...unlockedIds, this.id])
      );
      return true;
    } catch (err) {
      console.error(
        `The unlock data is broken while unlocking ${this.id}:`,
        err
      );
      player.setDynamicProperty(
        Article.DYNAMIC_DATA_ID,
        JSON.stringify([this.id])
      );
      return false;
    }
  }
  /**
   * 检查文章是否在文章中心里解锁
   * @param player
   */
  checkUnlock(player: Player): boolean {
    if (!this.needUnlock) return true;
    try {
      const raw = player.getDynamicProperty(Article.DYNAMIC_DATA_ID);
      if (!raw || typeof raw !== "string") return false;
      const json = JSON.parse(raw);
      if (!Array.isArray(json)) return false;
      return json.includes(this.id);
    } catch (err) {
      throw new OccultusError(
        `Failed to check status of article ${this.id}:` + err
      );
    }
  }
}
