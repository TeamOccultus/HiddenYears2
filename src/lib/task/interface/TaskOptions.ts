import { TextProvider } from "@occultus/text-api";
import { TaskAwards } from "../api/awards/TaskAwards";
import { Conditions } from "@occultus/condition-api";
import { Task } from "../api/Task";

/**
 * 任务配置选项接口
 */
export interface TaskOptions {
  /**
   * 任务完成后的奖励列表
   */
  awards: TaskAwards[];

  /**
   * 任务完成所需满足的条件列表
   */
  conditions: Conditions[];

  /**
   * 前置任务
   * 可以是其他任务或无前置任务("none")
   */
  previousTask: Task | "none";

  /**
   * 是否在锁定状态下隐藏该任务
   * @default false
   */
  hiddenWhenLocked?: boolean;

  /**
   * 任务完成时的音效资源路径
   */
  completeSound?: string;

  /**
   * 任务提示信息
   */
  tips?: TextProvider;

  /**
   * 任务图标的资源路径
   */
  iconPath?: string;
}
