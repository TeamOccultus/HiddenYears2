import { TextProvider } from "@occultus/text-api";
import { ModSettingScope } from "./ModSettingScope";

export type ModSettings =
  | ModBooleanSettings
  | ModSliderSettings
  | ModDropdownSettings;

export type ModBooleanSettings = {
  type: "boolean"
  id: string;
  name: TextProvider;
  tooltip?: TextProvider;
  require_op?: boolean;
  default: boolean;
  scope: ModSettingScope;
};

export type ModSliderSettings = {
  type: "slider"
  id: string;
  name: TextProvider;
  tooltip?: TextProvider;
  require_op?: boolean;
  min: number;
  max: number;
  step: number;
  default: number;
  scope: ModSettingScope;
};

export type ModDropdownSettings = {
  type: "dropdown"
  id: string;
  name: TextProvider;
  tooltip?: TextProvider;
  require_op?: boolean;
  dropdowns: { name: TextProvider; id: string }[];
  default: string;
  scope: ModSettingScope;
};
