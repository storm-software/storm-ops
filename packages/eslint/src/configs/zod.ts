import { GLOB_SRC } from "@storm-software/package-constants/globs";
import type { OptionsOverrides, TypedFlatConfigItem } from "../types";
import { interopDefault } from "../utils/helpers";

/**
 * Config for Import-Zod ESLint plugin
 */
export async function zod(
  options: OptionsOverrides = {}
): Promise<TypedFlatConfigItem[]> {
  const { overrides = {} } = options;
  const pluginImportZod = await interopDefault(import("eslint-plugin-import-zod"));

  return [
    {
      name: "storm/zod/rules",
      files: [GLOB_SRC],
      plugins: {
        "import-zod": pluginImportZod
      },
      rules: {
        "import-zod/prefer-zod-namespace": "error"
      },

      ...overrides
    }
  ];
}
