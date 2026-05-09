import type { WaveformBuilder, ChaseBuilder, TimelineBuilder, SceneBuilder } from "./fx-builder";
import type { TimeMs } from "./core";

export interface FXFactory {
  // --- Waveforms (Continuous Math) ---
  sine(): WaveformBuilder;
  triangle(): WaveformBuilder;
  rampUp(): WaveformBuilder;
  rampDown(): WaveformBuilder;
  pulse(): WaveformBuilder;
  random(): WaveformBuilder;
  noise(): WaveformBuilder;

  // --- Discrete / Stepped ---
  
  /**
   * Opretter en BPM-baseret chase.
   * Auto-detekterer attributter ud fra de steps du tilføjer.
   * @example FX.chase().step([Color.RED, Intensity.MAX]).step(Color.BLUE)
   */
  chase(): ChaseBuilder;

  /**
   * Opretter en absolut tidslinje baseret på procenter og duration.
   * @example FX.timeline().at(0, Movement.HOME).at(100, Movement.UP)
   */
  timeline(): TimelineBuilder;

  // --- Interactive / Live ---
  
  /**
   * En "One-Shot" enveloper, perfekt til flash/bump knapper.
   */
  envelope(attack: TimeMs, sustain: TimeMs, release: TimeMs): WaveformBuilder;

  // --- Composition ---
  
  /**
   * En master-container til at synkronisere flere forskellige tracks.
   */
  scene(): SceneBuilder;
}

export declare const FX: FXFactory;