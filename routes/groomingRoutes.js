import express from "express";
import {
  bookGrooming,
  getGroomings,
  updateGrooming,
  deleteGrooming,
} from "../controllers/groomingController.js";

import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/", protect, allowRoles("user", "admin", "public"), bookGrooming);

router.get("/", protect, allowRoles("admin"), getGroomings);
router.put("/:id", protect, allowRoles("admin"), updateGrooming);
router.delete("/:id", protect, allowRoles("admin"), deleteGrooming);

export default router;
