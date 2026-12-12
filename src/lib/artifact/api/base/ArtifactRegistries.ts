import { Registries } from "@occultus/core";
import { Artifact } from "../Artifact";
import { ArtifactEvents } from "../../events/ArtifactEvents";

/**
 * 饰品的注册表
 */
export class ArtifactRegistries extends Registries {
  private artifacts: Map<string, Artifact> = new Map();
  constructor(readonly componentName: string) {
    super();
  }
  delete(id: string) {
    return this.artifacts.delete(id);
  }
  get(id: string) {
    return this.artifacts.get(id);
  }
  has(id: string): boolean {
    return this.artifacts.has(id);
  }
  getAll() {
    return Array.from(this.artifacts.values());
  }
  add(value: Artifact | Artifact[]) {
    if (Array.isArray(value)) {
      value.forEach((v) => this.add(v));
      return;
    }
    this.artifacts.set(value.typeId, value);
  }
  register(): void {
    ArtifactEvents.registryConponent(this.componentName);
  }
  id: string = "ArtifactRegistries";
}
