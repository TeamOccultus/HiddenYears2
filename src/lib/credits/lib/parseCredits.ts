import { Credits } from "../types/Credits";

/**
 * 将鸣谢名单数据解析为字符串
 * @param title 鸣谢名单的标题
 * @param credits 鸣谢名单数据
 * @return 类似于原版「鸣谢与著作权说明屏幕」呈现形式的鸣谢名单字符串
 */
export function parseCredits(title: string, credits: Credits): string {
  const parsedCredits: string[] = [`${title}\n`];
  credits.forEach((credit) => {
    if (typeof credit === "string") {
      parsedCredits.push(credit);
      return;
    }
    parsedCredits.push("============");
    parsedCredits.push(credit.discipline);
    parsedCredits.push("============");
    credit.contributors.forEach((contributor) => {
      parsedCredits.push(`${contributor.name} - §7§o${contributor.role}§r`);
    });
    parsedCredits.push("\n");
  });
  return parsedCredits.join("\n");
}
