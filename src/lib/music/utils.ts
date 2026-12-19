import { PlayerBreakBlockBeforeEvent, system, PlayerInteractWithBlockBeforeEvent } from "@minecraft/server";
import { MusicDiscServer } from "./api/MusicDiscServer";
import { Color } from "../text";

export function breakListener(
  event: PlayerBreakBlockBeforeEvent,
  server: MusicDiscServer
) {
  const block = event.block;
  const player = event.player;
  if (block?.typeId !== "minecraft:jukebox") return;
  if (player?.isSneaking) return;
  const recordComponent = block.getComponent("record_player");
  if (!recordComponent) return;
  const record = recordComponent.getRecord();
  if (!record) return;
  const sound = server.records.get(record.typeId);
  if (sound) {
    system.run(() => {
      player.runCommand(`stopsound @a ${sound}`);
    });
  }
}

export function removeListener(
  event: PlayerInteractWithBlockBeforeEvent,
  server: MusicDiscServer
) {
  const block = event.block;
  const player = event.player;
  if (block?.typeId !== "minecraft:jukebox") return;
  if (player?.isSneaking) return;
  const record = block?.getComponent("record_player")?.getRecord()?.typeId;
  if (!record) return;
  const sound = server.records.get(record);
  if (sound) {
    system.run(() => {
      player.runCommand(`stopsound @a ${sound}`);
    });
  }
}

export function inputListener(
  event: PlayerInteractWithBlockBeforeEvent,
  server: MusicDiscServer
) {
  const { player, itemStack, block } = event;
  if (!itemStack) return;
  if (block?.typeId !== "minecraft:jukebox") return;
  if (player?.isSneaking) return;
  const record = server.records.get(itemStack?.typeId);
  const artist = server.artists.get(itemStack?.typeId);
  const name = server.names.get(itemStack?.typeId);
  if (itemStack) {
    if (record && !block?.getComponent("record_player")?.isPlaying()) {
      system.run(() => {
        block.dimension.playSound(record, block.location);
        block.dimension
          .getPlayers({
            location: block.location,
            minDistance: 0,
            maxDistance: 10
          })
          .forEach((player) => {
            player.onScreenDisplay.setActionBar([
              Color.lightPurple,
              {
                translate: "record.nowPlaying",
                with: [`${artist} - ${name}`]
              }
            ]);
          });
      });
    } else if (record && block?.getComponent("record_player")?.isPlaying()) {
      system.run(() => {
        player.runCommand(`stopsound @a ${record}`);
      });
    }
  }
}
