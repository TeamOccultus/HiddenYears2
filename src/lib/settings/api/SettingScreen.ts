import { Player, RawMessage } from "@minecraft/server";
import { FormLike } from "@occultus/core";
import { SettingManager } from "./SettingManager";
import { MessageFormData, ModalFormData } from "@minecraft/server-ui";
import { parseText, parseToRaw } from "@occultus/text-api";

export class SettingScreen extends FormLike {
  constructor() {
    super();
  }
  display(player: Player, backTo: FormLike[]): void {
    const settings = SettingManager.getInstance().getEditableSettings(player);
    const manager = SettingManager.getInstance();
    if (settings.length === 0) {
      new MessageFormData()
        .title({
          translate: "ui.no_editable_setting.title"
        })
        .body({
          translate: "ui.no_editable_setting.body"
        })
        .button1({ translate: "gui.ok" })
        .button2({ translate: "gui.back" })
        .show(player)
        .then((response) => {
          if (response.canceled || response.selection === 0) this.quitAll();
          if (response.selection === 1) this.quit(player, backTo);
        });
      return;
    }
    const form = new ModalFormData().title({ translate: "ui.settings" });
    settings.forEach((value) => {
      if (value.type === "boolean") {
        form.toggle(parseText(value.name, player), {
          tooltip: parseText(value.tooltip ?? { translate: "setting.default_tooltip" }, player),
          defaultValue: manager.getSetting(value.id, player) as boolean
        });
      }
      if (value.type === "slider") {
        form.slider(parseText(value.name, player), value.min, value.max, {
          tooltip: parseText(value.tooltip ?? { translate: "setting.default_tooltip" }, player),
          defaultValue: manager.getSetting(value.id, player) as number,
          valueStep: value.step
        });
      }
      if (value.type === "dropdown") {
        const dropdowns: RawMessage[] = [];
        const defaultIndex = value.dropdowns.findIndex(
          (dropdown) => dropdown.id === manager.getSetting(value.id, player)
        );
        value.dropdowns.forEach((dropdown) => {
          dropdowns.push(parseToRaw(dropdown.name, player));
        });
        form.dropdown(parseText(value.name, player), dropdowns, {
          tooltip: parseText(value.tooltip ?? { translate: "setting.default_tooltip" }, player),
          defaultValueIndex: defaultIndex > -1 ? defaultIndex : 0
        });
      }
    });
    form.submitButton({ translate: "ui.submit" });
    form.show(player).then((response) => {
      if (response.canceled) {
        this.quitAll();
        return;
      }
      const formValues = response.formValues;
      if (!formValues) return;
      settings.forEach((setting, index) => {
        const value = formValues[index];
        if (value === undefined) return;

        try {
          if (setting.type === "dropdown") {
            const selectedIndex = value as number;
            const dropdownId = setting.dropdowns[selectedIndex]?.id;
            if (dropdownId) {
              manager.setSetting(setting.id, dropdownId, player);
            }
            return;
          }
          manager.setSetting(setting.id, value, player);
        } catch (err) {
          console.warn("Failed to set setting:" + err);
        }
      });
      this.quitAll();
      player.sendMessage(
        parseText({ translate: "message.starock:setting_saved" }, player)
      );
    });
  }
}
