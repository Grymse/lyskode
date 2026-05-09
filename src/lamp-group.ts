import type { AttributeState, Blend, FixtureAttribute, FixtureAttributeType } from "./attributes/fixture-attributes";
import { type Lamp } from "./lamp";
import { type LampGroupTags } from "./tags";

type LampArray = Array<Lamp | LampGroup | Array<Lamp | LampGroup>>

export interface LampGroup {
  // Core Set Logic
  append(other: LampArray): LampGroup;
  prepend(other: LampArray): LampGroup;
  intersect(other: LampArray): LampGroup;
  remove(other: LampArray): LampGroup;
  xor(other: LampArray): LampGroup;

  // Transform and set
  transform(f: (l: Lamp) => Lamp): LampGroup;
  set<T extends FixtureAttributeType>(attribute: FixtureAttribute<T>, mode?: Blend): LampGroup;
  add<T extends FixtureAttributeType>(attribute: FixtureAttribute<T>): LampGroup;
  subtract<T extends FixtureAttributeType>(attribute: FixtureAttribute<T>): LampGroup;
  multiply<T extends FixtureAttributeType>(attribute: FixtureAttribute<T>): LampGroup;
  clear(attribute?: FixtureAttributeType): LampGroup;

  // layers
  layer(layer: number): LampGroup;
  get layers(): LampGroup;
  get flatten(): LampGroup;
  
  // Selection and filter
  get<T extends FixtureAttributeType>(attribute: T): Array<AttributeState[T]>;
  get(): Array<AttributeState>;
  filter(p: (l: Lamp) => boolean): LampGroup;
  map<T>(f: (l: Lamp) => T): T[];
  flatmap<T>(f: (l: Lamp) => T[]): T[];

  every(n: number, offset: number): LampGroup;
  drop(n: number): LampGroup;
  take(n: number): LampGroup;
  sort(f: (a: Lamp, b: Lamp) => number): LampGroup;
  mix(): LampGroup // Randomly mixes all fixtures

  groupBy<T>(g: (l: Lamp) => T): Map<T,LampGroup>;
  divide(n: number): LampGroup[]; // divide all into n groups
  chunk(n: number): LampGroup[]; // divide into groups of n-size

  get reverse(): LampGroup;
  all(f: (l: Lamp) => boolean): boolean;
  any(f: (l: Lamp) => boolean): boolean;
  get first(): Lamp;
  get last(): Lamp;
  get isEmpty(): boolean;
  get length(): number;
  forEach(f: (l: Lamp) => void): LampGroup;

  // Metadata
  tag(key: string, value: string): LampGroup;
  get tags(): LampGroupTags;
  toString(): string;

  // Creation
  from(...args: LampArray): LampGroup
}