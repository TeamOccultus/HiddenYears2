import { ItemStack, Player, RawMessage, StartupEvent } from "@minecraft/server";
import { ActionFormData } from "@minecraft/server-ui";
import { Article } from "../api/Article";
import { ReadableArticle } from "../types/ReadableArticle";
import {
  ArticleComponentParams,
  ArticleContentParams
} from "../api/Components/ComponentParams";
import {
  ArticleContent,
  ArticleComponents
} from "../api/Components/Components";
import { OccultusError } from "@occultus/core";
import { TextProvider } from "../../text/types/TextProvider";
import { parseText } from "../../text/lib/parser";

/**
 * 根据提供的资源生成目录表单
 * @param player
 * @param rawTitle
 * @param rawBody
 * @param articles
 * @returns
 * @category Internal
 * @since 1.0.0
 */
export function generateContentForm(
  player: Player,
  rawTitle: TextProvider,
  rawBody: TextProvider,
  articles: ReadableArticle[]
): { form: ActionFormData; list: ReadableArticle[] } | undefined {
  const unlockedArticles: ReadableArticle[] = [];
  const [title, body] = [
    parseText(rawTitle, player),
    parseText(rawBody, player)
  ];
  const contentForm = new ActionFormData().title(title).body(body);
  articles.forEach((article) => {
    if (article instanceof Article) {
      if (!article.checkUnlock(player)) {
        return;
      }
      const title = parseText(article.title, player);
      contentForm.button(title, article.iconPath);
      unlockedArticles.push(article);
      return;
    }
    const title = parseText(article.title, player);
    contentForm.button(title, article.iconPath);
    unlockedArticles.push(article);
  });
  if (unlockedArticles.length === 0) {
    return;
  }
  return { form: contentForm, list: unlockedArticles };
}

export function articleRegister(
  componentId: string,
  article: ReadableArticle,
  arg: StartupEvent
) {
  arg.itemComponentRegistry.registerCustomComponent(componentId, {
    onUse: (callback) => {
      article.display(callback.source, []);
    }
  });
}

export function parseDescription(
  text: ArticleContent | RawMessage[]
): TextProvider {
  if (typeof text === "string") return text;
  if (Array.isArray(text)) {
    return {
      rawtext: text
    };
  }
  if ("description" in text) {
    return text.description;
  }
  return text;
}

export function getArticleContent(item: ItemStack) {
  const config = ArticleComponents.getInstance().config;
  const params = item.getComponent(config.contentComponentName)
    ?.customComponentParameters.params as ArticleContentParams;
  if (!params) return;
  if (typeof params === "string") {
    return ArticleComponents.getInstance().readPreloadedContent(params);
  }
  return params;
}

export function getArticle(item: ItemStack): Article {
  const config = ArticleComponents.getInstance().config;
  const mainParams = item.getComponent(config.componentName)
    ?.customComponentParameters.params as ArticleComponentParams;
  const content = getArticleContent(item);
  let article: Article | undefined;
  if (!content){
    throw new OccultusError("Article content not found!");
  }
  if (typeof content !== "string" && "chapter" in content) {
    article = new Article(
      item.typeId,
      mainParams.title,
      content.description,
      content.chapter,
      mainParams.icon_path
    );
    return article;
  }
  article = new Article(
    item.typeId,
    mainParams.title,
    parseDescription(content),
    undefined,
    mainParams.icon_path
  );
  return article;
}

/**
 * 自动获得文章
 * @param player
 */
export function autoGetArticles(player: Player): ReadableArticle[] {
  try {
    const raw = player.getDynamicProperty(Article.DYNAMIC_DATA_ID);
    if (!raw || typeof raw !== "string") return [];
    const json = JSON.parse(raw);
    if (!Array.isArray(json)) return [];
    return json.map(
      (id: string) =>
        ArticleComponents.getInstance().getArticle(id) ??
        getArticle(new ItemStack(id))
    );
  } catch (e) {
    console.error("Failed to get articles from player:" + e);
  }
  return [];
}
