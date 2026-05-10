import type { FixtureAttributeType, FixtureAttributeMap, AttributePayload } from "../fixture/attributes/core";
import type { AnimationPayload, TimeMs, Normalized, Direction } from "./core";
import type { FixtureGroup } from "../fixture/group";

export type BuilderStateInput = AttributePayload<any> | AttributePayload<any>[];

export type TransitionFunction =
  | 'linear'
  | 'step'
  | 'ease-in'
  | 'ease-out'
  | 'ease-in-out'
  | 'bounce-in'
  | 'bounce-out'
  | 'bounce-in-out'    

export interface Transition {
  type: TransitionFunction
  ms?: number
}

// --- WAVEFORM BUILDER (Continuous Math) ---
export interface WaveformBuilder {
  speed(bpm: number): this;
  frequency(hz: number): this;
  size(amplitude: Normalized): this;     
  offset(center: Normalized): this;      
  width(percentage: Normalized): this;   

  // Distribution
  phase(startDegrees: number, endDegrees: number): this;
  wings(count: number): this;
  blocks(size: number): this;
  direction(dir: Direction): this;

  // Finisher: Oversætter den matematiske bølge til fuld lampe-tilstand
  mapTo(
    mapper: (waveValue: number) => Partial<FixtureAttributeMap>,
    manualAttributes?: FixtureAttributeType[] // Escape hatch, ellers auto-detect
  ): AnimationPayload;
}

// --- CHASE BUILDER (BPM-based Steps) ---
export interface ChaseBuilder {
  // Modtager en kombination af builders, f.eks. [Color.RED, Movement.UP]
  step(
    states: BuilderStateInput, 
    options?: { beats?: number; transition?: Transition }
  ): this;

  bpm(bpm: number): this; // Optional overskrivelse af global BPM, hvis nødvendigt
  
  // Distribution
  phase(startDegrees: number, endDegrees: number): this;
  blocks(size: number): this;
  direction(dir: Direction): this;

  build(): AnimationPayload;
}

// --- TIMELINE BUILDER (Absolute Time/Percentage Steps) ---
export interface TimelineBuilder {
  // Accepts either absolute ms (1500) or percentage ('50%')
  at(
    time: TimeMs | `${number}%`, 
    states: BuilderStateInput, 
    transition?: Transition
  ): this;

  // Optional if absolute times are used; required if only using percentages.
  // If omitted, the engine infers duration from the highest absolute time step.
  duration(ms: TimeMs): this;

  loop(mode: 'forward' | 'bounce' | 'once'): this;
  
  // Distribution
  phase(startMs: TimeMs, endMs: TimeMs): this; 

  build(): AnimationPayload;
}

// --- SCENE BUILDER (Composition) ---
export interface SceneBuilder {
  // Binder et færdigt payload til en specifik FixtureGroup under en samlet scene-clock
  track(group: FixtureGroup, payload: AnimationPayload): this;

  duration(ms: TimeMs): this;
  loop(mode: 'forward' | 'once'): this;
  
  // Afspilles typisk af din Engine, returnerer ikke et direkte FixtureGroup payload
}