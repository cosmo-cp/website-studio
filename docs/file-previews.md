# File previews and Git changes

Open workspace files alongside your chat and inspect changes in a Git repository. After a coding agent finishes a turn, you can also review saved diffs for files it changed.

## Open the preview

Use Cosmo Studio 1.1.8 or later on desktop. Add the folder as a [workspace](./workspaces.md#add-a-workspace) and select it in chat. To inspect Git changes, use a workspace inside a Git repository.

1. Select a workspace file link in chat to open the read-only preview alongside the conversation. File links in newly saved chats use the workspace associated with that turn.
2. Select **Full screen** in the preview to browse the workspace folder tree. Select a file in the tree to preview it.
3. In **Git changes**, select a staged, unstaged, or untracked file to inspect its changes.

After a coding agent runs in a Git workspace, look below its response for a list of files changed during that turn. Select a file to review the saved diff when available. A deleted file can still have a saved text diff.
