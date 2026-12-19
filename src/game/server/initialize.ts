/**
 * @module server/initialize
 * @category Initialize Bus
 */
import { EventBus, ModInitializer } from "@occultus/core";
import { registerItemSystems } from "./registry/item";
import { registerCustomComponents } from "./registry/components";
import { registerMusicDisc } from "./registry/musicDisc";
import { registerCustomRecipe } from "./registry/recipe";
import { registerCommands } from "./registry/commands";
import { registerCustomLoot } from "./registry/loot";
import {
  registerArtifacts,
  registerArtifactSlots,
  registerArtifactForm
} from "./registry/artifacts";
import { registerTask } from "./registry/task";
import { registerTutorial } from "./registry/tutorial";
import { registerMessage } from "./msg";
import { RubyEvents } from "./events/RubyEvents";
import { registerBoss } from "./registry/boss";
import { registerEffects } from "./registry/effects";
import { registerJob } from "./registry/job";
import { MigrationEvents } from "../../migration/MigrationEvents";
import { InitalSpawnEvents } from "./events/InitalSpawnEvents";
import { DesertEntityEvent } from "./events/DesertEntityEvent";
import { registerArticles } from "./registry/article";
import { LunamutatioEntityEvent } from "./events/LunamutatioEntityEvent";
import { SpriteEvents } from "./events/SpriteEvents";
import { StoreForm } from "../ui/StoreForm";
import { LocatorBarEvents } from "./events/LocatorBarEvents";
import { registerCustomDimensions } from "./registry/dimension";
import { registerDialogues } from "./registry/dialogues";
import { registerScriptEvents } from "./registry/scriptEvents";
import { IngameHelper } from "../core/IngameHelper";
import { removeTempTag } from "./tagRemover";

/**
 * 初始化模组脚本环境以及其他实例
 */
export function initialize() {
  ModInitializer.initialize(
    "hiddenyears",
    "Hidden Years²: Governor at the Skyline",
    "3.1.0-alpha.4"
  );
  registerCommands();
  registerCustomDimensions();
  registerCustomRecipe();
  registerArticles();
  registerItemSystems();
  registerCustomComponents();
  registerEffects();
  registerMusicDisc();
  registerCustomLoot();
  registerArtifactSlots();
  registerArtifacts();
  registerArtifactForm();
  registerTask();
  registerTutorial();
  registerMessage();
  registerBoss();
  registerJob();
  registerDialogues();
  registerScriptEvents();
  removeTempTag();
  StoreForm.openToPlugin();
  RubyEvents.subscribe();
  MigrationEvents.subscribe();
  InitalSpawnEvents.subscribe();
  DesertEntityEvent.subscribe();
  LunamutatioEntityEvent.subscribe();
  SpriteEvents.subscribe();
  LocatorBarEvents.subscribeBoss();
  new IngameHelper();
}

/**
 * 隐藏之年项目的事件总线
 */
export const EVENT_BUS = EventBus.getInstance();