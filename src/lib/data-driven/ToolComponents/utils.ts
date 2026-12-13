import {
  Entity,
  ItemCustomComponent,
  ItemStack,
  StartupEvent,
  system,
  world
} from "@minecraft/server";
import { ToolComponents } from "./Components";
import { ToolComponentParams } from "./ComponentParams";
import ToolEvents from "./ToolEvents";
import { setEquipmentItem, consumeDurability } from "@occultus/toolkit";

/**
 * 注册 ToolMaterial 的自定义物品组件
 * @param tool 要注册组件的 ToolMaterial
 */
export function installToolComponent(tool: ToolComponents) {
  system.beforeEvents.startup.subscribe((init) => {
    init.itemComponentRegistry.registerCustomComponent(
      tool.name,
      getComponentEvents(tool)
    );
  });

  world.afterEvents.playerInteractWithBlock.subscribe((arg) => {
    if (!arg.itemStack) return;
    const component = arg.itemStack.getComponent(tool.name);
    if (!component) return;
    const params = component?.customComponentParameters
      ?.params as ToolComponentParams;
    if (!params.type) return;
    switch (params.type) {
      case "axe":
        ToolEvents.axeUseOn(arg);
        break;
      case "shovel":
        ToolEvents.shovelUseOn(arg);
        break;
      case "hoe":
        ToolEvents.hoeUseOn(arg);
        break;
    }
  });
}

/**
 * 获取工具自定义组件的组件事件
 * @param tool 
 * @returns 
 */
function getComponentEvents(tool: ToolComponents): ItemCustomComponent {
  if (tool.enableUseEvents) {
    return {
      onHitEntity(arg0) {
        tool.onHitEntity(arg0);
      },
      onMineBlock(arg0, arg1) {
        tool.onMineBlock(arg0);
        if (!arg0.itemStack) return;
        setEquipmentItem(
          arg0.source,
          consumeDurability(arg0.itemStack, 1, arg0.source)
        );
      },
      onUse(arg0, _arg1) {
        if (!arg0.itemStack) return;
        tool.onUse(arg0);
      },
      onUseOn(arg0) {
        tool.onUseOn(arg0);
      }
    };
  }
  return {
    onHitEntity(arg0) {
      tool.onHitEntity(arg0);
    },
    onMineBlock(arg0, arg1) {
      tool.onMineBlock(arg0);
      if (!arg0.itemStack) return;
      setEquipmentItem(
        arg0.source,
        consumeDurability(arg0.itemStack, 1, arg0.source)
      );
    }
  };
}
