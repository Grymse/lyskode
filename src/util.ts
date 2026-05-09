import { type Lamp } from "./lamp";
import { Vector3 } from './vector3';

/**
 * Utility: Is (Predicates)
 */
export const Is = {
  // Tekniske traits
  dimmable: (l: Lamp) => l.has('color'),
  movable: (l: Lamp) => l.has('movement'),
  color: (l: Lamp) => l.has('color'),
  
  // Status
  // on: (l: Lamp) => l.flatten.get('intensity') > 0, // TODO: Dimmable ?
  // on: (l: Lamp) => (l.flatten.get('intensity') ?? 0) > 0, // TODO: Dimmable ?
  
  // Metadata & Tags
  tagged: (key: string, value?: string) => (l: Lamp) => l.hasTag(key, value),
  inZone: (zone: string) => (l: Lamp) => l.hasTag('zone', zone),
};

/**
 * Utility: By (Comparators)
 */
export const By = {
  address: (a: Lamp, b: Lamp) => a.address - b.address,
  id: (a: Lamp, b: Lamp) => a.id.localeCompare(b.id),
  
  x: (a: Lamp, b: Lamp) => a.position.x - b.position.x,
  y: (a: Lamp, b: Lamp) => a.position.y - b.position.y,
  z: (a: Lamp, b: Lamp) => a.position.z - b.position.z,
  
  // Sort along a given direction (angle) in 3D by projecting positions onto the direction
  angle: (direction: Vector3) => {
    const len = Math.hypot(direction.x, direction.y, direction.z) || 1;
    const nx = direction.x / len;
    const ny = direction.y / len;
    const nz = direction.z / len;
    return (a: Lamp, b: Lamp) =>
      (a.position.x * nx + a.position.y * ny + a.position.z * nz) -
      (b.position.x * nx + b.position.y * ny + b.position.z * nz);
  },
  
  distanceTo: (position: Vector3) => (a: Lamp, b: Lamp) =>
    position.squaredDistance(a.position) - position.squaredDistance(b.position),
  
  random: () => Math.random() - 0.5
};
