#!/usr/bin/env node

/**
 * CarbonConstruct MCP Server
 * 
 * Provides construction carbon calculation and compliance tools via MCP protocol.
 * Built from 17 years of real construction experience.
 * 
 * @author Steven - CarbonConstruct, United Facade Pty Ltd
 * @license MIT
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { z } from "zod";

// Import tool handlers
import { calculateMaterialCarbon } from "./tools/carbon-calculator.js";
import { searchMaterialDatabase } from "./tools/material-search.js";
import { getEPDData } from "./tools/epd-lookup.js";
import { calculateScope3Downstream } from "./tools/scope3-calculator.js";
import { generateComplianceReport } from "./tools/compliance-report.js";
import { estimateProjectCarbon } from "./tools/project-estimator.js";
import { compareMaterialAlternatives } from "./tools/material-alternatives.js";
import { trackCarbonBudget } from "./tools/carbon-budget.js";

// Tool argument schemas
const MaterialCarbonSchema = z.object({
  material_name: z.string().describe("Name or type of construction material"),
  quantity: z.number().positive().describe("Quantity in standard units"),
  unit: z.string().describe("Unit of measurement (m2, m3, kg, tonnes, etc)"),
  include_waste: z.boolean().default(true).describe("Include construction waste factor"),
  project_type: z.enum(["residential", "commercial", "industrial", "infrastructure"]).optional(),
});

const MaterialSearchSchema = z.object({
  query: z.string().optional().describe("Search term for material name or description"),
  category: z.string().optional().describe("Material category (steel, concrete, timber, etc)"),
  min_carbon: z.number().optional().describe("Minimum carbon factor filter (kgCO2e/unit)"),
  max_carbon: z.number().optional().describe("Maximum carbon factor filter (kgCO2e/unit)"),
  limit: z.number().default(20).describe("Maximum results to return"),
});

const EPDLookupSchema = z.object({
  material_id: z.string().optional().describe("Specific material ID from database"),
  product_name: z.string().optional().describe("Product or material name to look up"),
  manufacturer: z.string().optional().describe("Manufacturer name"),
});

const Scope3DownstreamSchema = z.object({
  material_name: z.string().describe("Material being transported"),
  quantity: z.number().positive().describe("Quantity being transported"),
  unit: z.string().describe("Unit of measurement"),
  transport_distance_km: z.number().positive().describe("Transport distance in kilometers"),
  transport_mode: z.enum(["truck", "rail", "ship", "mixed"]).default("truck"),
  waste_to_landfill_percent: z.number().min(0).max(100).default(5),
  end_of_life_scenario: z.enum(["landfill", "recycle", "reuse", "mixed"]).default("landfill"),
});

const ComplianceReportSchema = z.object({
  project_name: z.string().describe("Name of the construction project"),
  standard: z.enum(["green_star", "nabers", "ncc_section_j", "all"]).describe("Compliance standard"),
  materials_list: z.array(z.object({
    material: z.string(),
    quantity: z.number(),
    unit: z.string(),
  })).describe("List of materials with quantities"),
  target_rating: z.string().optional().describe("Target rating (e.g., '5 Star Green Star')"),
});

const ProjectEstimatorSchema = z.object({
  project_type: z.enum(["residential", "commercial", "industrial", "infrastructure"]),
  gross_floor_area_m2: z.number().positive().describe("Total gross floor area in square meters"),
  stories: z.number().int().positive().default(1),
  structure_type: z.enum(["concrete", "steel", "timber", "mixed"]).default("concrete"),
  cladding_type: z.enum(["brick", "glass", "metal", "timber", "mixed"]).default("mixed"),
  region: z.string().default("Brisbane").describe("Project location for regional factors"),
});

const MaterialAlternativesSchema = z.object({
  base_material: z.string().describe("Current/baseline material"),
  quantity: z.number().positive(),
  unit: z.string(),
  alternatives: z.array(z.string()).optional().describe("Specific alternatives to compare"),
  max_cost_increase_percent: z.number().optional().describe("Maximum acceptable cost increase"),
});

const CarbonBudgetSchema = z.object({
  project_name: z.string(),
  total_budget_kgco2e: z.number().positive().describe("Total carbon budget in kgCO2e"),
  materials_used: z.array(z.object({
    material: z.string(),
    quantity: z.number(),
    unit: z.string(),
  })),
  stage: z.enum(["planning", "design", "procurement", "construction", "completion"]).default("planning"),
});

// Create server instance
const server = new Server(
  {
    name: "carbonconstruct-mcp",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// List available tools
server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: "calculate_material_carbon",
      description: "Calculate embodied carbon for construction materials with verified EPD factors. Includes production (A1-A3), optional waste factors, and carbon source attribution.",
      inputSchema: {
        type: "object",
        properties: {
          material_name: { type: "string", description: "Name or type of construction material" },
          quantity: { type: "number", description: "Quantity in standard units" },
          unit: { type: "string", description: "Unit of measurement (m2, m3, kg, tonnes, etc)" },
          include_waste: { type: "boolean", description: "Include construction waste factor", default: true },
          project_type: { 
            type: "string", 
            enum: ["residential", "commercial", "industrial", "infrastructure"],
            description: "Project type for context-specific factors" 
          },
        },
        required: ["material_name", "quantity", "unit"],
      },
    },
    {
      name: "search_material_database",
      description: "Search 4,600+ material database with carbon factors, EPD references, and Australian standards. Filter by category, carbon intensity, or search term.",
      inputSchema: {
        type: "object",
        properties: {
          query: { type: "string", description: "Search term for material name or description" },
          category: { type: "string", description: "Material category (steel, concrete, timber, etc)" },
          min_carbon: { type: "number", description: "Minimum carbon factor filter (kgCO2e/unit)" },
          max_carbon: { type: "number", description: "Maximum carbon factor filter (kgCO2e/unit)" },
          limit: { type: "number", description: "Maximum results to return", default: 20 },
        },
      },
    },
    {
      name: "get_epd_data",
      description: "Retrieve detailed Environmental Product Declaration (EPD) data including methodology, system boundaries, data quality, and certification details from EPD Australasia and EC3.",
      inputSchema: {
        type: "object",
        properties: {
          material_id: { type: "string", description: "Specific material ID from database" },
          product_name: { type: "string", description: "Product or material name to look up" },
          manufacturer: { type: "string", description: "Manufacturer name" },
        },
      },
    },
    {
      name: "calculate_scope3_downstream",
      description: "Calculate Scope 3 downstream emissions including transport (A4), construction installation (A5), waste processing (C1-C2), and end-of-life (C3-C4) based on real project data.",
      inputSchema: {
        type: "object",
        properties: {
          material_name: { type: "string", description: "Material being transported" },
          quantity: { type: "number", description: "Quantity being transported" },
          unit: { type: "string", description: "Unit of measurement" },
          transport_distance_km: { type: "number", description: "Transport distance in kilometers" },
          transport_mode: { 
            type: "string", 
            enum: ["truck", "rail", "ship", "mixed"],
            description: "Primary transport mode",
            default: "truck" 
          },
          waste_to_landfill_percent: { type: "number", description: "Waste percentage", default: 5 },
          end_of_life_scenario: { 
            type: "string", 
            enum: ["landfill", "recycle", "reuse", "mixed"],
            description: "End-of-life treatment",
            default: "landfill" 
          },
        },
        required: ["material_name", "quantity", "unit", "transport_distance_km"],
      },
    },
    {
      name: "generate_compliance_report",
      description: "Generate compliance reports for Green Star, NABERS, NCC Section J with material breakdowns, carbon accounting, and recommendations. Includes gap analysis and improvement strategies.",
      inputSchema: {
        type: "object",
        properties: {
          project_name: { type: "string", description: "Name of the construction project" },
          standard: { 
            type: "string", 
            enum: ["green_star", "nabers", "ncc_section_j", "all"],
            description: "Compliance standard" 
          },
          materials_list: { 
            type: "array",
            items: {
              type: "object",
              properties: {
                material: { type: "string" },
                quantity: { type: "number" },
                unit: { type: "string" },
              },
              required: ["material", "quantity", "unit"],
            },
            description: "List of materials with quantities" 
          },
          target_rating: { type: "string", description: "Target rating (e.g., '5 Star Green Star')" },
        },
        required: ["project_name", "standard", "materials_list"],
      },
    },
    {
      name: "estimate_project_carbon",
      description: "Early-stage project carbon footprinting using benchmarks from real Australian projects. Provides order-of-magnitude estimates with breakdown by building element and lifecycle stage.",
      inputSchema: {
        type: "object",
        properties: {
          project_type: { 
            type: "string", 
            enum: ["residential", "commercial", "industrial", "infrastructure"],
            description: "Project type" 
          },
          gross_floor_area_m2: { type: "number", description: "Total gross floor area in square meters" },
          stories: { type: "number", description: "Number of stories", default: 1 },
          structure_type: { 
            type: "string", 
            enum: ["concrete", "steel", "timber", "mixed"],
            description: "Primary structural system",
            default: "concrete" 
          },
          cladding_type: { 
            type: "string", 
            enum: ["brick", "glass", "metal", "timber", "mixed"],
            description: "Primary cladding system",
            default: "mixed" 
          },
          region: { type: "string", description: "Project location", default: "Brisbane" },
        },
        required: ["project_type", "gross_floor_area_m2"],
      },
    },
    {
      name: "compare_material_alternatives",
      description: "Compare carbon impact of alternative materials with cost implications, performance characteristics, and substitution feasibility. Identifies carbon reduction opportunities.",
      inputSchema: {
        type: "object",
        properties: {
          base_material: { type: "string", description: "Current/baseline material" },
          quantity: { type: "number", description: "Quantity to compare" },
          unit: { type: "string", description: "Unit of measurement" },
          alternatives: { 
            type: "array",
            items: { type: "string" },
            description: "Specific alternatives to compare" 
          },
          max_cost_increase_percent: { type: "number", description: "Maximum acceptable cost increase" },
        },
        required: ["base_material", "quantity", "unit"],
      },
    },
    {
      name: "track_carbon_budget",
      description: "Track project carbon budget against target, showing spent vs remaining budget, material contributions, hotspots, and recommendations for staying within limits.",
      inputSchema: {
        type: "object",
        properties: {
          project_name: { type: "string", description: "Project name" },
          total_budget_kgco2e: { type: "number", description: "Total carbon budget in kgCO2e" },
          materials_used: { 
            type: "array",
            items: {
              type: "object",
              properties: {
                material: { type: "string" },
                quantity: { type: "number" },
                unit: { type: "string" },
              },
              required: ["material", "quantity", "unit"],
            },
            description: "Materials used so far" 
          },
          stage: { 
            type: "string", 
            enum: ["planning", "design", "procurement", "construction", "completion"],
            description: "Current project stage",
            default: "planning" 
          },
        },
        required: ["project_name", "total_budget_kgco2e", "materials_used"],
      },
    },
  ],
}));

// Handle tool calls
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    switch (name) {
      case "calculate_material_carbon": {
        const validated = MaterialCarbonSchema.parse(args);
        const result = await calculateMaterialCarbon(validated);
        return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
      }

      case "search_material_database": {
        const validated = MaterialSearchSchema.parse(args);
        const result = await searchMaterialDatabase(validated);
        return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
      }

      case "get_epd_data": {
        const validated = EPDLookupSchema.parse(args);
        const result = await getEPDData(validated);
        return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
      }

      case "calculate_scope3_downstream": {
        const validated = Scope3DownstreamSchema.parse(args);
        const result = await calculateScope3Downstream(validated);
        return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
      }

      case "generate_compliance_report": {
        const validated = ComplianceReportSchema.parse(args);
        const result = await generateComplianceReport(validated);
        return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
      }

      case "estimate_project_carbon": {
        const validated = ProjectEstimatorSchema.parse(args);
        const result = await estimateProjectCarbon(validated);
        return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
      }

      case "compare_material_alternatives": {
        const validated = MaterialAlternativesSchema.parse(args);
        const result = await compareMaterialAlternatives(validated);
        return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
      }

      case "track_carbon_budget": {
        const validated = CarbonBudgetSchema.parse(args);
        const result = await trackCarbonBudget(validated);
        return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
      }

      default:
        throw new Error(`Unknown tool: ${name}`);
    }
  } catch (error) {
    if (error instanceof z.ZodError) {
      throw new Error(`Invalid arguments: ${error.errors.map(e => `${e.path.join('.')}: ${e.message}`).join(', ')}`);
    }
    throw error;
  }
});

// Start server
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("CarbonConstruct MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
