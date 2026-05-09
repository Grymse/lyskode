import type { AnimationPayload } from "../animations/core";
import type { AttributePayload, FixtureAttributeMap, FixtureAttributeType } from "./attribute";
import { type FixtureGroup } from "./group";
import type { Blend } from "../utils/layering";
import type { Vector3 } from "../utils/vector3";
import { type Tags } from "../utils/tags";

export interface Fixture {
  // --- Identity & Patch ---
  readonly id: string;           // User-defined ID (e.g., "Wash 01")
  readonly universe: number;      // DMX Universe
  readonly address: number;       // DMX Start Address (1-512)
  readonly channelCount: number;  // Total channels consumed

  // --- Spatial (Vector3) ---
  readonly position: Vector3;     // x, y, z
  readonly rotation: Vector3;     // pitch, roll, yaw (essential for moving heads)

  // --- Metadata & Customization ---
  readonly tags: Tags;

  // --- OFL Integration (The "Blueprint") ---
  readonly fixture: {
    readonly manufacturer: string;
    readonly model: string;
    readonly mode: string;        // e.g., "16-channel mode"
    readonly weight?: number;     // in kg
    readonly power?: number;      // in Watts
    readonly rdmType?: string;    // If applicable
  };
  
  // Transform and set
  transform(f: (l: Fixture) => Fixture): Fixture;
  set<T extends FixtureAttributeType>(attribute: AttributePayload<T>, mode?: Blend): Fixture;
  animate(animation: AnimationPayload, mode?: Blend): FixtureGroup;
  add<T extends FixtureAttributeType>(attribute: AttributePayload<T>): Fixture;
  subtract<T extends FixtureAttributeType>(attribute: AttributePayload<T>): Fixture;
  clear(attribute?: FixtureAttributeType): Fixture;

  // layers
  layer(layer: number): Fixture;
  get layers(): Fixture;
  get flatten(): Fixture;
  
  // Selection and filter
  get<T extends FixtureAttributeType>(attribute: T): FixtureAttributeMap[T];
  get(): FixtureAttributeMap;
  has(attribute: FixtureAttributeType): boolean;
  toGroup(): FixtureGroup

  // Metadata
  tag(key: string, value: string): Fixture;
  hasTag(key: string, value?: string): boolean;
  getTag(key: string): string | undefined;
  toString(): string;
}