/**
 * 工具类型
 */
export type ToolType =
  | "pickaxe"
  | "axe"
  | "sword"
  | "shovel"
  | "hoe"
  | "custom";

export type ToolComponentParams = {
  type: ToolType;
};
