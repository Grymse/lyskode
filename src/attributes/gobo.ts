import {
  FixtureAttribute,
  type AttributeState,
  type Normalized,
  type RotationState,
} from "./fixture-attributes";

export class GoboAttribute extends FixtureAttribute<'gobo'> {
  constructor(value: NonNullable<AttributeState["gobo"]> = {}) {
    super('gobo', value);
  }

  wheel(wheel: 1 | 2) { return new GoboAttribute({ ...this.value, wheel }); }
  slot(slot: number) { return new GoboAttribute({ ...this.value, slot }); }
  shake(shake: Normalized) { return new GoboAttribute({ ...this.value, shake }); }
  rotation(rotation: RotationState) { return new GoboAttribute({ ...this.value, rotation }); }

}

export const Gobo = Object.assign(
  (slot: number, wheel: 1 | 2 = 1) => new GoboAttribute({ slot, wheel }),
  {
    OPEN: new GoboAttribute({ slot: 0, wheel: 1 }),
    SLOT_1: new GoboAttribute({ slot: 1, wheel: 1 }),
    SLOT_2: new GoboAttribute({ slot: 2, wheel: 1 }),
    SLOT_3: new GoboAttribute({ slot: 3, wheel: 1 }),
  },
);
