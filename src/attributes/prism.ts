import {
  FixtureAttribute,
  type AttributeState,
  type RotationState,
} from "./fixture-attributes";

export class PrismAttribute extends FixtureAttribute<'prism'> {
  constructor(value: NonNullable<AttributeState["prism"]> = {}) {
    super('prism', value);
  }

  enabled(enabled = true) { return new PrismAttribute({ ...this.value, enabled }); }
  facets(facets: number) { return new PrismAttribute({ ...this.value, facets }); }
  rotation(rotation: RotationState) { return new PrismAttribute({ ...this.value, rotation }); }

}

export const Prism = Object.assign(
  (facets = 3) => new PrismAttribute({ enabled: true, facets }),
  {
    OFF: new PrismAttribute({ enabled: false }),
    ON: new PrismAttribute({ enabled: true }),
    TRIPLE: new PrismAttribute({ enabled: true, facets: 3 }),
    OCTO: new PrismAttribute({ enabled: true, facets: 8 }),
  },
);
