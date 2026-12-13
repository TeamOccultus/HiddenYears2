import { Player } from "@minecraft/server";
import { Tutorial } from "../api/Tutorial";
import { ActionFormData } from "@minecraft/server-ui";
import { parseToRaw } from "@occultus/text-api";

export class TutorialScreen {
  static create(origin: Tutorial, player: Player) {
    const form = new ActionFormData();
    form.title(parseToRaw(origin.name, player));
    if (Array.isArray(origin.body)) {
      origin.body.forEach((text) => {
        form.header(parseToRaw(text.title, player));
        form.label(parseToRaw(text.body, player));
        form.divider();
      });
    } else {
      form.body(parseToRaw(origin.body, player));
    }
    form.button({ translate: "gui.back" });
    return form;
  }
}
