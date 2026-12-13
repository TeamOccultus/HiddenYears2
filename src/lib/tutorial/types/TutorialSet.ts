import { TextProvider } from "@occultus/text-api";

/**
 * 一组教程
 */
export type TutorialSet = {
  /**
   * 教程标题
   */
  title: TextProvider;
  /**
   * 教程内容
   */
  body: TextProvider;
};
