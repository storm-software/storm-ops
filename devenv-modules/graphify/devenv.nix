{ config, pkgs, ... }:
let
  graphifyOutput = "${config.devenv.root}/graphify-out";
  graphifyGraph = "${graphifyOutput}/graph.json";
in
{
  # Graphify is installed in uv's isolated tool environment. This avoids adding
  # its Python dependency graph to every repository that imports this module.
  packages = [
    pkgs.uv
    pkgs.flock
  ];

  scripts = {
    graphify-build.exec = ''
      uv tool run --from graphifyy graphify update "${config.devenv.root}"
      # An unchanged graph is left untouched; mark it checked so the shell
      # hook below does not rebuild on every entry.
      touch "${graphifyGraph}"
    '';

    graphify-query.exec = ''
      uv tool run --from graphifyy graphify query "$@" --graph "${graphifyGraph}"
    '';
  };

  # A first shell entry creates the repository-local graph. Later entries
  # refresh it in the background once it is a day old: a warm update takes
  # minutes on large repositories, and the MCP server hot-reloads graph.json.
  # The lock keeps concurrent shells from starting overlapping rebuilds.
  enterShell = ''
    if [ ! -f "${graphifyGraph}" ]; then
      echo "Building Graphify knowledge graph cache at ${graphifyOutput}"
      graphify-build
    elif [ -n "$(find "${graphifyGraph}" -mmin +1440)" ]; then
      nohup flock -n "${graphifyOutput}/.build.lock" graphify-build \
        </dev/null >"${graphifyOutput}/build.log" 2>&1 &
    fi
  '';
}
