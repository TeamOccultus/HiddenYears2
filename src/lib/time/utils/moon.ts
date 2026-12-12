import { world, MoonPhase } from "@minecraft/server";

/**
 * 获取当前月亮亮度，返回值范围在 `[0, 1]` 之间
 * @returns
 */
export function getMoonBrightness(): number {
  const phase = world.getMoonPhase();
  if (phase === MoonPhase.FullMoon) return 1;
  if (phase === MoonPhase.WaningGibbous || phase === MoonPhase.WaxingGibbous)
    return 0.75;
  if (phase === MoonPhase.FirstQuarter || phase === MoonPhase.LastQuarter)
    return 0.5;
  if (phase === MoonPhase.WaxingCrescent || phase === MoonPhase.WaningCrescent)
    return 0.25;
  if (phase === MoonPhase.NewMoon) return 0;
  return 0;
}
