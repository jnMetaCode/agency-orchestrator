#!/usr/bin/env bash
#
# setup.sh -- Register the Floo remote MCP server with your MCP client.
#
# Usage:
#   ./integrations/floo/setup.sh

set -euo pipefail

echo "Floo Integration Setup"
echo "======================"
echo ""

# Floo's MCP server is remote (Streamable HTTP); there is nothing to install.
# Authentication is a Bearer header carrying your Floo API key, read from
# the FLOO_KEY environment variable.

if [ -z "${FLOO_KEY:-}" ]; then
  echo "FLOO_KEY is not set."
  echo ""
  echo "Set it to your Floo API key before connecting:"
  echo ""
  echo '  export FLOO_KEY="your-floo-api-key"'
  echo ""
else
  echo "Found FLOO_KEY in the environment."
  echo ""
fi

# Check if an MCP client config exists in common locations
CONFIG_FOUND=false

if [ -f "$HOME/.config/claude/mcp.json" ]; then
  echo "Found MCP config at ~/.config/claude/mcp.json"
  CONFIG_FOUND=true
fi

if [ -f "$HOME/.cursor/mcp.json" ]; then
  echo "Found MCP config at ~/.cursor/mcp.json"
  CONFIG_FOUND=true
fi

if [ -f ".mcp.json" ]; then
  echo "Found MCP config at .mcp.json"
  CONFIG_FOUND=true
fi

if [ "$CONFIG_FOUND" = false ]; then
  echo "No MCP client config found."
  echo ""
fi

echo "Add the Floo server to your MCP client config:"
echo ""
echo '  {'
echo '    "mcpServers": {'
echo '      "floo": {'
echo '        "type": "http",'
echo '        "url": "https://api.getfloo.com/mcp",'
echo '        "headers": {'
echo '          "Authorization": "Bearer ${FLOO_KEY}"'
echo '        }'
echo '      }'
echo '    }'
echo '  }'

echo ""
echo "Next steps:"
echo "  1. Set FLOO_KEY to your Floo API key"
echo "  2. Add the floo server to your MCP client config (above)"
echo "  3. Add a Floo Integration section to any agent prompt"
echo "     (see integrations/floo/README.md for the pattern)"
echo "  Docs: https://getfloo.com/docs/guides/mcp"
