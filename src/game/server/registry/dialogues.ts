import { Dialogue } from "../../../lib/logue/api/Dialogue";


export function registerDialogues() {
  new Dialogue(
    "hiddenyears:lunamutatio_suffering",
    "hiddenyears:lunamutatio_suffering_welcome"
  ).registry();
}
