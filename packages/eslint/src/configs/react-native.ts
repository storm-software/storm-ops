import type { OptionsOverrides, TypedFlatConfigItem } from "../types";
import { interopDefault } from "../utils/helpers";

/**
 * Config for React Native projects.
 */
export async function reactNative(
  options: OptionsOverrides = {}
): Promise<TypedFlatConfigItem[]> {
  const { overrides = {} } = options;
  const plugin = await interopDefault(import("eslint-plugin-react-native"));

  return [
    {
      name: "storm/react-native/rules",
      plugins: { "react-native": plugin },
      rules: {
        ...plugin.configs.all.rules,

        ...overrides
      }
    }
  ];
}
