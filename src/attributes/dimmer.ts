import { FixtureAttribute, type AttributeState, type Normalized } from "./fixture-attributes";

export class DimmerAttribute extends FixtureAttribute<'intensity'> {
  constructor(value: NonNullable<AttributeState["intensity"]> = 0) {
    super('intensity', value);
  }

  level(value: Normalized) {
    return new DimmerAttribute(value);
  }

}

export const Dimmer = Object.assign(
  (value: Normalized) => new DimmerAttribute(value),
  {
    OFF: new DimmerAttribute(0),
    HALF: new DimmerAttribute(0.5),
    FULL: new DimmerAttribute(1),
  },
);
