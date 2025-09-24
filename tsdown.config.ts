import { defineConfig } from 'tsdown'

export default defineConfig({
  entry: ['./index.ts'],
  dts: { resolve: ['type-fest'] }
  // These also fail
  // dts: { tsgo: true, resolve: ['type-fest'] }
  // dts: { oxc: true, resolve: ['type-fest'] }
})