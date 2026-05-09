import type { FixtureAttributeType, FixtureAttributeMap } from "../fixture/attribute";

export type TimeMs = number;
export type Normalized = number; // 0.0 til 1.0
export type Transition = 'snap' | 'fade';
export type Direction = 'forward' | 'backward' | 'bounce' | 'random';

// Master Clock Context (Løser BPM time-warp problemet)
export interface RenderContext {
  readonly timeMs: number; // Absolut tid siden engine start
  readonly beat: number;   // Akkumulerede musikalske beats
  readonly bpm: number;    // Nuværende BPM
}

// Det standardiserede output fra ALLE effekter
export interface AnimationPayload {
  readonly affectedAttributes: FixtureAttributeType[]; // Auto-genereret af builderen
  readonly animatorId: string;
  readonly isAbsolute?: boolean; 
  
  // Returnerer nu et fuldt Partial<AttributeState>, der tillader bundne effekter
  evaluate: (ctx: RenderContext, index: number, total: number) => Partial<FixtureAttributeMap>;
}