export enum Blend {
  Absolute = 'absolute',
  Additive = 'additive',
  Subtractive = 'subtractive',
}

export interface Layered {
  // layers
  layer(layer: number): this;
  get layers(): this;
  get flatten(): this;
}