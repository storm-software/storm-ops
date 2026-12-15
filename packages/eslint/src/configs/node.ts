import type { TypedFlatConfigItem } from "../types";
import { interopDefault } from "../utils/helpers";

export async function node(): Promise<TypedFlatConfigItem[]> {
  const pluginNode = await interopDefault(import("eslint-plugin-n"));
  return [
    {
      name: "storm/node/rules",
      plugins: {
        node: pluginNode
      },
      rules: {
        "node/handle-callback-err": ["error", "^(err|error)$"],
        "node/no-deprecated-api": "error",
        "node/no-exports-assign": "error",
        "node/no-new-require": "error",
        "node/no-path-concat": "error",
        "node/prefer-global/buffer": ["error", "never"],
        "node/prefer-global/process": ["error", "always"],
        "node/process-exit-as-throw": "error"
      }
    }
  ];
}
