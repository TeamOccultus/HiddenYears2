/**
 * Minecraft 格式化文本颜色枚举
 * 
 * @example
 * player.sendMessage(Color.black + "黑色文本");
 * 
 * Object.values(Color).forEach(c => {
 *   console.log(c + "彩色文本");
 * });
 */
export enum Color {
  /** 黑色 §0 */
  black = "§0",
  /** 深蓝色 §1 */
  darkBlue = "§1",
  /** 深绿色 §2 */
  darkGreen = "§2",
  /** 湖蓝色 §3 */
  darkAqua = "§3",
  /** 深红色 §4 */
  darkRed = "§4",
  /** 深紫色 §5 */
  darkPurple = "§5",
  /** 金色 §6 */
  gold = "§6",
  /** 灰色 §7 */
  gray = "§7",
  /** 深灰色 §8 */
  darkGray = "§8",
  /** 蓝色 §9 */
  blue = "§9",
  /** 绿色 §a */
  green = "§a",
  /** 天蓝色 §b */
  aqua = "§b",
  /** 红色 §c */
  red = "§c",
  /** 浅紫色 §d */
  lightPurple = "§d",
  /** 黄色 §e */
  yellow = "§e",
  /** 白色 §f */
  white = "§f",
  /** 硬币金色 §g (PlayStation上无法正常显示) */
  minecoinGold = "§g",
  /** 石英色 §h */
  materialQuartz = "§h",
  /** 铁灰色 §i */
  materialIron = "§i",
  /** 下界合金灰色 §j */
  materialNetherite = "§j",
  /** 红石色 §m */
  materialRedstone = "§m",
  /** 铜橙色 §n */
  materialCopper = "§n",
  /** 金色 §p */
  materialGold = "§p",
  /** 绿宝石色 §q */
  materialEmerald = "§q",
  /** 钻石色 §s */
  materialDiamond = "§s",
  /** 青金石色 §t */
  materialLapis = "§t",
  /** 水晶紫色 §u */
  materialAmethyst = "§u",
  /** 树脂橙色 §v */
  materialResin = "§v"
}