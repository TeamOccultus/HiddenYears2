import { CreditsContributors } from "./CreditsContributors";

/**
 * 表示鸣谢名单的-一个部分（Section）的类型
 */

export type CreditsSection = {
  /**
   * 该部分的标题
   */
  discipline: string;
  /**
   * 该部分所有的贡献者
   */
  contributors: CreditsContributors[];
};
