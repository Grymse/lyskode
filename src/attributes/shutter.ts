import { FixtureAttribute, type AttributeState, type Normalized } from "./fixture-attributes";

export class ShutterAttribute extends FixtureAttribute<'shutter'> {
  constructor(value: NonNullable<AttributeState["shutter"]> = {}) {
    super('shutter', value);
  }

  open() { return new ShutterAttribute({ ...this.value, open: true }); }
  close() { return new ShutterAttribute({ ...this.value, open: false }); }
  strobeRate(strobeRate: Normalized) { return new ShutterAttribute({ ...this.value, open: true, strobeRate }); }
  random(random = true) { return new ShutterAttribute({ ...this.value, random }); }

}

export const Shutter = Object.assign(
  () => new ShutterAttribute({}),
  {
    OPEN: new ShutterAttribute({ open: true }),
    CLOSED: new ShutterAttribute({ open: false }),
    STROBE_SLOW: new ShutterAttribute({ open: true, strobeRate: 0.2 }),
    STROBE_MEDIUM: new ShutterAttribute({ open: true, strobeRate: 0.5 }),
    STROBE_FAST: new ShutterAttribute({ open: true, strobeRate: 0.85 }),
    STROBE_RANDOM_SLOW: new ShutterAttribute({ open: true, strobeRate: 0.25, random: true }),
    STROBE_RANDOM_FAST: new ShutterAttribute({ open: true, strobeRate: 0.75, random: true }),
  },
);
