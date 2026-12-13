/**
 * 教程的类型，这将决定该教程的解锁逻辑，包含：
 *
 * - `item`：当玩家获得该物品时解锁；
 * - `block`：当玩家获得该方块/挖掘、放置该方块时解锁；
 * - `entity`：当玩家击打该实体/实体击打玩家时解锁；
 * - `dimension`：当玩家进入该维度时解锁；
 * - `alwaysAvailable`：始终解锁；
 * - `none`：服务端将无视该教程，你需要自己处理相关的解锁逻辑。
 */
export type TutorialType =
  | "item"
  | "block"
  | "entity"
  | "dimension"
  | "alwaysAvailable"
  | "none";
