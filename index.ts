import type { RemovePrefix } from "type-fest";

export type S = RemovePrefix<"p-per" | "p-via", "p-">;

export const s: S = "via";

export const f = (): void => {
  console.log(`Hello ${s} Bun!`);
};
