import { Elysia } from "elysia";
import { authPlugin, requireAuth } from "../../middleware/auth.middleware";
import { addExpert, addReview } from "../../controllers/experts.controller";
import { AddExpertSchema, AddReviewSchema } from "../../models/expert.model";

export const expertsProtectedRoutes = new Elysia({ prefix: "/experts" })
  .use(authPlugin)
  .guard({ beforeHandle: requireAuth }, (app) =>
    app
      .post("/add", addExpert, {
        body: AddExpertSchema,
        detail: { tags: ["Experts"], summary: "Submit a new expert" },
      })
      .put("/update/:id", () => {}, {
        // we'll fill this next
        detail: { tags: ["Experts"], summary: "Update expert info" },
      })
      .post("/:id/reviews", addReview, {
        body: AddReviewSchema,
        detail: { tags: ["Experts"], summary: "Add a review for an expert" },
      }),
  );
