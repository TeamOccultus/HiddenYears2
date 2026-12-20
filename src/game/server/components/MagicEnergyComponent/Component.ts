import {
  CustomComponentParameters,
  ItemComponentUseEvent,
  system
} from "@minecraft/server";
import {
  consumeAmount,
  consumeEquipmentAmount,
  toEquipSlot
} from "@lib/toolkit";
import { MagicEnergy } from "../../../core/MagicEnergy";
import { MagicEnergyParams } from "./Params";

export class MagicEnergyComponent {
  constructor(readonly componentName: string) {
    system.beforeEvents.startup.subscribe((arg) => {
      arg.itemComponentRegistry.registerCustomComponent(this.componentName, {
        onUse(arg0, arg1) {
          itemOnUse(arg0, arg1);
        }
      });
    });
  }
}

function itemOnUse(
  arg0: ItemComponentUseEvent,
  arg1: CustomComponentParameters
) {
  const { source, itemStack, handSlot } = arg0;
  const p = arg1.params as MagicEnergyParams;
  let num: number = 1;
  if (source.isSneaking) num = itemStack.amount;
  source.setItemInHandSlot(handSlot, consumeAmount(itemStack, num));
  source.onScreenDisplay.setActionBar({
    translate: "message.hiddenyears:ucv_add",
    with: [(p.magic_energy * num).toString()]
  });
  MagicEnergy.add(source, p.magic_energy * num);
}
