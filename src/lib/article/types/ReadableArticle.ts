import { Article } from "../api/Article";
import { ArticleCenter } from "../api/ArticleCenter";

/**
 * 所有可读文章类型
 */
export type ReadableArticle = Article | ArticleCenter;
