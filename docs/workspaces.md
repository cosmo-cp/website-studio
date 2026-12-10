---
sidebar_position: 4.1
---

# Work with local folders

Register a local folder as a workspace to reuse it across chats, coding agents, and tasks. Workspaces are available in Cosmo Studio 1.1.7 and later.

## Add a workspace

1. Open **Settings → Workspaces** and select **Add Workspace**.
2. Under **Directory Path**, enter the path to an existing folder or select **Browse...** to choose one.
3. Optionally enter a **Display Name**. If you leave it blank, Cosmo uses the folder name.
4. Select **Add Workspace**. The folder appears in the workspace list. A **Ready** status means Cosmo can access it.

Select the workspace in chat or when [creating a task](./tasks.md). If you enable **Allow concurrent sessions** for a workspace, sessions may change the same files at the same time.

## Preview files and review Git changes

Use Cosmo Studio 1.1.8 or later on desktop. Link the folder as a workspace in chat. To inspect Git changes, use a workspace inside a Git repository.

1. Select a workspace file link in chat to open the read-only preview alongside the conversation. File links in newly saved chats use the workspace associated with that turn.
2. Select **Full screen** in the preview to browse the workspace folder tree. Select a file in the tree to preview it.
3. In **Git changes**, select a staged, unstaged, or untracked file to inspect its changes.

After a coding agent runs in a Git workspace, look below its response for a list of files changed during that turn. Select a file to review the saved diff when available. A deleted file can still have a saved text diff.
