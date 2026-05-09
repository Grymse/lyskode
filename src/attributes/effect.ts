import { FixtureAttribute, type AttributeState, type Normalized } from "./fixture-attributes";

export class EffectAttribute extends FixtureAttribute<'effect'> {
  constructor(value: NonNullable<AttributeState["effect"]> = {}) {
    super('effect', value);
  }

  kind(kind: NonNullable<AttributeState["effect"]>["kind"]) {
    return new EffectAttribute({ ...this.value, kind });
  }

  speed(speed: Normalized) {
    return new EffectAttribute({ ...this.value, speed });
  }

  amount(amount: Normalized) {
    return new EffectAttribute({ ...this.value, amount });
  }

  id(id: string) {
    return new EffectAttribute({ ...this.value, id });
  }

}

export const Effect = Object.assign(
  (kind: NonNullable<AttributeState["effect"]>["kind"]) => new EffectAttribute({ kind }),
  {
    MACRO: new EffectAttribute({ kind: "macro" }),
    PULSE: new EffectAttribute({ kind: "pulse" }),
    CHASE: new EffectAttribute({ kind: "chase" }),
    SPARKLE: new EffectAttribute({ kind: "sparkle" }),
    CUSTOM: new EffectAttribute({ kind: "custom" }),
  },
);

export type EffectKind = "macro" | "pulse" | "chase" | "sparkle" | "custom";
