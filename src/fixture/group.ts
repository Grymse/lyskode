import type { FixtureAttributeConsumer } from "./attributes/consumer";
import { type Fixture } from "./core";
import type { Layered } from "./layering";

type FixtureArray = Array<Fixture | FixtureGroup | Array<Fixture | FixtureGroup>>

export interface FixtureGroup extends Layered, FixtureAttributeConsumer {
  // Core Set Logic
  append(other: FixtureArray): FixtureGroup;
  prepend(other: FixtureArray): FixtureGroup;
  intersect(other: FixtureArray): FixtureGroup;
  remove(other: FixtureArray): FixtureGroup;
  xor(other: FixtureArray): FixtureGroup;
  
  // Selection and filter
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
  tagAll(key: string, value?: string): FixtureGroup;
  removeTag(key: string, value?: string): FixtureGroup;
  toString(): string;

  // Creation
  from(...args: FixtureArray): FixtureGroup
}