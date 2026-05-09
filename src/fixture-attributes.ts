export type Normalized = number;
export type EffectKind = "macro" | "pulse" | "chase" | "sparkle" | "custom";
export type RotationState = "stop" | "cw" | "ccw" | Normalized;

// --- INTERFACES ---
export interface BuiltInFixtureAttributeMap {
  dimmer?: { dimmer?: Normalized };
  uv?: { uv?: Normalized };
  color?: {
    red?: Normalized;
    green?: Normalized;
    blue?: Normalized;
    white?: Normalized;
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

// Users can augment this interface via module augmentation
export interface UserFixtureAttributeMap {}

export type FixtureAttributeMap = BuiltInFixtureAttributeMap & UserFixtureAttributeMap;
export type FixtureAttributeType = keyof FixtureAttributeMap;

// --- PROXY ENGINE ---
export interface AttributePayload<K extends FixtureAttributeType> {
  type: K;
  value: FixtureAttributeMap[K];
}

type RequiredAttributes<K extends FixtureAttributeType> = Required<NonNullable<FixtureAttributeMap[K]>>;

export type FixtureAttributeBuilder<K extends FixtureAttributeType> = {
  [P in keyof RequiredAttributes<K>]: (
    val: RequiredAttributes<K>[P]
  ) => FixtureAttributeBuilder<K>;
} & AttributePayload<K>;

export function createFixtureAttribute<
  K extends FixtureAttributeType,
  P extends Record<string, NonNullable<FixtureAttributeMap[K]>>
>(
  type: K,
  presets: P
): { [Key in keyof P]: FixtureAttributeBuilder<K>; } & FixtureAttributeBuilder<K> {
  
  const createProxy = (currentValue: FixtureAttributeMap[K]): FixtureAttributeBuilder<K> => {
    return new Proxy({} as FixtureAttributeBuilder<K>, {
      get(_, property: string) {
        if (property === 'type') return type;
        if (property === 'value') return currentValue;

        if (property in presets) {
          return createProxy(presets[property] as FixtureAttributeMap[K]);
        }

        return (val: any) => createProxy({ ...currentValue, [property]: val });
      }
    });
  };

  return createProxy({} as FixtureAttributeMap[K]) as any;
}


export const Dimmer = createFixtureAttribute('dimmer',
  {
    OFF: { dimmer: 0 },
    _25: { dimmer: .25 },
    _50: { dimmer: .5 },
    _75: { dimmer: .75 },
    MAX: { dimmer: 1 },
  }
);

export const Color = createFixtureAttribute('color', {
  RED: { red: 1, green: 0, blue: 0, white: 0 },
  GREEN: { red: 0, green: 1, blue: 0, white: 0 },
  BLUE: { red: 0, green: 0, blue: 1, white: 0 },
  WHITE: { red: 1, green: 1, blue: 1, white: 1 },
  CYAN: { red: 0, green: 1, blue: 1, white: 0 },
  MAGENTA: { red: 1, green: 0, blue: 1, white: 0 },
  YELLOW: { red: 1, green: 1, blue: 0, white: 0 },
  ORANGE: { red: 1, green: 0.45, blue: 0, white: 0 },
  PURPLE: { red: 0.5, green: 0, blue: 1, white: 0 },
  PINK: { red: 1, green: 0.15, blue: 0.55, white: 0 },
  LIME: { red: 0.6, green: 1, blue: 0, white: 0 },
  GOLD: { red: 1, green: 0.84, blue: 0.1, white: 0 },
  WARM_WHITE: { red: 1, green: 0.85, blue: 0.65, white: 0.2 },
  COOL_WHITE: { red: 0.75, green: 0, blue: 0.9, white: 1 },
  DAYLIGHT: { red: 0.9, green: 0, blue: 0.95, white: 1 },
  BLACK: { red: 0, green: 0, blue: 0, white: 0 },
});


export const Movement = createFixtureAttribute('movement',
  {
    HOME: { pan: 0.5, tilt: 0.5 },
    LEFT: { pan: 0 },
    RIGHT: { pan: 1 },
    UP: { tilt: 1 },
    DOWN: { tilt: 0 },
    UP_LEFT: { pan: 0, tilt: 1},
    UP_RIGHT: { pan: 1, tilt: 1},
    DOWN_LEFT: { pan: 0, tilt: 0},
    DOWN_RIGHT: { pan: 1, tilt: 0},
  }
);

export const Shutter = createFixtureAttribute('shutter',
  {
    OPEN: { open: true },
    CLOSED: { open: false },
    STROBE_SLOW: { open: true, strobeRate: 0.2 },
    STROBE_MEDIUM: { open: true, strobeRate: 0.5 },
    STROBE_FAST: { open: true, strobeRate: 0.85 },
    STROBE_RANDOM_SLOW: { open: true, strobeRate: 0.25, random: true },
    STROBE_RANDOM_FAST: { open: true, strobeRate: 0.75, random: true },
  }
);

export const Gobo = createFixtureAttribute('gobo',
  {
    OPEN: { slot: 0, wheel: 1 },
    SLOT_1: { slot: 1, wheel: 1 },
    SLOT_2: { slot: 2, wheel: 1 },
    SLOT_3: { slot: 3, wheel: 1 },
  }
);

export const UV = createFixtureAttribute('uv',
    {
        OFF: { uv: 0},
        _25: { uv: 0.25},
        _50: { uv: 0.5},
        _75: { uv: 0.75},
        FULL: { uv: 1},
    }
)

export const Beam = createFixtureAttribute('beam',
  {
    OPEN: { iris: 1, frost: 0 },
    TIGHT: { zoom: 0.1, focus: 0.9 },
    WIDE: { zoom: 1, focus: 0.7 },
    SOFT: { frost: 0.7, focus: 0.4 },
  }
);

export const Effect = createFixtureAttribute('effect',
  {
    MACRO: { kind: "macro", speed: 0.5 },
    PULSE: { kind: "pulse", speed: 0.5, amount: 0.6 },
    CHASE: { kind: "chase", speed: 0.6, amount: 0.6 },
    SPARKLE: { kind: "sparkle", speed: 0.4, amount: 0.5 },
    CUSTOM: { kind: "custom" },
});

export const Prism = createFixtureAttribute('prism',
  {
    OFF: { enabled: false },
    ON_3: { facets: 3, enabled: true },
    ON_4: { facets: 4, enabled: true },
    ON_6: { facets: 6, enabled: true },
    ROTATE_CW: { enabled: true, rotation: "cw" },
    ROTATE_CCW: { enabled: true, rotation: "ccw" },
    STOP_ROTATION: { enabled: true, rotation: "stop" },
});