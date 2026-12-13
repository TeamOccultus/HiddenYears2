import { Player } from "@minecraft/server";
import { TaskAwards } from "./TaskAwards";

export class LevelAwards extends TaskAwards {
  constructor(protected amount: number) {
    super(amount);
  }
  give(player: Player) {
    player.addLevels(this.amount);
  }
  getTextProvider() {
    return {
      rawtext: [
        { translate: "task.awards.level" },
        { text: " × " },
        { text: this.amount.toString() }
      ]
    };
  }
}
