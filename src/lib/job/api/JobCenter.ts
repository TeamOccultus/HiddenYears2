import { CustomCommand, Player } from "@minecraft/server";
import { JobDetailScreen } from "../ui/JobDetailScreen";
import { JobInternalUtils } from "../utils/JobUtils";
import { JobServer } from "./JobServer";
import { JobNoticeScreen } from "../ui/JobNoticeScreen";
import { FormLike } from "@occultus/core";

/**
 * 表示职业中心的类
 */
export class JobCenter extends FormLike {
  constructor(
    readonly id: string,
    protected bindTo: JobServer
  ) {
    super();
  }
  /**
   * 向玩家展示职业中心
   * @param player 要展示的玩家
   */
  display(player: Player, backTo: FormLike[]) {
    const job = this.bindTo.getJob(player);
    if (!job) {
      JobNoticeScreen.create().show(player);
      return this.quit(player, backTo);
    }
    const { transformJobs, screen, conditions } = JobDetailScreen.create(
      job,
      player
    );
    screen
      .show(player)
      .then((response) => {
        if (response.canceled) return this.quit(player, backTo);
        if (!response.formValues) return this.quit(player, backTo);
        const [upgrade, transform] = [
          response.formValues[5],
          response.formValues[6]
        ];
        if (upgrade && typeof upgrade === "number" && upgrade !== 0) {
          this.quit(player, backTo);
          job.upgrade(player, upgrade);
        }
        if (transform && typeof transform === "number" && transform > 0) {
          this.quit(player, backTo);
          job.transfer(player, transformJobs[transform - 1]);
          conditions[transform - 1].check(player);
        }
        this.quit(player, backTo);
      })
      .catch((err) => {
        console.error(err);
        this.quit(player, backTo);
      });
  }
  addTrigger(itemComponent?: string, command?: CustomCommand) {
    if (itemComponent)
      JobInternalUtils.registryComponent(itemComponent, this, this.bindTo);
    if (command) JobInternalUtils.registryCommand(command, this, this.bindTo);
  }
}
