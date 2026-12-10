---
sidebar_position: 4.3
---

# Sign in to an MCP server

In Cosmo Studio 1.1.8 or later, use OAuth to connect an MCP server that supports **HTTP (Streamable HTTP)**. You need the server's endpoint and an account with access. Complete sign-in in a browser on the same machine as the Cosmo backend.

1. Open **Settings → MCP Servers** and add an **HTTP (Streamable HTTP)** server. Enter the endpoint in the server's JSON configuration, replacing the example URL with your own.

    ```json
    {
        "url": "https://mcp.example.com/mcp"
    }
    ```

2. Select **Sign in** on the server's row and approve access in your browser.
3. Return to **MCP Servers** and check the connection status and tool list. Cosmo reconnects and refreshes the tools after sign-in.

If your server requires a registered public OAuth client, register `http://127.0.0.1:47321/mcp/oauth/callback` as the redirect URI with the authorization server. Add the client ID to the server configuration before signing in.

```json
{
    "url": "https://mcp.example.com/mcp",
    "oauth": {
        "clientId": "your-client-id"
    }
}
```

Select **Sign out** on the server's row to clear the saved OAuth grant for that connection.
