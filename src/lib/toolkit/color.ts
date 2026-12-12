import { RGB } from "@minecraft/server";
import { OccultusError } from "@occultus/core";

/**
 * 将 RGB 对象转换为十六进制颜色值
 * @param rgb 将要被转换的 RGB 对象
 * @return 十六进制颜色字符串，如 "#ff0000"
 */
export function rgbToHex(rgb: RGB) {
  return (
    "#" +
    ((1 << 24) + (rgb.red << 16) + (rgb.green << 8) + rgb.blue)
      .toString(16)
      .slice(1)
  );
}

/**
 * 将十六进制颜色值转换为 RGB 对象
 * @param hex 要转换的十六进制颜色值，需要带有 '#' 符号
 * @returns 
 */
export function hexToRgb(hex: string): RGB {
  if (!/^#[0-9a-fA-F]{6}$/.test(hex)) {
    throw new OccultusError(`Invaild hex value: "${hex}"`);
  }
  let r = parseInt(hex.substring(1, 3), 16);
  let g = parseInt(hex.substring(3, 5), 16);
  let b = parseInt(hex.substring(5, 7), 16);
  return { red: r, green: g, blue: b };
}
