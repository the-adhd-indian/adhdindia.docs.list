import { Elysia } from "elysia";
import { authPlugin, requireAuth, requirePermission } from "../../middleware/auth.middleware";
import { addExpert, /*updateExpert, /* deleteExpert , addReview*/ } from "../../controllers/experts.controller";
import { AddExpertSchema, AddReviewSchema } from "../../models/expert.model";
import { Permissions } from "../../constants/permissions";

export const expertsProtectedRoutes = new Elysia({ 
  prefix: "/experts" 
})
  .use(authPlugin)
  .guard({ 
    beforeHandle: requireAuth,
   }, (app) =>
    app
      
      .post(
        "/",
        addExpert,
        {
          beforeHandle: requirePermission(
            Permissions.DOCTOR_SUBMIT
          ),
          body: AddExpertSchema,
          detail: { 
            tags: ["Experts"], 
            summary: "Submit a new expert" 
          },
        }
      )

      // We'll Implement it in Milestone 3 onwards
      /*
      .put(
        "/:expertCode",
        updateExpert,
        {

          // we'll fill this next
          beforeHandle: requirePermission(
            Permissions.DOCTOR_UPDATE_SUBMIT
          ),
          body: UpdateExpertSchema,
          detail: { 
            tags: ["Experts"], 
            summary: "Update expert info" 
          },
        }
      )
      */

      // We'll Implement it in Milestone 3 onwards
      /*
      .delete(
        "/:expertCode",
        deleteExpert,
        {
          beforeHandle: requirePermission(
            Permissions.DOCTOR_WITHDRAW_SUBMISSION
          ),
          detail: {
            tags: ["Experts"],
            summary: "Withdraw expert submission"
          },
        }
      )
      */
      
      // We'll Implement it in Milestone 3 onwards
      /*
      .post(
        "/:expertCode/reviews", 
        addReview, 
        {
          beforeHandle: requirePermission(
            Permissions.REVIEW_SUBMIT
          ),
          body: AddReviewSchema,
          detail: { 
            tags: ["Experts"], 
            summary: "Add a review for an expert" 
          },
        }
      ),
      */
  );
