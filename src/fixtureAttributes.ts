export type Normalized = number;
export type EffectKind = "macro" | "pulse" | "chase" | "sparkle" | "custom";
export type RotationState = "stop" | "cw" | "ccw" | Normalized;

// --- INTERFACES ---
export interface BuiltInFixtureAttributeMap {
  dimmer?: { value?: Normalized };
  uv?: { value?: Normalized };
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

// Users can augment this interface via module augmentation
export interface UserFixtureAttributeMap {}

export type FixtureAttributeMap = BuiltInFixtureAttributeMap & UserFixtureAttributeMap;
export type FixtureAttributeType = keyof FixtureAttributeMap;

// --- PROXY ENGINE ---
export interface AttributePayload<K extends FixtureAttributeType> {
  type: K;
  value: FixtureAttributeMap[K];
}

export type FluentBuilder<K extends FixtureAttributeType> = {
  [P in keyof NonNullable<FixtureAttributeMap[K]>]: (
    val: NonNullable<FixtureAttributeMap[K]>[P]
  ) => FluentBuilder<K>;
} & AttributePayload<K>;

export function createAttribute<K extends FixtureAttributeType>(
  type: K,
  initialValue: FixtureAttributeMap[K] = {} as any
): FluentBuilder<K> {
  const createProxy = (currentValue: FixtureAttributeMap[K]): FluentBuilder<K> => {
    return new Proxy({} as FluentBuilder<K>, {
      get(_, prop: string) {
        if (prop === 'type') return type;
        if (prop === 'value') return currentValue;

        return (val: any) => createProxy({ ...currentValue, [prop]: val });
      }
    });
  };

  return createProxy(initialValue);
}

// --- BUILT-IN ATTRIBUTES ---
export const Dimmer = Object.assign(
  (value: Normalized) => createAttribute('dimmer', { value }),
  {
    OFF: createAttribute('dimmer', { value: 0 }),
    _25: createAttribute('dimmer', { value: .25 }),
    _50: createAttribute('dimmer', { value: .5 }),
    _75: createAttribute('dimmer', { value: .75 }),
    MAX: createAttribute('dimmer', { value: 1 }),
  }
);

export const Color = Object.assign(
  (r: Normalized, g: Normalized, b: Normalized, w: Normalized = 0) =>
    createAttribute('color', { r, g, b, w }),
  {
    RED: createAttribute('color', { r: 1, g: 0, b: 0, w: 0 }),
    GREEN: createAttribute('color', { r: 0, g: 1, b: 0, w: 0 }),
    BLUE: createAttribute('color', { r: 0, g: 0, b: 1, w: 0 }),
    WHITE: createAttribute('color', { r: 1, g: 1, b: 1, w: 1 }),
    CYAN: createAttribute('color', { r: 0, g: 1, b: 1, w: 0 }),
    MAGENTA: createAttribute('color', { r: 1, g: 0, b: 1, w: 0 }),
    YELLOW: createAttribute('color', { r: 1, g: 1, b: 0, w: 0 }),
    ORANGE: createAttribute('color', { r: 1, g: 0.45, b: 0, w: 0 }),
    PURPLE: createAttribute('color', { r: 0.5, g: 0, b: 1, w: 0 }),
    PINK: createAttribute('color', { r: 1, g: 0.15, b: 0.55, w: 0 }),
    LIME: createAttribute('color', { r: 0.6, g: 1, b: 0, w: 0 }),
    GOLD: createAttribute('color', { r: 1, g: 0.84, b: 0.1, w: 0 }),
    WARM_WHITE: createAttribute('color', { r: 1, g: 0.85, b: 0.65, w: 0.2 }),
    COOL_WHITE: createAttribute('color', { r: 0.75, g: 0, b: 0.9, w: 1 }),
    DAYLIGHT: createAttribute('color', { r: 0.9, g: 0, b: 0.95, w: 1 }),
    BLACK: createAttribute('color', { r: 0, g: 0, b: 0, w: 0 }),
  }
);

export const Movement = Object.assign(
  (pan: Normalized, tilt: Normalized) => createAttribute('movement', { pan, tilt }),
  {
    HOME: createAttribute('movement', { pan: 0.5, tilt: 0.5 }),
    LEFT: createAttribute('movement', { pan: 0 }),
    RIGHT: createAttribute('movement', { pan: 1 }),
    UP: createAttribute('movement', { tilt: 1 }),
    DOWN: createAttribute('movement', { tilt: 0 }),
    UP_LEFT: createAttribute('movement', { pan: 0, tilt: 1}),
    UP_RIGHT: createAttribute('movement', { pan: 1, tilt: 1}),
    DOWN_LEFT: createAttribute('movement', { pan: 0, tilt: 0}),
    DOWN_RIGHT: createAttribute('movement', { pan: 1, tilt: 0}),
  }
);

export const Shutter = Object.assign(
  (open: boolean = true) => createAttribute('shutter', { open }),
  {
    OPEN: createAttribute('shutter', { open: true }),
    CLOSED: createAttribute('shutter', { open: false }),
    STROBE_SLOW: createAttribute('shutter', { open: true, strobeRate: 0.2 }),
    STROBE_MEDIUM: createAttribute('shutter', { open: true, strobeRate: 0.5 }),
    STROBE_FAST: createAttribute('shutter', { open: true, strobeRate: 0.85 }),
    STROBE_RANDOM_SLOW: createAttribute('shutter', { open: true, strobeRate: 0.25, random: true }),
    STROBE_RANDOM_FAST: createAttribute('shutter', { open: true, strobeRate: 0.75, random: true }),
  }
);

export const Gobo = Object.assign(
  (slot: number, wheel: 1 | 2 = 1) => createAttribute('gobo', { slot, wheel }),
  {
    OPEN: createAttribute('gobo', { slot: 0, wheel: 1 }),
    SLOT_1: createAttribute('gobo', { slot: 1, wheel: 1 }),
    SLOT_2: createAttribute('gobo', { slot: 2, wheel: 1 }),
    SLOT_3: createAttribute('gobo', { slot: 3, wheel: 1 }),
  }
);

export const UV = Object.assign(
    (value: Normalized) => createAttribute('uv', { value }),
    {
        OFF: createAttribute('uv', { value: 0}),
        _25: createAttribute('uv', { value: 0.25}),
        _50: createAttribute('uv', { value: 0.5}),
        _75: createAttribute('uv', { value: 0.75}),
        FULL: createAttribute('uv', { value: 1}),
    }
)

export const Beam = Object.assign(
  (zoom?: Normalized, focus?: Normalized) => createAttribute('beam', { zoom, focus }),
  {
    OPEN: createAttribute('beam', { iris: 1, frost: 0 }),
    TIGHT: createAttribute('beam', { zoom: 0.1, focus: 0.9 }),
    WIDE: createAttribute('beam', { zoom: 1, focus: 0.7 }),
    SOFT: createAttribute('beam', { frost: 0.7, focus: 0.4 }),
  }
);

export const Effect = Object.assign(
  (kind?: EffectKind, speed?: Normalized, amount?: Normalized, id?: string) =>
    createAttribute('effect', { kind, speed, amount, id }),
  {
    MACRO: createAttribute('effect', { kind: "macro", speed: 0.5 }),
    PULSE: createAttribute('effect', { kind: "pulse", speed: 0.5, amount: 0.6 }),
    CHASE: createAttribute('effect', { kind: "chase", speed: 0.6, amount: 0.6 }),
    SPARKLE: createAttribute('effect', { kind: "sparkle", speed: 0.4, amount: 0.5 }),
    CUSTOM: createAttribute('effect', { kind: "custom" }),
  }
);

export const Prism = Object.assign(
  (facets?: number, enabled: boolean = true, rotation?: RotationState) =>
    createAttribute('prism', { facets, enabled, rotation }),
  {
    OFF: createAttribute('prism', { enabled: false }),
    ON_3: createAttribute('prism', { facets: 3, enabled: true }),
    ON_4: createAttribute('prism', { facets: 4, enabled: true }),
    ON_6: createAttribute('prism', { facets: 6, enabled: true }),
    ROTATE_CW: createAttribute('prism', { enabled: true, rotation: "cw" }),
    ROTATE_CCW: createAttribute('prism', { enabled: true, rotation: "ccw" }),
    STOP_ROTATION: createAttribute('prism', { enabled: true, rotation: "stop" }),
  }
);