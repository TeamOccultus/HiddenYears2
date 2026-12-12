/**
 * @module server/registry/record
 * @category Registry Bus
 */

import { MusicDiscComponents } from "@occultus/api";

export function registerMusicDisc() {
  MusicDiscComponents.create({ componentName: "hiddenyears:music_disc" });
}
