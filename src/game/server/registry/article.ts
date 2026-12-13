import { ArticleComponents } from "@occultus/data-driven/src/ArticleComponents/Components";
import { default as chapteredArticles } from "../../../../config/articles/chaptered_article.json";

/**
 * 注册所有的文章
 */
export function registerArticles() {
  ArticleComponents.create({
    componentName: "hiddenyears:article",
    contentComponentName: "hiddenyears:article_content",
    centerComponentName: "hiddenyears:article_center",
    centerConfig: {
      title: { translate: "ui.article_center" },
      description: { translate: "ui.article_center.description" },
      icon_path: "textures/items/lost_letter"
    }
  });
  chapteredArticles.forEach((chapteredArticle) => {
    ArticleComponents.getInstance().preloadContent(chapteredArticle.id, {
      chapter: chapteredArticle.chapters,
      description: chapteredArticle.content
    });
  });
}
