import { Vector2, Vector3, VectorXZ } from "@minecraft/server";

/**
 * 表示世界向上方向的单位向量 `(0,1,0)`
 *
 * @public
 */
export const VECTOR3_UP: Vector3 = { x: 0, y: 1, z: 0 };
/**
 * 表示世界向下方向的单位向量 `(0,-1,0)`
 *
 * @public
 */
export const VECTOR3_DOWN: Vector3 = { x: 0, y: -1, z: 0 };
/**
 * 表示世界向左方向的单位向量 `(-1,0,0)`
 *
 * @public
 */
export const VECTOR3_LEFT: Vector3 = { x: -1, y: 0, z: 0 };
/**
 * 表示世界向右方向的单位向量 `(1,0,0)`
 *
 * @public
 */
export const VECTOR3_RIGHT: Vector3 = { x: 1, y: 0, z: 0 };
/**
 * 表示世界向前方向的单位向量 `(0,0,1)`
 *
 * @public
 */
export const VECTOR3_FORWARD: Vector3 = { x: 0, y: 0, z: 1 };
/**
 * 表示世界向后方向的单位向量 `(0,0,-1)`
 *
 * @public
 */
export const VECTOR3_BACK: Vector3 = { x: 0, y: 0, z: -1 };
/**
 * 表示所有方向值为1的单位向量 `(1,1,1)`
 *
 * @public
 */
export const VECTOR3_ONE: Vector3 = { x: 1, y: 1, z: 1 };
/**
 * 表示所有方向值为0的单位向量 `(0,0,0)`
 *
 * @public
 */
export const VECTOR3_ZERO: Vector3 = { x: 0, y: 0, z: 0 };
/**
 * 表示世界向西方向的单位向量 `(-1,0,0)`
 * 
 *   (与LEFT相同)
 *
 * @public
 */
export const VECTOR3_WEST: Vector3 = { x: -1, y: 0, z: 0 };
/**
 * 表示世界向东方向的单位向量 `(1,0,0)`
 * 
 *   (与RIGHT相同)
 *
 * @public
 */
export const VECTOR3_EAST: Vector3 = { x: 1, y: 0, z: 0 };
/**
 * 表示世界向北方向的单位向量 `(0,0,1)`
 * 
 *   (与 FORWARD 相同)
 *
 * @public
 */
export const VECTOR3_NORTH: Vector3 = { x: 0, y: 0, z: 1 };
/**
 * 表示世界向南方向的单位向量 `(0,0,-1)`
 * 
 *   (与 BACK 相同)
 *
 * @public
 */
export const VECTOR3_SOUTH: Vector3 = { x: 0, y: 0, z: -1 };
/**
 * 表示所有分量为 0.5 的向量 `(0.5,0.5,0.5)`
 *
 * @public
 */
export const VECTOR3_HALF: Vector3 = { x: 0.5, y: 0.5, z: 0.5 };
/**
 * 表示所有方向值为 -1 的单位向量 `(-1,-1,-1)`
 *
 * @public
 */
export const VECTOR3_NEGATIVE_ONE: Vector3 = { x: -1, y: -1, z: -1 };
/**
 * 表示所有方向值为 0 的向量 `(0,0)`
 *
 * @public
 */
export const VECTOR2_ZERO: Vector2 = { x: 0, y: 0 };
/**
 * 表示所有方向值为 0 的向量 `(0,0)`
 *
 * @public
 */
export const VECTORXZ_ZERO: VectorXZ = { x: 0, z: 0 };
