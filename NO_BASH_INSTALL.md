# No Bash? No Problem! - Manual Installation

If bash doesn't work on your Windows PC, here's the foolproof manual method.

## What You Need

- Node.js 18+ (download from https://nodejs.org/)
- A text editor (Notepad works fine)
- The downloaded files

## Step 1: Extract Files

Download the complete archive (`carbonconstruct-mcp-complete.tar.gz`) or all the files.

Extract to a folder like:
```
C:\carbonconstruct-mcp
```

You should see:
- `src` folder
- `package.json`
- `tsconfig.json`
- README files

## Step 2: Open PowerShell or Command Prompt

**PowerShell (recommended):**
- Press Windows key
- Type "PowerShell"
- Click "Windows PowerShell"

**OR Command Prompt:**
- Press Windows key
- Type "cmd"
- Click "Command Prompt"

## Step 3: Navigate to Folder

Type this (replace with your actual path):
```
cd C:\carbonconstruct-mcp
```

Press Enter.

## Step 4: Install Dependencies

Type:
```
npm install
```

Press Enter and wait. You'll see lots of text scrolling. This is normal.

When it finishes, you should see:
```
added 17 packages
```

**If you see an error:**
- "npm not found" → Install Node.js from nodejs.org
- "Permission denied" → Run PowerShell as Administrator (right-click → Run as Administrator)

## Step 5: Build the Project

Type:
```
npm run build
```

Press Enter.

You should see:
```
> @carbonconstruct/mcp-server@1.0.0 build
> tsc && chmod +x build/index.js
```

**Ignore any "chmod" errors on Windows - that's normal.**

## Step 6: Verify Build

Check that `build\index.js` exists:
```
dir build
```

You should see `index.js` in the list.

## Step 7: Find Claude Config File

Press Windows key + R, type:
```
%APPDATA%\Claude
```

Press Enter. This opens the Claude folder.

Look for `claude_desktop_config.json`.

**If it doesn't exist:**
- Create it with Notepad
- Save as `claude_desktop_config.json` (not .txt!)

## Step 8: Edit Config File

Open `claude_desktop_config.json` in Notepad.

Delete everything and paste this:

```json
{
  "mcpServers": {
    "carbonconstruct": {
      "command": "node",
      "args": ["C:\\carbonconstruct-mcp\\build\\index.js"]
    }
  }
}
```

**CRITICAL:** Replace `C:\\carbonconstruct-mcp` with YOUR actual path.

**MUST use double backslashes:** `\\` not `\`

**Examples:**
- If files are in `C:\Users\Steven\Downloads\carbonconstruct-mcp`
- Config should say: `C:\\Users\\Steven\\Downloads\\carbonconstruct-mcp\\build\\index.js`

Save and close.

## Step 9: Restart Claude Desktop

1. Close Claude Desktop completely (right-click taskbar icon → Quit)
2. Open Claude Desktop again
3. Look for 🔨 icon in bottom-right corner
4. Click it

You should see "carbonconstruct" listed.

## Step 10: Test It

In Claude, type:
```
Calculate the embodied carbon of 100m3 of 32MPa concrete.
```

You should get a detailed response with carbon calculations, sources, and EPD references.

---

## Troubleshooting

### Claude doesn't show the 🔨 icon

**Fix 1:** Check config file location
- Must be in `%APPDATA%\Claude` folder
- Must be named `claude_desktop_config.json`

**Fix 2:** Check config syntax
- Must be valid JSON
- All quotes must be straight quotes `"` not curly quotes
- Check for missing commas or brackets

**Fix 3:** Check path
- Use double backslashes `\\`
- Path must end with `\\build\\index.js`
- Path must exist (check in File Explorer)

### Tool works but gives errors

**Check logs:**
1. Press Windows key + R
2. Type: `%APPDATA%\Claude\logs`
3. Open newest `mcp-server-carbonconstruct.log` file
4. Read error message at bottom

**Common errors:**
- "Cannot find module" → Run `npm install` again
- "Material not found" → Use exact material names from README
- "Invalid arguments" → Check parameter format

### "npm is not recognized"

Node.js not installed properly.

**Fix:**
1. Download from https://nodejs.org/ (LTS version)
2. Run installer
3. Check "Add to PATH" option
4. Restart PowerShell/CMD
5. Test with `npm --version`

### Build works but Claude can't connect

**Check Node.js is in PATH:**
```
node --version
```

Should show version like `v18.19.0` or higher.

If it says "not recognized":
- Reinstall Node.js
- Make sure to check "Add to PATH"
- Restart computer

---

## Alternative Method: Use Git Bash

If you have Git for Windows installed, you can use Git Bash which handles commands better:

1. Right-click in folder
2. Select "Git Bash Here"
3. Run normal commands:
```bash
npm install
npm run build
```

Git Bash understands Unix-style commands better than PowerShell.

---

## Visual Checklist

- [ ] Node.js installed (check with `node --version`)
- [ ] Files extracted to `C:\carbonconstruct-mcp` (or your path)
- [ ] Ran `npm install` successfully
- [ ] Ran `npm run build` successfully
- [ ] File `build\index.js` exists
- [ ] Config file at `%APPDATA%\Claude\claude_desktop_config.json`
- [ ] Config has correct path with `\\` double backslashes
- [ ] Claude Desktop fully restarted
- [ ] 🔨 icon shows in Claude
- [ ] "carbonconstruct" listed when clicking icon
- [ ] Test query works and returns carbon data

---

## Command Reference

All these work in PowerShell, CMD, or Git Bash:

```cmd
# Navigate to folder
cd C:\your\path\here

# Install dependencies
npm install

# Build project
npm run build

# Check Node version
node --version

# Check npm version
npm --version

# List files
dir          (PowerShell/CMD)
ls           (Git Bash)

# Test with inspector
npm run inspector
```

---

## Still Having Issues?

1. Take a screenshot of the error
2. Check `%APPDATA%\Claude\logs` for error details
3. Review TROUBLESHOOTING.md
4. Make sure Node.js version is 18 or higher

**Most common issue:** Wrong path in config file. Double-check it matches where you extracted the files, and uses `\\` double backslashes.

---

**No bash required. Just PowerShell commands. You've got this!** 💪
