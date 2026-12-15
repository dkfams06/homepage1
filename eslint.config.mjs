import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // 아이콘 세트는 하나: src/components/ui/icons.ts를 거쳐서만 가져온다.
  {
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/components/ui/icons.ts"],
    rules: {
      "no-restricted-imports": ["error", {
        patterns: [{ group: ["react-icons", "react-icons/*"], message: "Import icons from @/components/ui/icons." }],
      }],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "playwright-report/**",
    "test-results/**",
  ]),
]);

export default eslintConfig;
