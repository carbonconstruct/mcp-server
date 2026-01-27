# Windows Installation Guide

If bash doesn't work properly on your Windows PC, follow these steps.

## Option 1: PowerShell Script

Save this as `install.ps1` and run in PowerShell:

```powershell
# Navigate to the downloaded folder
cd C:\path\to\carbonconstruct-mcp-rebuild

# Install dependencies
npm install

# Build the project
npm run build

# Test it works
npm run inspector
```

## Option 2: Manual Step-by-Step (No Bash Required)

### Step 1: Download Files

Download all files from Claude and extract to a folder like:
```
C:\Users\YourName\carbonconstruct-mcp-rebuild\
```

### Step 2: Install Dependencies

Open PowerShell or Command Prompt:
```cmd
cd C:\Users\YourName\carbonconstruct-mcp-rebuild
npm install
```

Wait for it to finish (downloads ~17 packages).

### Step 3: Build

```cmd
npm run build
```

You should see output like:
```
> @carbonconstruct/mcp-server@1.0.0 build
> tsc && chmod +x build/index.js
```

The `chmod` command might fail on Windows - that's OK, ignore it.

### Step 4: Test

```cmd
npm run inspector
```

This opens your browser at http://localhost:6274 with the MCP Inspector.

You should see all 8 tools listed:
- calculate_material_carbon
- search_material_database
- get_epd_data
- calculate_scope3_downstream
- generate_compliance_report
- estimate_project_carbon
- compare_material_alternatives
- track_carbon_budget

### Step 5: Configure Claude Desktop

Find your config file at:
```
%APPDATA%\Claude\claude_desktop_config.json
```

Or navigate to:
```
C:\Users\YourName\AppData\Roaming\Claude\claude_desktop_config.json
```

Edit it (use Notepad) and add:

```json
{
  "mcpServers": {
    "carbonconstruct": {
      "command": "node",
      "args": ["C:\\Users\\YourName\\carbonconstruct-mcp-rebuild\\build\\index.js"]
    }
  }
}
```

**IMPORTANT:** Use double backslashes `\\` in the path!

### Step 6: Restart Claude Desktop

1. Close Claude Desktop completely
2. Reopen it
3. Click the 🔨 icon in bottom right
4. You should see "carbonconstruct" listed

### Step 7: Test in Claude

Try these queries:

```
Calculate the embodied carbon of 100m3 of 32MPa concrete including waste.
```

```
Search for low-carbon steel alternatives.
```

```
Generate a Green Star compliance report for my project.
```

## Common Windows Issues

### Issue: "npm not found"

**Solution:** Install Node.js from https://nodejs.org/
- Download the LTS version
- Run the installer
- Restart PowerShell/CMD

### Issue: "Permission denied"

**Solution:** Run PowerShell/CMD as Administrator
- Right-click PowerShell
- "Run as Administrator"
- Navigate to folder and try again

### Issue: "tsc not found"

**Solution:** TypeScript not installed globally
```cmd
npm install -g typescript
cd C:\Users\YourName\carbonconstruct-mcp-rebuild
npm run build
```

### Issue: Build works but Claude doesn't connect

**Check these:**

1. Path in config has double backslashes: `C:\\Users\\...`
2. Path points to `build\\index.js` not `src\\index.ts`
3. Node.js is in your PATH (run `node --version` to check)
4. Claude Desktop was fully restarted (not just minimized)

**View logs at:**
```
%APPDATA%\Claude\logs\mcp-server-carbonconstruct.log
```

### Issue: "Cannot find module '@modelcontextprotocol/sdk'"

**Solution:** Dependencies not installed
```cmd
cd C:\Users\YourName\carbonconstruct-mcp-rebuild
npm install
npm run build
```

## Alternative: Use WSL (Windows Subsystem for Linux)

If you have WSL installed:

```bash
# In WSL terminal
cd /mnt/c/Users/YourName/carbonconstruct-mcp-rebuild
npm install
npm run build
npm run inspector
```

Then in Claude config use the Windows path (not WSL path).

## Alternative: Use Git Bash

If you installed Git for Windows, use Git Bash:

```bash
cd /c/Users/YourName/carbonconstruct-mcp-rebuild
npm install
npm run build
```

Git Bash handles Unix commands better than PowerShell.

## File Structure (Windows Paths)

```
C:\Users\YourName\carbonconstruct-mcp-rebuild\
├── src\
│   ├── index.ts
│   ├── data\
│   │   ├── carbon-factors.ts
│   │   └── materials-db.ts
│   └── tools\
│       ├── carbon-calculator.ts
│       ├── material-search.ts
│       ├── epd-lookup.ts
│       ├── scope3-calculator.ts
│       ├── compliance-report.ts
│       ├── project-estimator.ts
│       ├── material-alternatives.ts
│       └── carbon-budget.ts
├── build\                    <- Created by npm run build
│   └── index.js              <- This is what Claude runs
├── node_modules\             <- Created by npm install
├── package.json
├── tsconfig.json
└── README.md
```

## Quick Reference Commands

```cmd
# Install
npm install

# Build
npm run build

# Test
npm run inspector

# Watch mode (auto-rebuild on changes)
npm run watch

# Check Node version
node --version

# Check npm version
npm --version
```

## What If Nothing Works?

**Contact Options:**
1. GitHub Issues (once repo is public)
2. Re-run in Claude with error messages
3. Use the MCP Inspector to debug

**What to check:**
- Node.js version 18 or higher
- npm is working (`npm --version`)
- Files extracted correctly (check for src/ folder)
- No typos in Claude config file
- Windows Defender isn't blocking Node.js

## Success = You See This

**In MCP Inspector:**
- 8 tools listed
- Can call calculate_material_carbon
- Returns JSON with carbon calculations

**In Claude Desktop:**
- 🔨 icon shows "carbonconstruct"
- Queries about carbon return real data
- No error messages in logs

---

**Windows-specific issues? No worries - we'll make it work.** 💪
