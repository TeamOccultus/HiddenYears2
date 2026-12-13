import { MessageFormData } from "@minecraft/server-ui";

export class JobNoticeScreen {
  static create() {
    const form = new MessageFormData();
    form.title({ translate: "ui.job.notice" });
    form.body({ translate: "ui.job.notice.body" });
    form.button1({ translate: "gui.ok" });
    form.button2({ translate: "gui.close" });
    return form;
  }
}
