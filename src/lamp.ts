import type { AttributePayload, FixtureAttributeMap, FixtureAttributeType } from "./fixture-attributes";
import { type LampGroup } from "./lamp-group";
import type { Blend } from "./layering";
import type { Vector3 } from "./vector3";

export interface Lamp {
  // --- Identity & Patch ---
  readonly id: string;           // User-defined ID (e.g., "Wash 01")
  readonly universe: number;      // DMX Universe
  readonly address: number;       // DMX Start Address (1-512)
  readonly channelCount: number;  // Total channels consumed

  // --- Spatial (Vector3) ---
  readonly position: Vector3;     // x, y, z
  readonly rotation: Vector3;     // pitch, roll, yaw (essential for moving heads)

  // --- Metadata & Customization ---
  readonly tags: Map<string, string>;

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
  transform(f: (l: Lamp) => Lamp): Lamp;
  set<T extends FixtureAttributeType>(attribute: AttributePayload<T>, mode?: Blend): Lamp;
  add<T extends FixtureAttributeType>(attribute: AttributePayload<T>): Lamp;
  subtract<T extends FixtureAttributeType>(attribute: AttributePayload<T>): Lamp;
  clear(attribute?: FixtureAttributeType): Lamp;

  // layers
  layer(layer: number): Lamp;
  get layers(): Lamp;
  get flatten(): Lamp;
  
  // Selection and filter
  get<T extends FixtureAttributeType>(attribute: T): FixtureAttributeMap[T];
  get(): FixtureAttributeMap;
  has(attribute: FixtureAttributeType): boolean;
  toGroup(): LampGroup

  // Metadata
  tag(key: string, value: string): Lamp;
  hasTag(key: string, value?: string): Lamp;
  getTag(key: string): string | undefined;
  toString(): string;
}