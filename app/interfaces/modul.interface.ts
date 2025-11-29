import type { iContext } from "../bot/context";

export interface iModule {
  name: string
  handler(ctx: iContext): void
  description?: string
}