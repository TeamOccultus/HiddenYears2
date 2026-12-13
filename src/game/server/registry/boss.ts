/**
 * @module server/registry/boss
 * @category Registry Bus
 */

import { getKingOfRuby } from "../boss/kingOfRuby";
import { getPharaohsGhost } from "../boss/pharaohsGhost";
import { getMutasWrath } from "../boss/mutasWarth";
import { BossServer } from "../../../lib/entity/api/base/BossServer";

export function registerBoss() {
  const server = new BossServer();
  server.addBoss(getKingOfRuby());
  server.addBoss(getPharaohsGhost());
  server.addBoss(getMutasWrath());
}
