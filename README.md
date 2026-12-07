# dotfiles

Public, portable development and agent configuration managed with chezmoi.

## Install

```bash
git clone https://github.com/mclark/dotfiles.git ~/.local/share/chezmoi
sh ~/.local/share/chezmoi/install.sh
```

The idempotent bootstrap installs Homebrew (macOS) or the Arch packages, installs
chezmoi (standalone in `~/.local/bin` on Linux), applies the dotfiles, and sets
Zsh as the login shell. On macOS, pass `--upgrade` to also upgrade Brewfile
packages.

The source state lives in `home/`, selected by `.chezmoiroot`.

## Packages

- macOS: [`home/dot_Brewfile`](home/dot_Brewfile), applied with
  `brew bundle install --no-upgrade` whenever it changes.
- Arch Linux: [`arch/packages.txt`](arch/packages.txt) (pacman),
  [`arch/aur.txt`](arch/aur.txt) (AUR), and [`arch/npm.txt`](arch/npm.txt)
  (user-local npm under `~/.local`). Run `sh arch/install.sh` to install only
  these. Keep one package per line, without comments.

The Arch installer needs an interactive terminal and sudo. Note that:

- `pacman -Syu --needed` performs a **full system upgrade**; review the
  transaction before confirming.
- Missing AUR packages are cloned into `${XDG_CACHE_HOME:-~/.cache}/dotfiles/aur/` and built
  only after you review the PKGBUILD and type `yes`. Installed AUR packages are
  never upgraded; remove a failed build directory before retrying.
- Other Linux distributions need their packages, including Zsh, installed
  separately.

See [SETUP.md](SETUP.md) for 1Password CLI and SSH agent setup.

## Shell

`chezmoi apply` sets Zsh as the login shell when needed; run `exec zsh -l` or
log in again afterward. Oh My Zsh is a chezmoi external refreshed weekly, with
custom configuration in `~/.config/oh-my-zsh/custom`.

The managed [`.zshrc`](home/dot_zshrc) sets Helix as the editor, adds
`~/.local/bin` and `~/.cargo/bin` to `PATH`, and sources an optional unmanaged
`~/.zshrc.local` for machine-specific settings.

The prompt shows the Jujutsu change ID, local bookmarks, and conflicts, or a
`git-only` marker in Git checkouts not initialized for Jujutsu. It reads with
`--ignore-working-copy`, so rendering never snapshots the working copy.

## Jujutsu

Chezmoi initializes this checkout as a colocated Jujutsu repository and copies a
missing Jujutsu name or email from the Git configuration.

## Agent configuration

Shared instructions in [`.agents/AGENTS.md`](.agents/AGENTS.md) are linked into
each harness, and each skill in [`.agents/skills/`](.agents/skills/) is linked
into `~/.agents/skills`. Pi also gets extensions in
[`home/dot_pi/agent/extensions/`](home/dot_pi/agent/extensions/): a
keep-awake extension that prevents idle sleep while an agent works, plus
unmodified copies of Pi's bundled examples for subagents, questionnaires,
handoff, todos, GitHub issue completion, and footer status. Run `/reload` in
open sessions after applying.

Harness-specific behavior belongs in that harness's configuration package, and
private work behavior in a private overlay. Credentials, sessions, caches, and
generated state remain untracked.
