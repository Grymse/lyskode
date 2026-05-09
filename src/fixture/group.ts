import type { AnimationPayload } from "../animations/core";
import type { AttributePayload, FixtureAttributeMap, FixtureAttributeType } from "./attribute";
import { type Fixture } from "./core";
import type { Blend } from "../utils/layering";
import { type Tags } from "../utils/tags";

type FixtureArray = Array<Fixture | FixtureGroup | Array<Fixture | FixtureGroup>>

export interface FixtureGroup {
  // Core Set Logic
  append(other: FixtureArray): FixtureGroup;
  prepend(other: FixtureArray): FixtureGroup;
  intersect(other: FixtureArray): FixtureGroup;
  remove(other: FixtureArray): FixtureGroup;
  xor(other: FixtureArray): FixtureGroup;

  // Transform and set
  transform(f: (l: Fixture) => Fixture): FixtureGroup;
  set<T extends FixtureAttributeType>(attribute: AttributePayload<T>, mode?: Blend): FixtureGroup;
  animate(animation: AnimationPayload, mode?: Blend): FixtureGroup;
  add<T extends FixtureAttributeType>(attribute: AttributePayload<T>): FixtureGroup;
  subtract<T extends FixtureAttributeType>(attribute: AttributePayload<T>): FixtureGroup;
  clear(attribute?: FixtureAttributeType): FixtureGroup;

  // layers
  layer(layer: number): FixtureGroup;
  get layers(): FixtureGroup;
  get flatten(): FixtureGroup;
  
  // Selection and filter
  get<T extends FixtureAttributeType>(attribute: T): Array<FixtureAttributeMap[T]>;
  get(): Array<FixtureAttributeMap>;
  filter(p: (l: Fixture) => boolean): FixtureGroup;
  map<T>(f: (l: Fixture) => T): T[];
  flatmap<T>(f: (l: Fixture) => T[]): T[];

  every(n: number, offset: number): FixtureGroup;
  drop(n: number): FixtureGroup;
  take(n: number): FixtureGroup;
  sort(f: (a: Fixture, b: Fixture) => number): FixtureGroup;
  mix(): FixtureGroup // Randomly mixes all fixtures

  groupBy<T>(g: (l: Fixture) => T): Map<T,FixtureGroup>;
  divide(n: number): FixtureGroup[]; // divide all into n groups
  chunk(n: number): FixtureGroup[]; // divide into groups of n-size

  get reverse(): FixtureGroup;
  all(f: (l: Fixture) => boolean): boolean;
  any(f: (l: Fixture) => boolean): boolean;
  get first(): Fixture;
  get last(): Fixture;
  get isEmpty(): boolean;
  get length(): number;
  forEach(f: (l: Fixture) => void): FixtureGroup;

  // Metadata
  tag(key: string, value: string): FixtureGroup;
  get tags(): Tags;
  toString(): string;

  // Creation
  from(...args: FixtureArray): FixtureGroup
}