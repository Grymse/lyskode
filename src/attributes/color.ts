import { FixtureAttribute, type AttributeState, type Normalized } from "./fixture-attributes";

export class ColorAttribute extends FixtureAttribute<'color'> {
  constructor(value: AttributeState['color'] = {}) {
    super('color', value);
  }

  red(val: Normalized)   { return new ColorAttribute({ ...this.value, r: val }); }
  green(val: Normalized) { return new ColorAttribute({ ...this.value, g: val }); }
  blue(val: Normalized)  { return new ColorAttribute({ ...this.value, b: val }); }
  white(val: Normalized) { return new ColorAttribute({ ...this.value, w: val }); }
}

// Namespace / Factory Helper
export const Color = Object.assign(
  (r: Normalized, g: Normalized, b: Normalized, w?: Normalized) => new ColorAttribute({ r, g, b, w }),
  {
    RED: new ColorAttribute({ r: 1, g: 0, b: 0, w: 0 }),
    GREEN: new ColorAttribute({ r: 0, g: 1, b: 0, w: 0 }),
    BLUE: new ColorAttribute({ r: 0, g: 0, b: 1, w: 0 }),
    WHITE: new ColorAttribute({ r: 1, g: 1, b: 1, w: 1 }),
    CYAN: new ColorAttribute({ r: 0, g: 1, b: 1, w: 0}),
    MAGENTA: new ColorAttribute({ r: 1, g: 0, b: 1, w: 0}),
    YELLOW: new ColorAttribute({ r: 1, g: 1, b: 0, w: 0}),
    ORANGE: new ColorAttribute({ r: 1, g: 0.45, b: 0, w: 0}),
    PURPLE: new ColorAttribute({ r: 0.5, g: 0, b: 1, w: 0}),
    PINK: new ColorAttribute({ r: 1, g: 0.15, b: 0.55, w: 0}),
    LIME: new ColorAttribute({ r: 0.6, g: 1, b: 0, w: 0}),
    GOLD: new ColorAttribute({ r: 1, g: 0.84, b: 0.1, w: 0}),
    WARM_WHITE: new ColorAttribute({ r: 1, g: 0.85, b: 0.65, w: .2}),
    COOL_WHITE: new ColorAttribute({ r: 0.75, g: 0, b:.9, w: 1}),
    DAYLIGHT: new ColorAttribute({ r: 0.9, g: 0, b:.95, w: 1}),
    BLACK: new ColorAttribute({ r: 0, g: 0, b: 0, w: 0}),
  }
);
