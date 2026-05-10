import type { AnimationPayload } from "../../animations/core";
import type { AttributePayload, FixtureAttributeMap, FixtureAttributeType } from "./core";
import type { Blend } from "../layering";

export interface FixtureAttributeConsumer {
  get<T extends FixtureAttributeType>(attribute: T): Array<FixtureAttributeMap[T]>;
  get(): Array<FixtureAttributeMap>;

  add<T extends FixtureAttributeType>(attribute: AttributePayload<T>): this;
  set<T extends FixtureAttributeType>(attribute: AttributePayload<T>, mode?: Blend): this;
  subtract<T extends FixtureAttributeType>(attribute: AttributePayload<T>): this;
  clear(attribute?: FixtureAttributeType): this;
  
  transform(f: (attributes: FixtureAttributeMap) => FixtureAttributeMap): this;
  animate(animation: AnimationPayload, mode?: Blend): this;

}