import type { EffectKind } from "./effect";

export enum Blend {
  Absolute = 'absolute',
  Additive = 'additive',
  Multiply = 'multiply',
}

export type Normalized = number;
export type RotationState = {
  pan?: Normalized;
  tilt?: Normalized;
  speed?: Normalized;
  clockwise?: boolean;
};

export interface BlendInstruction<T = Normalized> {
  value: T;
  mode: Blend;
}

export interface AttributeState {
  intensity?: Normalized;
  uv?: Normalized;
  color?: {
    r?: Normalized;
    g?: Normalized;
    b?: Normalized;
    w?: Normalized;
  };
  movement?: { pan?: Normalized; tilt?: Normalized; speed?: Normalized };
  shutter?: { open?: boolean; strobeRate?: Normalized; random?: boolean };
  beam?: { zoom?: Normalized; focus?: Normalized; iris?: Normalized; frost?: Normalized };
  effect?: {
    kind?: EffectKind;
    speed?: Normalized;
    amount?: Normalized;
    id?: string;
  };
  gobo?: { wheel?: 1 | 2; slot?: number; shake?: Normalized; rotation?: RotationState };
  prism?: { facets?: number; enabled?: boolean; rotation?: RotationState };
}

export interface LayerState {
  intensity?: BlendInstruction;
  uv?: BlendInstruction;
  color?: {
    r?: BlendInstruction;
    g?: BlendInstruction;
    b?: BlendInstruction;
    w?: BlendInstruction;
  };
  movement?: { pan?: BlendInstruction; tilt?: BlendInstruction; speed?: BlendInstruction };
  shutter?: {
    open?: BlendInstruction<boolean>;
    strobeRate?: BlendInstruction;
    random?: BlendInstruction<boolean>;
  };
  beam?: { zoom?: BlendInstruction; focus?: BlendInstruction; iris?: BlendInstruction; frost?: BlendInstruction };
  effect?: {
    kind?: BlendInstruction<EffectKind>;
    speed?: BlendInstruction;
    amount?: BlendInstruction;
    id?: BlendInstruction<string>;
  };
  gobo?: {
    wheel?: BlendInstruction<1 | 2>;
    slot?: BlendInstruction;
    shake?: BlendInstruction;
    rotation?: {
      pan?: BlendInstruction;
      tilt?: BlendInstruction;
      speed?: BlendInstruction;
      clockwise?: BlendInstruction<boolean>;
    };
  };
  prism?: {
    facets?: BlendInstruction;
    enabled?: BlendInstruction<boolean>;
    rotation?: {
      pan?: BlendInstruction;
      tilt?: BlendInstruction;
      speed?: BlendInstruction;
      clockwise?: BlendInstruction<boolean>;
    };
  };
}

export type FixtureAttributeType =
  | 'intensity'
  | 'uv'
  | 'color'
  | 'movement'
  | 'shutter'
  | 'beam'
  | 'effect'
  | 'gobo'
  | 'prism';

// --- BASE ATTRIBUTE ---
export abstract class FixtureAttribute<T extends FixtureAttributeType> {
  readonly type: T;
  readonly value: AttributeState[T];

  constructor(type: T, value: AttributeState[T]) {
    this.value = value;
    this.type = type
  }

  toState(): Readonly<AttributeState[T]> {
    return this.value;
  }
}
