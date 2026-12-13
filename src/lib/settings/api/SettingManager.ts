import { OccultusError } from "@occultus/core";
import { ModSettings } from "../types/ModSettings";
import {
  CommandPermissionLevel,
  Player,
  Vector3,
  world
} from "@minecraft/server";
import { Vector3Utils } from "@occultus/math-api";

/**
 * 管理模组设置的类
 */
export class SettingManager {
  private static instance: SettingManager | undefined;
  private constructor(private data: ModSettings[]) {}

  static getSettingId(id: string): string {
    return "starock_setting." + id;
  }
  /**
   * @param data
   */
  static verifySettingValue(
    data: string | number | boolean | Vector3 | undefined
  ): string | number | boolean {
    if (data === undefined || data === null) {
      throw new OccultusError("Setting value is undefined or null");
    }
    if (typeof data === "number") return data;
    if (typeof data === "string") return data;
    if (typeof data === "boolean") return data;
    if (typeof data === "object") return Vector3Utils.toString(data);
    throw new OccultusError("Unexpected data type!");
  }
  static create(data: ModSettings[]): SettingManager {
    if (this.instance) {
      throw new OccultusError("Setting manager already created!");
    }
    this.instance = new this(data);
    return this.instance;
  }
  static getInstance(): SettingManager {
    if (!this.instance) {
      throw new OccultusError("Setting manager not created!");
    }
    return this.instance;
  }
  /**
   * 判断玩家是否有修改某一设置的权力
   * @param id
   * @param player
   * @returns
   */
  isEditable(id: string, player: Player): boolean {
    const setting = this.data.find((v) => v.id === id);
    if (!setting) {
      throw new OccultusError(`Cannot find the setting with id: ${id}`);
    }
    if (!setting.require_op) return true;
    if (player.commandPermissionLevel === CommandPermissionLevel.Admin)
      return true;
    return false;
  }
  /**
   * 返回某一玩家可以编辑的全部设置
   * @param player
   * @returns
   */
  getEditableSettings(player: Player) {
    return this.data.filter((value) => this.isEditable(value.id, player));
  }
  /**
   * 获取设置值
   * @param id 设置的 ID
   * @param player 要获取设置值的玩家，若设置的`scope`为`player`，则此参数为必填项
   * @throws 当`scope`为`player`且未提供玩家对象时，抛出 {@link OccultusError}
   */
  getSetting(id: string, player?: Player): string | number | boolean {
    const setting = this.data.find((v) => v.id === id);
    if (!setting) {
      throw new OccultusError(`Cannot find the setting with id: ${id}`);
    }
    let value;
    if (setting.scope === "player") {
      if (!player) {
        throw new OccultusError(
          "To get a player setting value, you must provide the player object"
        );
      }
      value = player.getDynamicProperty(SettingManager.getSettingId(id));
      if (value === undefined)
        value = world.getDynamicProperty(SettingManager.getSettingId(id));
      if (value === undefined) value = setting.default;
    }
    if (setting.scope === "global") {
      value = world.getDynamicProperty(SettingManager.getSettingId(id));
      if (value === undefined) value = setting.default;
    }
    return SettingManager.verifySettingValue(value);
  }
  setSetting(
    id: string,
    setting: string | number | boolean,
    player?: Player
  ): boolean {
    const settingObject = this.data.find((v) => v.id === id);
    if (!settingObject) {
      throw new OccultusError(`Cannot find the setting with id: ${id}`);
    }
    if (settingObject.scope === "global") {
      world.setDynamicProperty(SettingManager.getSettingId(id), setting);
      return true;
    }
    if (settingObject.scope === "player") {
      if (!player) {
        throw new OccultusError(
          "To set a player setting value, you must provide the player object"
        );
      }
      player.setDynamicProperty(SettingManager.getSettingId(id), setting);
      return true;
    }
    return false;
  }
}
