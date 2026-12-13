import { ItemComponentConsumeEvent } from "@minecraft/server";
import { installFoodComponent } from "./utils";

/**
 * 自定义一个食物材料
 */
export class FoodComponents {
  /**
   * @param name 食物材料的名称，这个名称将被注册为自定义组件
   */
  constructor(readonly name: string) {
    installFoodComponent(this);
  }
  /**
   * 食物被消耗时触发的事件
   */
  onConsume: (arg: ItemComponentConsumeEvent) => void = () => {};
}
