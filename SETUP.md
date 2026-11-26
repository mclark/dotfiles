# Setup Guide

The 1Password app and CLI are installed from the Brewfile on macOS and
`arch/aur.txt` on Arch Linux. Credentials and secrets are not stored in this
repository.

## 1Password CLI

1. Open and unlock 1Password.
2. In **Settings → Developer**, enable **Integrate with 1Password CLI**.
3. Run `op signin` and approve the request in the app.
4. Run `op whoami` to verify access.

See the [1Password CLI documentation](https://developer.1password.com/docs/cli/get-started/).

## 1Password SSH agent

1. Store your GitHub SSH key in a 1Password vault.
2. In **Settings → Developer**, enable **SSH Agent**.
3. Point GitHub at the agent socket in the unmanaged `~/.ssh/config`:

   ```sshconfig
   Host github.com
      # macOS
      IdentityAgent "~/Library/Group Containers/2BUA8C4S2C.com.1password/t/agent.sock"
      # Linux
      # IdentityAgent "~/.1password/agent.sock"
   ```

Git operations then prompt for approval through 1Password, which must be
running. See the [1Password SSH agent documentation](https://developer.1password.com/docs/ssh/).
