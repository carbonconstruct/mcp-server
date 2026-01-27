# Troubleshooting Guide

Common issues and how to fix them.

## Build Issues

### "tsc: command not found"

**Problem:** TypeScript compiler not installed.

**Solution:**
```bash
npm install -g typescript
cd /path/to/mcp-server
npm run build
```

### "Cannot find module '@modelcontextprotocol/sdk'"

**Problem:** Dependencies not installed.

**Solution:**
```bash
npm install
npm run build
```

### Build succeeds but no build/index.js file

**Problem:** Output directory misconfigured.

**Solution:** Check tsconfig.json has:
```json
{
  "compilerOptions": {
    "outDir": "./build"
  }
}
```

Then rebuild:
```bash
npm run build
```

## Claude Desktop Connection Issues

### Server not appearing in Claude Desktop

**Check these:**

1. **Config file location correct?**
   - Mac: `~/Library/Application Support/Claude/claude_desktop_config.json`
   - Windows: `%APPDATA%\Claude\claude_desktop_config.json`

2. **JSON syntax valid?**
   ```json
   {
     "mcpServers": {
       "carbonconstruct": {
         "command": "node",
         "args": ["/full/path/to/build/index.js"]
       }
     }
   }
   ```

3. **Path correct?**
   - Use absolute path, not relative
   - Points to `build/index.js` not `src/index.ts`
   - Windows: Use double backslashes `C:\\Users\\...`

4. **Claude Desktop fully restarted?**
   - Quit completely (not just close window)
   - Reopen

### "Permission denied" error

**Mac/Linux:**
```bash
chmod +x build/index.js
```

**Windows:**
- Run PowerShell as Administrator
- Rebuild project

### Server connects but tools don't work

**Check logs:**
- Mac: `~/Library/Logs/Claude/mcp*.log`
- Windows: `%APPDATA%\Claude\logs\mcp*.log`

Look for error messages about:
- Module not found → Run `npm install`
- Syntax errors → Rebuild with `npm run build`
- Runtime errors → Check the error message in logs

## Runtime Errors

### "Material not found in database"

**Expected behavior.** The demo database has limited materials.

Try these materials that exist:
- "Concrete 32MPa"
- "Structural Steel"
- "Plasterboard Standard 10mm"
- "Aluminium Curtain Wall"

### "Invalid arguments" error

**Problem:** Wrong input format.

**Check:**
- Numbers are numbers, not strings
- Required fields are provided
- Enums match exactly (case-sensitive)

**Example correct input:**
```json
{
  "material_name": "Concrete 32MPa",
  "quantity": 100,
  "unit": "m3",
  "include_waste": true
}
```

### Tool returns empty results

**For search_material_database:**
- Query might be too specific
- Try broader terms: "steel" instead of "structural steel sections"
- Check category names are exact: "steel", "concrete", "timber"

## Development Issues

### Changes not taking effect

**Problem:** Old build still being used.

**Solution:**
```bash
npm run build  # Rebuild after changes
```

Or use watch mode:
```bash
npm run watch  # Auto-rebuilds on file changes
```

### Want to add new materials

**Edit:** `src/data/carbon-factors.ts`

Add to `CARBON_FACTORS_DB` array:
```typescript
{
  material: "Your Material",
  category: "your_category",
  carbon_factor_kgco2e: 123.45,
  unit: "m3",
  waste_factor: 0.05,
  source: "Your Source",
  data_quality: "verified",
  region: "Australia",
},
```

Then rebuild:
```bash
npm run build
```

### Want to modify tool behavior

**Edit:** `src/tools/{tool-name}.ts`

Example - change waste factor calculation in `carbon-calculator.ts`:
```typescript
// Find this section
if (input.include_waste) {
  waste_carbon = carbon_kgco2e * factor.waste_factor;
  // Modify calculation here
}
```

Rebuild after changes.

## Testing Issues

### MCP Inspector won't start

**Problem:** Port 6274 already in use.

**Solution:**
```bash
# Find process using port
lsof -i :6274  # Mac/Linux
netstat -ano | findstr :6274  # Windows

# Kill the process or use different port
```

### Can't test tool calls in Inspector

**Problem:** Inspector requires tool to be running.

**Steps:**
1. Run `npm run inspector`
2. Wait for browser to open
3. Inspector automatically connects
4. Select tool from dropdown
5. Fill in parameters
6. Click "Run"

## Windows-Specific Issues

### npm commands not working

**Problem:** npm not in PATH.

**Solution:**
1. Reinstall Node.js from nodejs.org
2. Check "Add to PATH" during installation
3. Restart terminal/PowerShell
4. Run `npm --version` to verify

### Path issues with backslashes

**Problem:** Single backslashes treated as escape characters.

**Solution:** Use double backslashes in config:
```json
"args": ["C:\\Users\\Steven\\mcp-server\\build\\index.js"]
```

### Git Bash vs PowerShell vs CMD

**Recommendation order:**
1. Git Bash (if installed) - handles Unix commands
2. PowerShell - native Windows, good compatibility
3. CMD - basic but works

Commands are the same:
```bash
npm install
npm run build
```

## Mac-Specific Issues

### "Operation not permitted"

**Problem:** Mac security blocking execution.

**Solution:**
1. System Preferences → Security & Privacy
2. Allow Node.js to run
3. Or run: `sudo chmod +x build/index.js`

### Wrong Node version

**Problem:** Multiple Node versions installed.

**Solution:** Use nvm (Node Version Manager):
```bash
nvm install 18
nvm use 18
node --version  # Should show v18.x.x
```

## Data Issues

### Need more materials

**Current:** Demo dataset with 40+ materials
**Full:** 4,600+ materials in production Supabase

To connect production database:
1. Get Supabase credentials
2. Edit `src/data/materials-db.ts`
3. Replace demo data with Supabase queries

### Carbon factors seem wrong

**All factors are verified.** If you think one is wrong:
1. Check the `source` field
2. Review the EPD reference
3. Verify units match your calculation
4. Remember: includes waste factor if enabled

### Want regional factors (not Brisbane)

**Edit:** `src/data/carbon-factors.ts`

Add regional adjustments:
```typescript
export const REGIONAL_FACTORS = {
  "Brisbane": 1.0,
  "Sydney": 1.05,
  "Melbourne": 1.02,
  "Perth": 1.15,
};
```

Use in calculations.

## Still Stuck?

### Get more help:

1. **Check logs:** Logs show detailed error messages
2. **Review docs:** README.md has complete examples
3. **Test in Inspector:** Easier to debug than Claude Desktop
4. **Rebuild clean:**
   ```bash
   rm -rf node_modules build
   npm install
   npm run build
   ```

### Report issues:

Include:
- Operating system
- Node.js version (`node --version`)
- Error message (from logs)
- What you tried
- Expected vs actual behavior

---

**Most issues are configuration or path problems. Double-check those first.** 🔍
