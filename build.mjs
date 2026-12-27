// Run with Node 22 and esbuild installed locally. Paseo loads the generated
// index.client.tsx as one entry and resolves only host-provided dependencies.
import { build } from "esbuild";
await build({
  entryPoints: ["entry.tsx"],
  outfile: "index.client.tsx",
  bundle: true,
  packages: "external",
  format: "esm",
  platform: "neutral",
  target: "es2022",
  jsx: "automatic",
  banner: { js: "// Generated from entry.tsx with node build.mjs. See LICENSE and markdown-LICENSE." }
});
