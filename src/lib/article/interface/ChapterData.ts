import { TextProvider } from "../../text/types/TextProvider";


/**
 * 描述文章的章节数据的接口
 */
export interface ChapterData {
  /**
   * 章节标题
   */
  title: TextProvider;
  /**
   * 章节内容
   */
  body: TextProvider;
  /**
   * 章节图标路径
   */
  iconPath?: string;
}
