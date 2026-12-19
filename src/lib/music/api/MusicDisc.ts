/**
 * 音乐唱片类，用于表示游戏中的音乐唱片物品
 *
 * 该类封装了音乐唱片的基本信息，包括唱片物品 ID、曲目名称、唱片名称和艺术家。
 */
export class MusicDisc {
  /**
   * @param typeId 唱片的类型ID，用于区分不同的唱片
   * @param trackName 唱片中的曲目名称
   * @param name 唱片的名称
   * @param artist 唱片的作者
   */
  constructor(
    readonly typeId: string,
    public trackName: string,
    public name: string,
    public artist: string
  ) {}
}
