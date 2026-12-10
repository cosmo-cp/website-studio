---
sidebar_position: 4.2
---

# Run a background task

Use **Tasks** to give a model or coding agent work to run in a local folder and follow its progress. Tasks are experimental and available from Cosmo Studio 1.1.7. These steps use the **Create task** dialog in 1.1.8.

Before you start, connect a [model provider](./getting-started.md#add-your-first-provider) or [install and enable an agent](./features.md#agent-client-protocol-acp-). Have a local folder ready for the task.

1. Open the user menu, choose **Experimental**, and enable **Tasks**.
2. Open **Tasks** and select **New Task**.
3. Enter a **Title** and **Instructions**. Describe what the model or agent should do.
4. Under **Workspace**, select a [saved workspace](./workspaces.md#add-a-workspace) or choose **Enter a folder path** to use another local folder.
5. Under **Run with**, choose **Model** or **Agent** and select the one you want to use.
6. Select **Create task**. If creation fails, your entries stay in the dialog so you can retry.
7. Open the task and select **Run Task**. Follow its status and execution notes in the task details.
