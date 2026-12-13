import { Tutorial } from "../api/Tutorial";
import { TutorialGroup } from "../api/TutorialGroup";

/**
 * 表示可以被放入教程中心的元素的类型
 */
export type CenterElement = Tutorial | TutorialGroup;
