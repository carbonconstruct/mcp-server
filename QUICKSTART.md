# Quick Start Guide

Get the CarbonConstruct MCP server running in 5 minutes.

## Prerequisites

- Node.js 18 or higher
- Claude Desktop app
- Basic understanding of construction materials

## Step 1: Install

```bash
npm install -g @carbonconstruct/mcp-server
```

Or from source:

```bash
git clone https://github.com/carbonconstruct/mcp-server.git
cd mcp-server
npm install
npm run build
```

## Step 2: Configure Claude Desktop

Find your config file:

- **MacOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`
- **Windows**: `%APPDATA%/Claude/claude_desktop_config.json`

Add this configuration:

```json
{
  "mcpServers": {
    "carbonconstruct": {
      "command": "carbonconstruct-mcp"
    }
  }
}
```

If installing from source:

```json
{
  "mcpServers": {
    "carbonconstruct": {
      "command": "node",
      "args": ["/full/path/to/mcp-server/build/index.js"]
    }
  }
}
```

## Step 3: Restart Claude Desktop

1. Quit Claude Desktop completely
2. Reopen it
3. Look for the 🔨 hammer icon in the bottom right
4. Click it to see "carbonconstruct" listed

## Step 4: Test It

Try these queries in Claude:

**Basic Calculation:**
```
Calculate the embodied carbon of 100m3 of 32MPa concrete including waste.
```

**Material Search:**
```
Search for low-carbon alternatives to standard structural steel.
```

**Project Estimate:**
```
Estimate the carbon footprint of a 10-story commercial building, 5000m2 GFA, 
concrete structure with glass cladding in Brisbane.
```

**Compliance Report:**
```
Generate a Green Star compliance report for a project using:
- 200m3 of 32MPa concrete
- 15 tonnes of structural steel
- 800m2 of plasterboard
```

## Troubleshooting

### Server not connecting?

Check Claude Desktop logs:

**MacOS**: `~/Library/Logs/Claude/mcp*.log`
**Windows**: `%APPDATA%/Claude/logs/mcp*.log`

### Command not found?

If `carbonconstruct-mcp` isn't found after npm install:

```bash
# Find where npm installed it
npm list -g @carbonconstruct/mcp-server

# Use full path in config
{
  "command": "/full/path/to/carbonconstruct-mcp"
}
```

### TypeScript errors?

Rebuild from source:

```bash
cd mcp-server
npm run build
```

## Next Steps

- Read the full [README](README.md) for all tool documentation
- Review [CONTRIBUTING.md](CONTRIBUTING.md) if you want to extend it
- Check real project examples in the README

## Getting Help

- GitHub Issues: Report bugs and request features
- GitHub Discussions: Ask questions, share use cases

---

**You're ready. Now go calculate some carbon.**
