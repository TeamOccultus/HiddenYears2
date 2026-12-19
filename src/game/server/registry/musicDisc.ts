/**
 * @module server/registry/record
 * @category Registry Bus
 */

import { MusicDiscComponents } from "@/lib/data-driven";

export function registerMusicDisc() {
  MusicDiscComponents.create({ componentName: "hiddenyears:music_disc" });
}
