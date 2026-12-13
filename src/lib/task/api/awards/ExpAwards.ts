import { Player } from "@minecraft/server";
import { TaskAwards } from "./TaskAwards";

export class ExpAwards extends TaskAwards {
  constructor(protected amount: number) {
    super(amount);
  }
  give(player: Player) {
    player.addExperience(this.amount);
  }
  getTextProvider() {
    return {
      rawtext: [
        { translate: "task.awards.exp" },
        { text: " × " },
        { text: this.amount.toString() }
      ]
    };
  }
}
