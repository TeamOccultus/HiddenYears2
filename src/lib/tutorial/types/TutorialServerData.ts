import { Tutorial } from "../api";

export type TutorialServerData = {
  itemMap: Map<string, Tutorial>;
  blockMap: Map<string, Tutorial>;
  tagMap: Map<string, Tutorial>;
  entityMap: Map<string, Tutorial>;
  dimensionMap: Map<string, Tutorial>;
};
