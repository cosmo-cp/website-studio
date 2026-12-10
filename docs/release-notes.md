---
sidebar_position: 7
---

# Release notes

Changes are grouped by version below. For downloads and the complete release history, see [GitHub Releases](https://github.com/cosmo-cp/cosmo-studio/releases).

## Release 1.1.8

- **Workspace file previews.** Open text and code files in desktop chat, browse workspace folders in full screen, and inspect Git changes. Review saved diffs for files a coding agent changed during a turn. [Preview files and review changes](./workspaces.md#preview-files-and-review-git-changes).
- **MCP sign-in.** Sign in to HTTP MCP servers with OAuth and check connection status from Settings. [Connect an MCP server](./mcp-oauth.md).
- **Task creation.** Choose a workspace or enter a folder path, then select a model or agent. The form keeps your entries if creation fails. [Run a background task](./tasks.md).
- **Fixes.** Stopping a desktop chat stream now stops the backend run, pinned chats sit above date groups, and generation waits for providers to load. Coding agents can retry startup when an MCP server fails to initialize.
- [Download 1.1.8](/download) or [read the announcement](/blog/release-1-1-8).

---

## Release 1.1.7

- **Local workspaces.** Register folders for chats, coding agents, and tasks. Set an agent's default workspace and choose whether to allow concurrent sessions. [Add a workspace](./workspaces.md#add-a-workspace).
- **Experimental background tasks.** Run tasks with a model or agent, track their progress, and review execution notes. Enable **Tasks** from **Experimental** in the user menu.
- **Guardrails, skills, and personas.** Configure chat safeguards, reuse local skills, and customize personas with model, tool, and web search preferences.
- **Experimental Amazon Bedrock support.** Connect with a Bedrock API key and an AWS region where your account has model access.
- **Setup and navigation.** This release updates the layout, sidebar, and Settings, and improves first-time profile and provider setup.
- [Download 1.1.7 from GitHub](https://github.com/cosmo-cp/cosmo-studio/releases/tag/v1.1.7) or [read the announcement](/blog/release-1-1-7).

---

## Release 1.1.6

- **More model providers**: Connect Together AI, Fireworks AI, and Baseten to use their models in Cosmo Studio.
- **Release details**: [Read the announcement](/blog/release-1-1-6)

---

## Release 1.1.5

- **Per-Chat Streaming Lifecycle**: Chat streaming now runs on isolated per-chat sessions that persist across navigation. Switch between conversations or browse pages without interrupting active model responses or ACP agent sessions.
- **Models.dev SDK Integration**: Upgraded model discovery to use the official `@opencode-ai/models` SDK with bundled snapshot fallback support, ensuring provider catalogs and capabilities remain accessible offline or during degraded network conditions.
- **ACP Runtime & Process Isolation**: ACP agent requests now run under isolated subprocess leases per conversation with automatic termination after 5 minutes of inactivity. Registry `npx` agents use an on-demand verified Node runtime.
- **Release details**: [Read the announcement](/blog/release-1-1-5)

---

## Release 1.1.4

- **ACP Agents**: Install supported agents from the ACP registry, test agent connections, and use agents in chat with a selected workspace.
- **Settings and Chat**: Organized agent and feature configuration under Settings and refactored chat history and state handling.
- **Release documentation**: [ACP agent usage](./features.md#agent-client-protocol-acp-)
- **Release details**: [Read the announcement](/blog/release-1-1-4)

---

## Release 1.1.2

- **Personas**: Custom tailored AI experiences.
- **MCP Support**: Model Context Protocol integration.
- **Commands**: Quickly navigate through frequently used prompts and actions.
- **Expanded Providers**: Support for xAI, Groq, Mistral, Moonshot, DeepSeek, Perplexity, Cohere, LMStudio, HuggingFace.
- **Enhanced UX**: Thinking model indicator, name labels, stop streaming, and token usage tracker.
- **Bug Fixes**: Improved encryption fallbacks and local chat history updates.
- **Release details**: [Read the announcement](/blog/release-1-1-2)

---

## Release 1.0.1

- Multi-Provider Support: Connect to and switch between different AI model providers.
- Chat Interface: A clean and modern chat interface for interacting with AI models.
- Chat History: Your conversations are saved locally, so you can easily pick up where you left off.
- Markdown Rendering: Messages are rendered with Markdown support, including code blocks and other formatting.
- Multimodal Input: Support for multimodal input, such as images.
- Provider Management: Easily add, edit, and remove AI model providers.
- Cross-Platform: Works on Windows, macOS, and Linux.

Checkout the release [blog post](/blog/release-1-0-1)
