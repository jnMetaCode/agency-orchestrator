# Floo Integration

> Give any agent a place to ship and run production web apps using the Model Context Protocol (MCP).

## What It Does

Agents in The Agency can design and write an application, but by default they have nowhere to run it. Floo is a platform agents plug into to ship and run applications through an API. Connecting the Floo MCP server gives an agent 40 tools to:

- **Ship apps**: Create and deploy production web apps from the agent session
- **Run data**: Managed Postgres, file storage, and secrets/env configuration
- **Handle people and agents**: Sign-in (auth) for the app's users
- **Automate**: Scheduled jobs (cron) and production logs

Floo - build and run production web apps with your agent: hosting, Postgres, auth, scheduled jobs and storage, managed through MCP.

Docs: https://getfloo.com/docs/guides/mcp

## Setup

Floo's MCP server is remote, so there is nothing to install. You need a Floo API key, exposed to your MCP client as the `FLOO_KEY` environment variable:

```bash
export FLOO_KEY="your-floo-api-key"
```

Add the server to your MCP client config (Claude Code, Cursor, etc.):

```json
{
  "mcpServers": {
    "floo": {
      "type": "http",
      "url": "https://api.getfloo.com/mcp",
      "headers": {
        "Authorization": "Bearer ${FLOO_KEY}"
      }
    }
  }
}
```

The server uses Streamable HTTP transport and also accepts OAuth sign-in where the client supports it. Run [setup.sh](setup.sh) to check your environment and print this config:

```bash
./integrations/floo/setup.sh
```

For Claude Code, you can register the server directly:

```bash
claude mcp add --transport http floo https://api.getfloo.com/mcp \
  --header "Authorization: Bearer $FLOO_KEY"
```

## How to Add Floo to Any Agent

To let an existing agent ship its work, add a **Floo Integration** section to the agent's prompt. This section instructs the agent to use the Floo MCP tools at key moments.

### The Pattern

```markdown
## Floo Integration

When you produce a deliverable that is a web application:
- Create or update the app on Floo and deploy it
- Use Floo's managed Postgres for data the app needs to persist
- Configure required secrets and environment variables on Floo, never in code
- Use Floo auth for sign-in instead of building your own

When the app needs recurring work:
- Register a Floo scheduled job rather than asking the user to run anything

When something fails in production:
- Read the app's Floo logs first and report what they show
```

### What the Agent Does With This

The LLM will use the Floo MCP tools automatically when given these instructions: creating and deploying apps, provisioning databases and storage, setting env vars and secrets, scheduling jobs, and reading logs.

No code changes to the agent files. No deploy scripts to write. The MCP tools handle everything.

## Tips

- **Keep the key out of the repo**: Reference `FLOO_KEY` from the environment in every config example; never paste a real key into a committed file.
- **One app per deliverable**: Give each shipped app its own Floo app so deploys, logs, and env stay separate.
- **Check logs before guessing**: When a deployed app misbehaves, the Floo logs are the fastest route to the actual error.
