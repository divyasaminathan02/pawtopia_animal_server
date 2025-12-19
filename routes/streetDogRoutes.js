import express from "express";
import {
  addStreetDog,
  getStreetDogs,
  updateStreetDog,
  deleteStreetDog,
} from "../controllers/streetDogController.js";

import { protect } from "../middleware/authMiddleware.js";
import { allowRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/", protect, allowRoles("admin"), addStreetDog);
router.put("/:id", protect, allowRoles("admin"), updateStreetDog);
router.delete("/:id", protect, allowRoles("admin"), deleteStreetDog);

router.get("/", getStreetDogs);

export default router;
