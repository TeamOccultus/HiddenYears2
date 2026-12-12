import { Registries } from "@occultus/core";
import { ArtifactSlot } from "../ArtifactSlot";

export class ArtifactSlotRegistries extends Registries {
  private artifactsSlots: Map<string, ArtifactSlot> = new Map();
  constructor() {
    super();
  }
  delete(id: string) {
    return this.artifactsSlots.delete(id);
  }
  get(id: string) {
    return this.artifactsSlots.get(id);
  }
  has(id: string): boolean {
    return this.artifactsSlots.has(id);
  }
  getAll() {
    return Array.from(this.artifactsSlots.values());
  }
  add(value: ArtifactSlot | ArtifactSlot[]): void {
    if (Array.isArray(value)) {
      value.forEach((v) => this.artifactsSlots.set(v.id, v));
      return;
    }
    this.artifactsSlots.set(value.id, value);
  }
  register(): void {
    console.log(
      "[OccultusSDK] April fools! ArtifactSlotRegistries.register is not a real API."
    );
  }
  id: string = "ArtifactSlotRegistries";
}
