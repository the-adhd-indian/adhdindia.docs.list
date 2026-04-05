import { Elysia } from "elysia";
import { SearchSchema } from "../models/expert.model";
import { getFilters, searchExperts,getExpertBySlug } from "../controllers/experts.controller";

export const expertRoutes = new Elysia({ prefix: "/experts" })
  .get("/filters", getFilters, {
    detail: {
      tags: ["Experts"],
      summary: "Get filter options (cities, professions, modes)",
    },
  })
  .get("/search", searchExperts, {
    query: SearchSchema,
    detail: {
      tags: ["Experts"],
      summary: "Search experts with filters",
    },
  })
  .get("/:slug", getExpertBySlug, {
    detail: {
      tags: ["Experts"],
      summary: "Get expert by slug",
    },
  });
