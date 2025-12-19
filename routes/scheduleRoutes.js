import express from "express";
import {
  createSchedule,
  getSchedules,
  updateSchedule,
  deleteSchedule,
} from "../controllers/scheduleController.js";

import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/", protect, allowRoles("user", "admin"), createSchedule);
router.get("/", protect, allowRoles("user", "admin"), getSchedules);

router.put("/:id", protect, allowRoles("admin"), updateSchedule);
router.delete("/:id", protect, allowRoles("admin"), deleteSchedule);

export default router;
