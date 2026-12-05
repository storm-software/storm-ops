import defu from "defu";
import type { OptionsNx, TypedFlatConfigItem } from "../types";
import { interopDefault } from "../utils/helpers";

/**
 * Config for Nx monorepos
 */
export async function nx(
  options: OptionsNx = {}
): Promise<TypedFlatConfigItem[]> {
  const {
    depsCheck = false,
    depsCheckSeverity = "error",
    moduleBoundaries,
    ignoredDependencies = [],
    ignoredFiles = [],
    checkObsoleteDependencies = true
  } = options;
  const pluginNx = await interopDefault(import("@nx/eslint-plugin/nx"));

  return [
    {
      name: "storm/nx/setup",
      plugins: {
        "@nx": pluginNx
      }
    },
    {
      name: "storm/nx/schema",
      files: ["**/executors/**/schema.json", "**/generators/**/schema.json"],
      rules: {
        "@nx/valid-schema-description": "error"
      }
    },
    {
      name: "storm/nx/dependency-check",
      files: ["**/package.json"],
      rules:
        depsCheck !== false
          ? {
              "@nx/dependency-checks": [
                depsCheckSeverity,
                defu(depsCheck, {
                  buildTargets: ["tsc", "build-base", "build"],
                  ignoredDependencies,
                  ignoredFiles,
                  checkMissingDependencies: true,
                  checkObsoleteDependencies,
                  checkVersionMismatches: true,
                  includeTransitiveDependencies: false,
                  useLocalPathsForWorkspaceDependencies: true
                })
              ]
            }
          : {}
    },
    {
      name: "storm/nx/module-boundaries",
      files: ["**/nx.json", "**/*.ts", "**/*.tsx", "**/*.js", "**/*.jsx"],
      rules:
        moduleBoundaries !== false
          ? {
              "@nx/enforce-module-boundaries": [
                "error",
                defu(moduleBoundaries ?? {}, {
                  enforceBuildableLibDependency: false,
                  checkDynamicDependenciesExceptions: [".*"],
                  allow: [],
                  depConstraints: [
                    {
                      sourceTag: "*",
                      onlyDependOnLibsWithTags: ["*"]
                    }
                  ]
                })
              ]
            }
          : {}
    }
  ];
}
