import { ActionFormData } from "@minecraft/server-ui";
import { Credits } from "../types/Credits";
import { Player } from "@minecraft/server";
import { parseCredits } from "../lib/parseCredits";
import { FormLike } from "@occultus/core";

export class CreditsScreen extends FormLike {
  constructor(
    readonly title: string,
    readonly data: Credits
  ) {
    super();
  }
  display(player: Player, backTo: FormLike[]) {
    const creditForm = new ActionFormData()
      .title({ translate: "ui.credits" })
      .body(parseCredits(this.title, this.data))
      .button({ translate: "gui.back" });
    creditForm.show(player).then((response) => {
      if (response.selection === undefined || response.canceled) {
        this.quitAll();
      }
      if (response.selection === 0) {
        this.quit(player, backTo);
      }
    });
  }
}
