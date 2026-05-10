import type { BuiltInFixtureAttributeMap } from "./built-in";

export type Normalized = number;

// Users can augment this interface via module augmentation
export interface UserFixtureAttributeMap {}

export type FixtureAttributeMap = BuiltInFixtureAttributeMap & UserFixtureAttributeMap;
export type FixtureAttributeType = keyof FixtureAttributeMap;

// --- PROXY ENGINE ---
export interface AttributePayload<K extends FixtureAttributeType> {
  type: K;
  value: FixtureAttributeMap[K];
}

export function createFixtureAttribute<
  K extends FixtureAttributeType,
  P extends Record<string, NonNullable<FixtureAttributeMap[K]>>
>(
  type: K,
  presets: P
) : ((value: FixtureAttributeMap[K]) => {
    type: K;
    value: FixtureAttributeMap[K];
}) & { [Key in keyof P]: AttributePayload<K>; } {
  const withType = (value: FixtureAttributeMap[K]) => ({
    type,
    value,
  });
  
  const mappedPresets = {} as { [Key in keyof P]: AttributePayload<K>};


  Object.entries(presets).forEach(([k, v]) => {mappedPresets[k as keyof P] = withType(v)});

  return Object.assign(
    withType,
    mappedPresets
  )
}