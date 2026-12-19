import { world } from "@minecraft/server";
import { MusicDisc } from "./MusicDisc";
import { inputListener, removeListener, breakListener } from "../utils";

/**
 * 管理音乐唱片的服务器端逻辑
 */
export class MusicDiscServer {
  /**
   * 初始化服务端事件监听器
   * @private
   */
  private initServer() {
    world.beforeEvents.playerInteractWithBlock.subscribe((arg) => {
      inputListener(arg, this);
    });
    world.beforeEvents.playerInteractWithBlock.subscribe((arg) => {
      removeListener(arg, this);
    });
    world.beforeEvents.playerBreakBlock.subscribe((arg) => {
      breakListener(arg, this);
    });
  }
  constructor() {
    this.initServer();
  }

  /** 存储唱片类型ID与音轨名称的映射 */
  records: Map<string, string> = new Map();
  /** 存储唱片类型ID与艺术家名称的映射 */
  artists: Map<string, string> = new Map();
  /** 存储唱片类型ID与唱片显示名称的映射 */
  names: Map<string, string> = new Map();

  /**
   * 添加一张音乐唱片到服务器
   * @param record 要添加的音乐唱片对象
   */
  addDisc(record: MusicDisc) {
    this.records.set(record.typeId, record.trackName);
    this.artists.set(record.typeId, record.artist);
    this.names.set(record.typeId, record.name);
  }
}
