import { FixtureAttribute, type AttributeState, type Normalized } from "./fixture-attributes";

export class BeamAttribute extends FixtureAttribute<'beam'> {
  constructor(value: NonNullable<AttributeState["beam"]> = {}) {
    super('beam', value);
  }

  zoom(zoom: Normalized) { return new BeamAttribute({ ...this.value, zoom }); }
  focus(focus: Normalized) { return new BeamAttribute({ ...this.value, focus }); }
  iris(iris: Normalized) { return new BeamAttribute({ ...this.value, iris }); }
  frost(frost: Normalized) { return new BeamAttribute({ ...this.value, frost }); }

}

export const Beam = Object.assign(
  (zoom?: Normalized, focus?: Normalized) => new BeamAttribute({ zoom, focus }),
  {
    OPEN: new BeamAttribute({ iris: 1, frost: 0 }),
    TIGHT: new BeamAttribute({ zoom: 0.1, focus: 0.9 }),
    WIDE: new BeamAttribute({ zoom: 1, focus: 0.7 }),
    SOFT: new BeamAttribute({ frost: 0.7, focus: 0.4 }),
  },
);
