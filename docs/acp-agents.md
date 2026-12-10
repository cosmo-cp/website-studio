# ACP agents

Cosmo Studio can launch local agents that implement the [Agent Client Protocol (ACP)](https://agentclientprotocol.com/). An ACP agent runs as a local process and receives a workspace directory for its session. Cosmo streams the agent's response into chat.

## Install an agent

1. Open **Settings** and choose **Agents**.
2. Select **Registry**. Cosmo loads the public ACP registry when the dialog opens.
3. Search by agent name, description, or registry ID. Select **Refresh** to reload the registry.
4. Review the distribution type and version. Select **Install** for an entry marked `npx` or `uvx`.
5. After installation, use **Test connection** to check whether Cosmo can initialize an ACP session.

Entries marked **Manual** (such as binary distributions) cannot be installed from the registry dialog in this version. The Settings screen can edit existing agent records, but does not currently provide a custom-agent creation form. Installable registry entries are the setup path exposed in this UI.

## Configure and enable an agent

In **Settings → Agents**, use the **On** switch to enable an agent. Disabled agents cannot be started from chat. Use the edit button to review or change the agent's name, command, arguments, default workspace, and authentication method ID.

Arguments must be a JSON array of strings, for example:

```json
["--stdio"]
```

To replace environment values, enter a JSON object of strings, for example:

```json
{ "API_TOKEN": "replace-with-your-token" }
```

Leave the replacement environment field blank to keep the stored values. Cosmo stores agent environment values in the backend and shows variable names in the management screen, not their values. Only configure agents you trust.

**Test connection** starts an ACP session and reports whether initialization succeeds. If it fails, check the command and arguments, required runtime, authentication setup, and workspace.

## Use an agent in chat

1. Open a chat and switch the composer runtime from **Model** to **Agent**.
2. Choose an enabled agent from the agent selector.
3. Choose a [workspace](./workspaces.md) in the composer or use the agent's configured default workspace.
4. Enter a prompt and send it.

## Manage and troubleshoot agents

- **Test connection** checks whether Cosmo can initialize an ACP session.
- **On** enables or disables the agent for chat.
- **Edit** changes the command, arguments, workspace, authentication method ID, description, or replacement environment values.
- **Delete** removes the agent definition from Cosmo. It does not uninstall its package or executable.

| Problem                            | What to check                                                                                              |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Agent is missing from the selector | Confirm it is enabled in **Settings → Agents** and reload the chat if needed.                              |
| Chat asks for a workspace path     | Choose a workspace in the composer or set a default workspace in the agent's edit dialog.                  |
| Registry entry shows **Manual**    | That distribution type cannot be installed from this dialog in this version.                               |
| Test connection fails              | Confirm the command is available to Cosmo, review arguments and authentication, and try a valid workspace. |
| Agent cannot access project files  | Check the workspace path and local user permissions.                                                       |

ACP agents execute locally with access to the configured workspace and permissions granted by their runtime. Isolated subprocess leases are maintained per conversation and automatically cleaned up after five minutes of inactivity. Registry `npx` agents run using a shared on-demand Node runtime verified against pinned checksums. Review an agent's source and requirements before installing or running it.
