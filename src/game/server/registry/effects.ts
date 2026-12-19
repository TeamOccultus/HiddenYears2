/**
 * @module server/registry/effect
 * @category Registry Bus
 */
import { EntityDamageCause, Player } from "@minecraft/server";
import { bleedEffect } from "../effects/bleed";
import {
  dehydrationEffect,
  isAffectByDehydrationEffect
} from "../effects/dehydration";
import { droughtEffect, isAffectByDroughtEffect } from "../effects/drought";
import { tetanusEffect, isAffectByTetanusEffect } from "../effects/tetanus";
import { disorientedEffect } from "../effects/disoriented";
import { erosionEffect } from "../effects/erosion";
import { toVec3, Vector3Utils } from "../../../lib/math/api/Vector3Utils";
import { EventBus } from "@occultus/core";
import { VirtualEffect, VirtualEffectEvent } from "../../../lib/effect";

/**
 * 注册所有模拟效果
 */
export function registerEffects() {

  EventBus.getInstance().on<VirtualEffectEvent>("effect:update", (callback) => {
    if (callback.effect.id !== bleedEffect.id) return;
    const { entity, effect, amplifier } = callback;
    entity.dimension.spawnParticle(
      "hiddenyears:blood_emitter",
      Vector3Utils.add(entity.location, toVec3(0, 1, 0))
    );
    entity.applyDamage(1 + amplifier, { cause: EntityDamageCause.magic });
    entity.addEffect("minecraft:slowness", 40, {
      amplifier: amplifier,
      showParticles: false
    });
  });

  EventBus.getInstance().on<VirtualEffectEvent>("effect:add", (callback) => {
    if (callback.effect.id !== bleedEffect.id) return;
    const { entity, effect, amplifier } = callback;
    if (entity instanceof Player) {
      entity.sendMessage({ translate: "message.hiddenyears:bleed" });
    }
  });

  EventBus.getInstance().on<VirtualEffectEvent>("effect:update", (callback) => {
    if (callback.effect.id !== dehydrationEffect.id) return;
    const { entity } = callback;
    if (!isAffectByDehydrationEffect(entity)) return;

    entity.applyDamage(1, { cause: EntityDamageCause.temperature });
    entity.addEffect("minecraft:weakness", 40, { amplifier: 2 });
    entity.addEffect("minecraft:nausea", 40, { amplifier: 2 });
    entity.addEffect("minecraft:mining_fatigue", 40, { amplifier: 2 });
    entity.addEffect("minecraft:poison", 40, { amplifier: 2 });
  });

  EventBus.getInstance().on<VirtualEffectEvent>("effect:add", (callback) => {
    if (callback.effect.id !== dehydrationEffect.id) return;
    const { entity } = callback;
    if (entity instanceof Player) {
      entity.sendMessage({ translate: "message.hiddenyears:dehydration" });
      entity.runCommand("camerashake add @s 0.25 5 positional");
    }
  });

  EventBus.getInstance().on<VirtualEffectEvent>("effect:update", (callback) => {
    if (callback.effect.id !== droughtEffect.id) return;
    const { entity } = callback;
    if (!isAffectByDroughtEffect(entity)) return;

    entity.addEffect("minecraft:weakness", 40, { amplifier: 2 });
    entity.addEffect("minecraft:nausea", 40, { amplifier: 2 });
    entity.addEffect("minecraft:darkness", 40);
    entity.addEffect("minecraft:poison", 40);
  });

  EventBus.getInstance().on<VirtualEffectEvent>("effect:add", (callback) => {
    if (callback.effect.id !== droughtEffect.id) return;
    const { entity } = callback;
    if (entity instanceof Player) {
      entity.sendMessage({ translate: "message.hiddenyears:drought" });
      entity.runCommand("camerashake add @s 0.25 5 positional");
    }
  });

  EventBus.getInstance().on<VirtualEffectEvent>("effect:update", (callback) => {
    if (callback.effect.id !== tetanusEffect.id) return;
    const { entity } = callback;
    if (!isAffectByTetanusEffect(entity)) return;

    entity.addEffect("minecraft:poison", 40, { amplifier: 2 });
    entity.addEffect("minecraft:nausea", 40, { amplifier: 2 });
    entity.addEffect("minecraft:wither", 40);
  });

  EventBus.getInstance().on<VirtualEffectEvent>("effect:add", (callback) => {
    if (callback.effect.id !== tetanusEffect.id) return;
    const { entity } = callback;
    if (entity instanceof Player) {
      entity.sendMessage({ translate: "message.hiddenyears:tetanus" });
    }
  });

  EventBus.getInstance().on<VirtualEffectEvent>("effect:update", (callback) => {
    if (callback.effect.id !== disorientedEffect.id) return;
    const { entity, amplifier } = callback;

    entity.addEffect("minecraft:weakness", 40, { amplifier: amplifier + 2 });
    entity.addEffect("minecraft:slowness", 40, { amplifier: amplifier + 1 });
    if (entity instanceof Player) {
      entity.runCommand(
        `camerashake add @s ${0.1 + 0.1 * amplifier} 2 positional`
      );
    }
  });

  EventBus.getInstance().on<VirtualEffectEvent>("effect:update", (callback) => {
    if (callback.effect.id !== erosionEffect.id) return;
    const { entity, amplifier } = callback;

    entity.applyDamage(2 + amplifier * 2, { cause: EntityDamageCause.magic });
    entity.addEffect("minecraft:weakness", 40, { amplifier: amplifier + 3 });
    entity.addEffect("minecraft:slowness", 40, { amplifier: amplifier + 2 });
    if (entity instanceof Player) {
      entity.runCommand(
        `camerashake add @s ${0.2 + 0.2 * amplifier} 2 positional`
      );
      // entity.runCommand(`fog @s push hiddenyears:fog_echo_effect hiddenyears:fog_echo_effect`)
    }
  });
  return [
    bleedEffect,
    tetanusEffect,
    disorientedEffect,
    erosionEffect,
    dehydrationEffect
  ];
}
