import { ModalFormData } from "@minecraft/server-ui";
import { Player } from "@minecraft/server";
import { parseToRaw } from "@occultus/text-api";
import { Job } from "../api/Job";
import { Conditions } from "@occultus/condition-api";
import { JobInternalUtils } from "../utils/JobUtils";

export class JobDetailScreen {
  private constructor() {}
  static create(job: Job, player: Player): JobDetailScreenResult {
    const form = new ModalFormData();
    form.title({
      rawtext: [{ translate: "ui.job" }, parseToRaw(job.name, player)]
    });
    const tranform = job.getTransformList(player);
    console.log(tranform);
    form.label(parseToRaw(job.body, player));
    form.label({
      translate: "ui.job.level",
      with: [job.getLevel(player).toString(), job.config.maxLevel.toString()]
    });
    form.label({
      rawtext: [
        { translate: "ui.job.skill" },
        ...JobInternalUtils.getSkillName(job, player)
      ]
    });
    form.label({
      rawtext: [
        { translate: "ui.job.canTransformTo" },
        ...JobInternalUtils.getTransformName(job, player)
      ]
    });
    form.divider();
    form.slider(
      {
        translate: "ui.job.upgrade"
      },
      0,
      job.config.maxLevel - job.getLevel(player),
      {
        tooltip: JobInternalUtils.getUpgradeTooltip(job, player)
      }
    );
    form.dropdown(
      { translate: "ui.job.transform" },
      [
        { translate: "ui.job.transform.none" },
        ...tranform.map((t) => {
          return parseToRaw(t.name, player);
        })
      ],
      { tooltip: "ui.job.transform.tooltip" }
    );
    form.submitButton({ translate: "ui.job.submit" });
    return {
      screen: form,
      transformJobs: tranform,
      conditions: job.getTransformConditionList(player)
    };
  }
}

type JobDetailScreenResult = {
  screen: ModalFormData;
  transformJobs: Job[];
  conditions: Conditions[];
};
