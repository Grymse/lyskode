import type { BuilderStateInput } from "./animations/fx-builder";
import type { FixtureAttributeMap, FixtureAttributeType } from "./fixture-attributes";
import { type Lamp } from "./fixture";
import { Vector3 } from './utils/vector3';

/**
 * Utility: Is (Predicates)
 */
export const Is = {
  // Tekniske traits
  dimmable: (l: Lamp) => l.has('dimmer'),
  movable: (l: Lamp) => l.has('movement'),
  color: (l: Lamp) => l.has('color'),
  
  // Status
  on: (l: Lamp) => !!l.flatten.get('dimmer')?.dimmer,
  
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

// En intern funktion i dit framework til at reducere et array af builders til ét state-objekt
export function mergeBuilders(input: BuilderStateInput): Partial<FixtureAttributeMap> {
  const builders = Array.isArray(input) ? input : [input];
  
  return builders.reduce((acc, builder) => {
    return { ...acc, ...builder.value };
  }, {} as Partial<FixtureAttributeMap>);
}

// Auto-detektering af keys (til brug i genereringen af 'affectedAttributes')
export function extractAttributes(state: Partial<FixtureAttributeMap>): FixtureAttributeType[] {
  return Object.keys(state) as FixtureAttributeType[];
}