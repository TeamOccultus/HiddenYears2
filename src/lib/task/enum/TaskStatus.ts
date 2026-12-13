export enum TaskStatus {
  /**
   * 该任务/任务组前置任务未完成，已被锁定
   */
  Locked = -1,
  /**
   * 该任务/任务组已经解锁，但并没有完成
   */
  Undone = 0,
  /**
   * 该任务/任务组已经完成
   */
  Done = 1
}
