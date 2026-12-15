import type { OptionsCSpell, TypedFlatConfigItem } from "../types";
import { joinPaths } from "../utils/correct-paths";
import { findWorkspaceRoot } from "../utils/find-workspace-root";
import { interopDefault } from "../utils/helpers";

/**
 * Config for CSpell spell checking
 */
export async function cspell(
  options: OptionsCSpell = {}
): Promise<TypedFlatConfigItem[]> {
  const { configFile = "./.vscode/cspell.json", overrides = {} } = options;
  const cspellConfig = await interopDefault(
    import("@cspell/eslint-plugin/recommended")
  );

  return [
    {
      name: "storm/cspell/rules",
      ...cspellConfig,
      rules: {
        ...cspellConfig.rules,

        "@cspell/spellchecker": [
          "warn",
          {
            configFile: joinPaths(findWorkspaceRoot(), configFile),
            // Suggestions run a dictionary search for every unknown word on
            // every lint, which dominates the rule's cost in editors.
            generateSuggestions: false,
            numSuggestions: 10,
            autoFix: true
          }
        ],

        ...overrides
      }
    }
  ];
}
