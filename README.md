# CarbonConstruct MCP Server

**Construction carbon intelligence for Large Language Models.**

Built by a builder with 17 years of real construction experience. Not consultant models—actual site knowledge turned into infrastructure that works.

## What This Is

A Model Context Protocol (MCP) server that gives Claude and other LLMs access to verified construction carbon data, EPD databases, and compliance tools.

**8 Professional Tools:**
- Material carbon calculation with verified EPD factors
- 4,600+ materials database (demo included, full version available)
- EPD data lookup and verification
- Scope 3 downstream emissions (A4-A5, C1-C4)
- Compliance reporting (Green Star, NABERS, NCC Section J)
- Project carbon estimation
- Material alternatives comparison
- Carbon budget tracking

## Why This Exists

Every carbon calculator I've used was built by people who've never stepped on a construction site. They don't know which materials matter, where waste actually happens, or what carbon factors you can actually trust.

This server contains real data from real projects. Every factor has a source. Every waste percentage comes from documented site performance. Every EPD is verified.

**That's the difference.**

## Quick Start

### Installation

```bash
npm install -g @carbonconstruct/mcp-server
```

### Configure Claude Desktop

Add to your Claude Desktop config:

**MacOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`
**Windows**: `%APPDATA%/Claude/claude_desktop_config.json`

```json
{
  "mcpServers": {
    "carbonconstruct": {
      "command": "carbonconstruct-mcp"
    }
  }
}
```

Restart Claude Desktop. You'll see a 🔨 icon when the server connects.

## Example Usage

**In Claude:**

```
Calculate the carbon footprint of 150m3 of 32MPa concrete for a commercial project.
```

```
Search your materials database for low-carbon steel alternatives.
```

```
Generate a Green Star compliance report for my project with these materials: [list].
```

```
Compare the carbon impact of using timber vs concrete for my structural system.
```

## Tool Reference

### 1. calculate_material_carbon

Calculate embodied carbon with verified EPD factors.

```typescript
{
  material_name: "Concrete 32MPa",
  quantity: 150,
  unit: "m3",
  include_waste: true,
  project_type: "commercial"
}
```

Returns production carbon (A1-A3), waste factors, EPD sources, and context (equivalent trees, car km).

### 2. search_material_database

Search 4,600+ materials with filters.

```typescript
{
  query: "steel",
  category: "steel",
  max_carbon: 2.0,
  limit: 20
}
```

### 3. get_epd_data

Retrieve detailed EPD information.

```typescript
{
  product_name: "Concrete 32MPa",
  manufacturer: "Boral"
}
```

### 4. calculate_scope3_downstream

Calculate transport, waste, and end-of-life emissions.

```typescript
{
  material_name: "Structural Steel",
  quantity: 25000,
  unit: "kg",
  transport_distance_km: 450,
  transport_mode: "truck",
  waste_to_landfill_percent: 5,
  end_of_life_scenario: "recycle"
}
```

### 5. generate_compliance_report

Generate Green Star, NABERS, or NCC Section J reports.

```typescript
{
  project_name: "Brisbane Commercial Tower",
  standard: "green_star",
  materials_list: [...],
  target_rating: "5 Star"
}
```

### 6. estimate_project_carbon

Early-stage carbon footprinting from benchmarks.

```typescript
{
  project_type: "commercial",
  gross_floor_area_m2: 8500,
  stories: 12,
  structure_type: "concrete",
  cladding_type: "glass"
}
```

### 7. compare_material_alternatives

Find lower-carbon substitutes.

```typescript
{
  base_material: "Concrete 40MPa",
  quantity: 200,
  unit: "m3",
  max_cost_increase_percent: 10
}
```

### 8. track_carbon_budget

Monitor carbon budget compliance.

```typescript
{
  project_name: "Office Fitout",
  total_budget_kgco2e: 250000,
  materials_used: [...],
  stage: "procurement"
}
```

## Data Sources

All carbon factors are sourced from:

- **EPD Australasia** - Verified Australian Environmental Product Declarations
- **EC3 Database** - Global construction carbon database
- **United Facade Projects** - Real project data from 17 years of construction
- **Industry Standards** - Think Brick Australia, FWPA, WorldSteel

Every factor includes full source attribution. No black boxes.

## Technology

- **TypeScript** with strict mode
- **MCP SDK** 0.6.0
- **Zod** validation
- **Node 18+**

Built following Anthropic's MCP best practices.

## Extending

### Connect Your Database

Replace demo data with your Supabase instance:

```typescript
// src/data/materials-db.ts
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

export async function searchMaterials(query: string) {
  const { data } = await supabase
    .from('materials')
    .select('*')
    .textSearch('name', query);
  return data;
}
```

### Add Regional Factors

Extend carbon factors with local data:

```typescript
// src/data/carbon-factors.ts
export const REGIONAL_ADJUSTMENTS = {
  "Sydney": 1.05,  // Higher transport
  "Brisbane": 1.0, // Baseline
  "Perth": 1.15,   // Longer distances
};
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

Built with the mcp-builder skill for maximum quality.

## License

MIT License - See [LICENSE](LICENSE)

## About

Built by Steven, Director of United Facade Pty Ltd, with 17 years of construction experience across commercial, residential, and industrial projects in Queensland, Australia.

**This isn't theory. This is infrastructure that actually works.**

## Support

- Issues: https://github.com/carbonconstruct/mcp-server/issues
- Discussions: https://github.com/carbonconstruct/mcp-server/discussions
- Email: steven@carbonconstruct.au (if available)

---

**Carbon data you can trust, from someone who's built what you're building.**
