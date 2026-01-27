# CarbonConstruct MCP Server - Windows Setup

## Your Configuration File

Copy this EXACT content into your Claude Desktop config file:
```json
{
  "mcpServers": {
    "carbonconstruct": {
      "command": "node",
      "args": ["C:\\Users\\Steven\\CARBONCONSTRUCT_TECH\\_Projects\\carbonconstruct-mcp-server\\build\\index.js"]
    }
  }
}
```

## Where to Put This Config

1. Press `Windows + R` to open Run dialog
2. Type: `%APPDATA%\Claude`
3. Press Enter
4. If the folder doesn't exist, create it
5. Create/edit a file named: `claude_desktop_config.json`
6. Paste the JSON content above
7. Save the file

## Alternative Path Method

Or paste this in File Explorer address bar:
```
%APPDATA%\Claude
```

## After Saving the Config

1. **Completely close** Claude Desktop (check system tray)
2. **Restart** Claude Desktop
3. Look for the 🔨 hammer icon in the text input area
4. Click it - you should see "carbonconstruct" listed
5. Test with: "Calculate embodied carbon for 50m3 of 32MPa concrete"

## If It Doesn't Work

Check these:

1. **Config file location**: Must be at `C:\Users\Steven\AppData\Roaming\Claude\claude_desktop_config.json`
2. **JSON syntax**: No trailing commas, use double quotes, proper brackets
3. **Path format**: Must use double backslashes `\\` 
4. **File exists**: Verify `C:\Users\Steven\CARBONCONSTRUCT_TECH\_Projects\carbonconstruct-mcp-server\build\index.js` exists
5. **Node.js in PATH**: Open Command Prompt, type `node --version` - should show v20.19.5

## Quick Test Commands

Open PowerShell in your carbonconstruct-mcp-server folder:
```powershell
# Verify build exists
dir build\index.js

# Test Node.js can find it
node build\index.js
```

If the last command hangs (doesn't error), that's GOOD - it means the server is waiting for MCP protocol messages.

Press `Ctrl+C` to stop it.

## Success Indicators

✅ 🔨 icon appears in Claude Desktop  
✅ "carbonconstruct" shows in the MCP servers list  
✅ You can ask carbon calculation questions  
✅ Claude responds with detailed carbon data and EPD references  

## Still Not Working?

Check Claude Desktop logs:
- Windows: `%APPDATA%\Claude\logs`
- Look for error messages mentioning "carbonconstruct"
