// กฎ lint ของ WasteTrack (D09) · quality gate: ไม่มี error และ warning
import js from "@eslint/js";
import tseslint from "typescript-eslint";

export default tseslint.config(
  { ignores: ["node_modules/", "docs/"] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["supabase/functions/**/*.ts"],
    rules: {
      complexity: ["error", 10],
      "max-lines-per-function": ["warn", { max: 60, skipComments: true }],
      eqeqeq: "error",
      "no-console": "warn",
      "@typescript-eslint/no-explicit-any": "error",
    },
  },
  {
    files: ["**/*.test.ts"],
    rules: { "@typescript-eslint/no-non-null-assertion": "off" },
  },
);
