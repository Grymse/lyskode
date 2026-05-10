import type { BuilderStateInput } from "./animations/fx-builder";
import type { BuiltInFixtureAttributeMap, FixtureAttributeMap, FixtureAttributeType } from "./fixture/attributes/core";
import { type Fixture } from "./fixture/core";
import { Vector3 } from './utils/vector3';

/**
 * Utility: Is (Predicates)
 */
export const Has = {
  tag: (key: string, value?: string) => (l: Fixture) => l.tags.isAny(key, value),
  attribute: (attribute: keyof BuiltInFixtureAttributeMap) => (l: Fixture) => l.has(attribute),
  light: (l: Fixture) => !!l.flatten.get('dimmer')?.dimmer,
};

/**
 * Utility: By (Comparators)
 */
export const By = {
  address: (a: Fixture, b: Fixture) => a.address - b.address,
  id: (a: Fixture, b: Fixture) => a.id.localeCompare(b.id),
  
  x: (a: Fixture, b: Fixture) => a.position.x - b.position.x,
  y: (a: Fixture, b: Fixture) => a.position.y - b.position.y,
  z: (a: Fixture, b: Fixture) => a.position.z - b.position.z,
  
  // Sort along a given direction (angle) in 3D by projecting positions onto the direction
  angle: (direction: Vector3) => {
    const len = Math.hypot(direction.x, direction.y, direction.z) || 1;
    const nx = direction.x / len;
    const ny = direction.y / len;
    const nz = direction.z / len;
    return (a: Fixture, b: Fixture) =>
      (a.position.x * nx + a.position.y * ny + a.position.z * nz) -
      (b.position.x * nx + b.position.y * ny + b.position.z * nz);
  },
  
  distanceTo: (position: Vector3) => (a: Fixture, b: Fixture) =>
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