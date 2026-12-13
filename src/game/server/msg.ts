import { Player, RawMessage } from "@minecraft/server";
import { WelcomeNotification } from "../../lib/notification/api/WelcomeNotification";
import { Format } from "../../lib/text/api/Format";
import { Color } from "../../lib/text/api/Color";
import { ModInitializer } from "@occultus/core";

export function registerMessage() {
  new WelcomeNotification((player: Player) => {
    if (player.hasTag("hiddenyears:watch_welcome")) {
      const rawtexts: RawMessage[] = [
        { translate: "message.hiddenyears:welcome", with: [player.name] }
      ];
      const VERSION = ModInitializer.getInitializer().getVersion();
      if (VERSION.includes("alpha") || VERSION.includes("beta")) {
        rawtexts.push(
          { text: Format.newLine },
          { text: Color.red },
          { translate: "message.hiddenyears:is_beta" }
        );
      }
      return {
        rawtext: rawtexts
      };
    }
    return "";
  });
}
