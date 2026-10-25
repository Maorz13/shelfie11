import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  {
    rules: { "@next/next/no-img-element": "off" }, // mock photos are plain <img> on purpose
  },
  globalIgnores([
    // The design system's own files (shadcn/ui) — vendored, not the team's code.
    "components/ui/**",
    "hooks/use-mobile.ts",
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
