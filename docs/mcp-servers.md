# MCP servers

Connect external tools and data sources through the Model Context Protocol (MCP). Before adding a server, get its launch command or endpoint and any authentication details from the server provider.

## Add an MCP server

1. Open **Settings → MCP Servers** and select **Add Server**.
2. Enter a name and select the server's **Transport Type**.
3. In **Configuration (JSON)**, provide a `command` for `stdio` or a `url` for **SSE (Server-Sent Events)** or **HTTP (Streamable HTTP)**. Use the configuration supplied by your server provider.
4. Turn on **Enabled** and select **Add Server**.
5. Check the connection status and tool list. For an HTTP server that requires OAuth, follow [Sign in to an MCP server](./mcp-oauth.md).
