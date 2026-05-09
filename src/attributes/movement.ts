import { FixtureAttribute, type AttributeState, type Normalized } from "./fixture-attributes";

export class MovementAttribute extends FixtureAttribute<'movement'> {
  constructor(value: NonNullable<AttributeState["movement"]> = {}) {
    super('movement', value);
  }

  pan(val: Normalized)   { return new MovementAttribute({ ...this.value, pan: val }); }
  tilt(val: Normalized)  { return new MovementAttribute({ ...this.value, tilt: val }); }
  speed(val: Normalized) { return new MovementAttribute({ ...this.value, speed: val }); }

}

// Namespace / Factory Helper
export const Movement = Object.assign(
  (pan: Normalized, tilt: Normalized) => new MovementAttribute({ pan, tilt }),
  {
    HOME: new MovementAttribute({ pan: 0.5, tilt: 0.5 }),
    CENTER: new MovementAttribute({ pan: 0.5, tilt: 0.5 }),
    LEFT: new MovementAttribute({ pan: 0 }),
    RIGHT: new MovementAttribute({ pan: 1 }),
    UP: new MovementAttribute({ tilt: 1 }),
    DOWN: new MovementAttribute({ tilt: 0 }),
    UP_LEFT: new MovementAttribute({ pan: 0, tilt: 1}),
    UP_RIGHT: new MovementAttribute({ pan: 1, tilt: 1}),
    DOWN_LEFT: new MovementAttribute({ pan: 0, tilt: 0}),
    DOWN_RIGHT: new MovementAttribute({ pan: 1, tilt: 0}),
  }
);
