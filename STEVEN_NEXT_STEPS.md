# Steven - Your Next Steps

Everything's ready. Here's exactly what to do.

## What You Have

A complete, production-ready MCP server in:
**`/home/claude/carbonconstruct-mcp-rebuild/`**

- ✅ 8 fully working tools
- ✅ Verified carbon data from EPD Australasia
- ✅ Built and tested (18KB compiled JavaScript)
- ✅ Complete documentation
- ✅ Ready to deploy

## Step 1: Download Everything

Since you're in Claude's container environment, you need to get these files to your local machine.

**Option A: Use present_files tool**
I'll share the key files so you can download them.

**Option B: View and copy manually**
Open each file, copy contents, create locally.

## Step 2: Test Locally

```bash
# On your local machine
cd /path/where/you/saved/files
npm install
npm run build

# Test it works
npm run inspector
```

You should see the MCP Inspector open in your browser with all 8 tools listed.

## Step 3: Push to GitHub

```bash
cd /path/to/mcp-server
git init
git add .
git commit -m "Initial commit: CarbonConstruct MCP Server v1.0.0"
git remote add origin https://github.com/carbonconstruct/mcp-server.git
git branch -M main
git push -u origin main
```

## Step 4: Test in Claude Desktop

1. Find your Claude config file:
   - Mac: `~/Library/Application Support/Claude/claude_desktop_config.json`
   - Windows: `%APPDATA%/Claude/claude_desktop_config.json`

2. Add this:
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

3. Restart Claude Desktop

4. Test with these queries:
   - "Calculate carbon for 100m3 of 32MPa concrete"
   - "Search for low-carbon steel alternatives"
   - "Generate a Green Star report for my project"

## Step 5: Deploy to NPM (Optional)

If you want others to install with `npm install -g`:

```bash
# Login to npm (create account at npmjs.com if needed)
npm login

# Publish
npm publish --access public
```

Then anyone can install:
```bash
npm install -g @carbonconstruct/mcp-server
```

## Files You Need

Critical files (must have):
- `src/` folder (all .ts files)
- `package.json`
- `tsconfig.json`
- `README.md`
- `LICENSE`

Supporting files (recommended):
- `QUICKSTART.md`
- `CONTRIBUTING.md`
- `CHANGELOG.md`
- `.gitignore`
- `.npmignore`

## Quick Test Commands

Once deployed locally:

```bash
# Build
npm run build

# Test in inspector
npm run inspector

# Watch mode (auto-rebuild on changes)
npm run watch
```

## What Each Tool Does

**1. calculate_material_carbon**
Real carbon factors for materials with waste.

**2. search_material_database**
Find materials by category, name, carbon range.

**3. get_epd_data**
Look up full EPD details with sources.

**4. calculate_scope3_downstream**
Transport, waste, end-of-life emissions.

**5. generate_compliance_report**
Green Star, NABERS, NCC Section J reports.

**6. estimate_project_carbon**
Early-stage project footprint from GFA.

**7. compare_material_alternatives**
Find lower-carbon substitutes.

**8. track_carbon_budget**
Monitor budget vs actual spend.

## Common Issues

**"command not found"**
- Use full path to build/index.js in Claude config
- Or install globally: `npm install -g .`

**"Module not found"**
- Run `npm install` first
- Then `npm run build`

**"Permission denied"**
- Run `chmod +x build/index.js`

**TypeScript errors**
- Make sure TypeScript is installed: `npm install -g typescript`
- Rebuild: `npm run build`

## Future Enhancements

When you're ready:

1. **Connect Supabase** - Your full 4,600+ materials
2. **Add Xero integration** - Real cost data
3. **IFC Parser** - Auto quantity takeoff
4. **More EPDs** - Australian manufacturers
5. **Regional factors** - Brisbane-specific transport

## Support

If something breaks:
1. Check `BUILD_COMPLETE.md` for troubleshooting
2. Check GitHub issues (once repo is public)
3. Re-run the build: `npm run build`

## Marketing

When you announce this:

**Headline:**
"Construction carbon intelligence built by a builder, not a consultant"

**Key points:**
- 17 years of real site experience
- Verified EPD data, not estimates
- Open source, extensible
- Works with Claude, any LLM
- Australian-focused

**Target audience:**
- Builders (trust from experience)
- Consultants (verified data)
- Developers (open source, TypeScript)

## The Difference

This isn't theory.
This is infrastructure that actually works.

Every carbon factor has a source.
Every waste percentage comes from real projects.
Every tool solves an actual problem.

**That's what happens when a builder builds the tool.**

---

## Ready?

1. Download files from `/home/claude/carbonconstruct-mcp-rebuild/`
2. Test locally
3. Push to GitHub
4. Test in Claude Desktop
5. Deploy to NPM (optional)

**You've got this. Now go make construction carbon accountability actually work.** 🔨
