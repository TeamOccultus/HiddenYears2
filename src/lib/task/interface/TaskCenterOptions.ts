import { Task } from "../api/Task";
import { TaskGroup } from "../api/TaskGroup";

/**
 * 任务中心配置选项接口
 */
export interface TaskCenterOptions {
  /**
   * 任务中心中包含的所有任务和任务组列表
   *
   * 可以是单个任务或任务组
   */
  tasks: (Task | TaskGroup)[];
}
