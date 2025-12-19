import express from "express";
import {
  createPet,
  getPets,
  getPetById,
  updatePet,
  deletePet,
} from "../controllers/petController.js";

import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/", protect, allowRoles("admin"), createPet);
router.put("/:id", protect, allowRoles("admin"), updatePet);
router.delete("/:id", protect, allowRoles("admin"), deletePet);

router.get("/", getPets);
router.get("/:id", getPetById);

export default router;
