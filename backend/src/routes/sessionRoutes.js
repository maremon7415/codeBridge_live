import express from "express";
import { body, param } from "express-validator";
import { protectRoute } from "../middleware/protectRoute.js";
import {
  createSession,
  getActiveSessions,
  getMyRecentSessions,
  getSessionById,
  joinSession,
  endSession,
} from "../controllers/sessionController.js";

const router = express.Router();

router.post(
  "/",
  protectRoute,
  [
    body("problem").isString().notEmpty(),
    body("difficulty").isString().isIn(["easy", "medium", "hard"]),
  ],
  createSession
);
router.get("/active", protectRoute, getActiveSessions);
router.get("/my-recent", protectRoute, getMyRecentSessions);

router.get("/:id", protectRoute, [param("id").isMongoId()], getSessionById);
router.post("/:id/join", protectRoute, [param("id").isMongoId()], joinSession);
router.get("/:id/end", protectRoute, [param("id").isMongoId()], endSession);

export default router;
