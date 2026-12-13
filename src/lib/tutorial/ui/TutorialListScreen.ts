import { Player } from "@minecraft/server";
import { ActionFormData } from "@minecraft/server-ui";
import { TutorialGroup } from "../api/TutorialGroup";
import { parseToRaw } from "@occultus/text-api";
import { Tutorial } from "../api/Tutorial";
import { TutorialCenter } from "../api/TutorialCenter";
import { CenterElement } from "../types/CenterElement";

export class TutorialListScreen {
  static create(origin: TutorialGroup, player: Player) {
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
    const arr: Tutorial[] = [];
    origin.config.tutorials.forEach((tutorial) => {
      if (!tutorial.isAvailable(player)) return;
      form.button(parseToRaw(tutorial.name, player), tutorial.config.iconPath);
      arr.push(tutorial);
    });
    return { form: form, list: arr };
  }
  static createFromCenter(origin: TutorialCenter, player: Player) {
    const form = new ActionFormData();
    form.title(parseToRaw(origin.name, player));
    form.body(parseToRaw(origin.body, player));
    const arr: CenterElement[] = [];
    origin.tutorials.forEach((tutorial) => {
      if (!tutorial.isAvailable(player)) return;
      form.button(parseToRaw(tutorial.name, player), tutorial.config.iconPath);
      arr.push(tutorial);
    });
    return { form: form, list: arr };
  }
}
