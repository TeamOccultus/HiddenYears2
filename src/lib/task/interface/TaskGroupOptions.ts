import { TaskAwards } from "../api/awards/TaskAwards";
import { Task } from "../api/Task";
import { TaskGroup } from "../api/TaskGroup";

/**
 * 任务组配置选项接口
 */
export interface TaskGroupOptions {
  /**
   * 任务组中包含的任务列表
   */
  tasks: Task[];

  /**
   * 任务完成后的奖励列表
   */
  awards: TaskAwards[];

  /**
   * 前置任务，可以是单个任务、任务组或无前置任务
   */
  previousTask: Task | TaskGroup | "none";

  /**
   * 是否在锁定状态下隐藏任务组
   * @default false
   */
  hiddenWhenLocked?: boolean;

  /**
   * 任务组的图标路径
   */
  iconPath?: string;
}
