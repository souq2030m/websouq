import { defineConfig } from "eslint/config";
import next from "eslint-config-next";

export default defineConfig([
  {
    ignores: [".next/**", "scripts/**", "out/**", "node_modules/**"],
  },
  {
    extends: [...next],
  },
]);
