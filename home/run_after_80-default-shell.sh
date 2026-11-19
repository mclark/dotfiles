#!/bin/sh
set -eu

user="$(id -un)"
case "$(uname -s)" in
  Darwin)
    current_shell="$(dscl . -read "/Users/$user" UserShell | awk '{print $2}')"
    ;;
  Linux)
    current_shell="$(getent passwd "$user" | cut -d: -f7)"
    ;;
  *)
    exit 0
    ;;
esac

if ! zsh_path="$(command -v zsh)"; then
  printf 'Install Zsh with your system package manager, then rerun chezmoi apply.\n' >&2
  exit 1
fi

# Consult the account database, not $SHELL, which may be stale until next login.
# /bin and /usr/bin can refer to the same executable on Linux.
if [ "$current_shell" = "$zsh_path" ] || [ "$current_shell" -ef "$zsh_path" ]; then
  exit 0
fi

printf 'Setting your login shell to %s (authentication may be required).\n' "$zsh_path"
if ! chsh -s "$zsh_path"; then
  printf 'Could not change your login shell. Run: chsh -s %s\n' "$zsh_path" >&2
  exit 1
fi
printf 'Log out and back in to start using Zsh, or run: exec zsh -l\n'
