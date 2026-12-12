/**
 * @module server/registry/boss
 * @category Registry Bus
 */

import { BossServer } from "@occultus/api";
import { getKingOfRuby } from "../boss/kingOfRuby";
import { getPharaohsGhost } from "../boss/pharaohsGhost";
import { getMutasWrath } from "../boss/mutasWarth";

export function registerBoss() {
  const server = new BossServer();
  server.addBoss(getKingOfRuby());
  server.addBoss(getPharaohsGhost());
  server.addBoss(getMutasWrath());
}
