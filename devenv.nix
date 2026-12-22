{pkgs, ...}: {
  packages = with pkgs; [superhtml git vtsls];

  scripts.dev = {
    packages = [pkgs.live-server];
    exec = ''
      live-server --host 127.0.0.1 --port "''${PORT:-8081}" --open "$@" -- "$DEVENV_ROOT/docs"
    '';
  };

  git-hooks.hooks = {
    check-added-large-files = {
      enable = true;
      excludes = ["^assets/music/"];
    };
    check-merge-conflicts.enable = true;
    detect-private-keys.enable = true;
    # Patches need their exact whitespace: blank context lines are a single space.
    end-of-file-fixer = {
      enable = true;
      excludes = ["devenv.lock" "\\.patch$"];
    };
    trim-trailing-whitespace = {
      enable = true;
      excludes = ["\\.patch$"];
    };
    check-json.enable = true;
    check-yaml.enable = true;
    alejandra.enable = true;
  };
}
