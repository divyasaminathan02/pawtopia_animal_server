import express from "express";
import {
  createAdoption,
  getAdoptions,
  updateAdoption,
  deleteAdoption,
} from "../controllers/adoptionController.js";

import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/", protect, allowRoles("user", "admin", "public"), createAdoption);

router.get("/", protect, allowRoles("admin"), getAdoptions);
router.put("/:id", protect, allowRoles("admin"), updateAdoption);
router.delete("/:id", protect, allowRoles("admin"), deleteAdoption);

export default router;
