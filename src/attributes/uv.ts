import { FixtureAttribute, type AttributeState, type Normalized } from "./fixture-attributes";

export class UVAttribute extends FixtureAttribute<'uv'> {
  constructor(value: NonNullable<AttributeState["uv"]> = 0) {
    super('uv', value);
  }

  level(value: Normalized) {
    return new UVAttribute(value);
  }

}

export const UV = Object.assign(
  (value: Normalized) => new UVAttribute(value),
  {
    OFF: new UVAttribute(0),
    LOW: new UVAttribute(0.25),
    MEDIUM: new UVAttribute(0.5),
    HIGH: new UVAttribute(0.75),
    FULL: new UVAttribute(1),
  },
);
