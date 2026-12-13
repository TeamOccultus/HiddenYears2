export type EntitySpawnPresentComponentParams = EntitySpawnPresent[];

export type EntitySpawnPresent = {
  entity_type: string;
  offset: [number, number, number];
  /**
   * @remarks
   * Optional boolean which determines if this entity should
   * persist in the game world. Persistence prevents the entity
   * from automatically despawning.
   *
   */
  initial_persistence?: boolean;
  /**
   * @remarks
   * Optional initial rotation, in degrees, to set on the entity
   * when it spawns.
   *
   */
  initial_rotation?: number;
  /**
   * @remarks
   * Optional spawn event to send to the entity after it is
   * spawned.
   *
   */
  spawn_event?: string;
};
