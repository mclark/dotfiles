# Setup Guide

## 1Password CLI

The installer includes `1password-cli` (`op`) via Homebrew on macOS and the AUR
on Arch Linux. Other Linux distributions require a separate installation.

To connect the CLI to the desktop app:

1. Open and unlock 1Password.
2. In **Settings → Developer**, enable **Integrate with 1Password CLI**.
3. Run `op signin` and approve the request in the app.
4. Run `op whoami` to verify access.

Account credentials and secrets are not stored in this repository.

See the [1Password CLI documentation](https://developer.1password.com/docs/cli/get-started/).

## 1Password SSH Agent

After installing 1Password (from the Brewfile on macOS or `arch/aur.txt` on Arch), configure it as your SSH agent for Git authentication.

### Prerequisites

Before setting up the SSH agent, ensure:

1. **SSH key in 1Password vault** - Your GitHub SSH private key is stored in 1Password (not just on disk)
2. **SSH Agent enabled** - In 1Password Settings → Developer, toggle "SSH Agent" to ON
3. **Key configured for SSH** - Your SSH key item in 1Password is marked as usable for SSH (usually automatic)

### Configuration

Create or edit `~/.ssh/config`:

```
Host github.com
   IdentityAgent "~/Library/Group Containers/2BUA8C4S2C.com.1password/t/agent.sock"
```

On Linux, use this socket instead:

```sshconfig
Host github.com
   IdentityAgent "~/.1password/agent.sock"
```

This configures GitHub to use 1Password's SSH agent socket for authentication.

### Verification

After setup, Git operations (clone, pull, push) should prompt for fingerprint authentication via 1Password rather than passphrase.

### Official Documentation

- [1Password SSH Agent Overview](https://developer.1password.com/docs/ssh/)
- [1Password SSH Agent for Git](https://developer.1password.com/docs/ssh/git-commit-signing)
- [macOS Setup Guide](https://developer.1password.com/docs/ssh/agent/setup#macos)

### Notes

- Prerequisites must be completed in 1Password before `~/.ssh/config` setup will work
- This configuration is kept private in `~/.ssh/config` and not version-controlled
- 1Password must be running for Git operations to succeed
- The 1Password app is installed via `brew bundle` on macOS or the AUR on Arch
- On new machines: install 1Password, restore SSH keys from 1Password backup, enable SSH Agent, then set up `~/.ssh/config`
