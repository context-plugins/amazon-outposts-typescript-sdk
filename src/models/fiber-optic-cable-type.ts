import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of fiber used to attach the Outpost to the network. */
export const FiberOpticCableType = {
  SingleMode: "SINGLE_MODE",
  MultiMode: "MULTI_MODE",
} as const;
export type FiberOpticCableType =
  | (typeof FiberOpticCableType)[keyof typeof FiberOpticCableType]
  | (string & {});

export const fiberOpticCableTypeSchema: EnumSchema<FiberOpticCableType> =
  s.enumOf<FiberOpticCableType>(FiberOpticCableType);
