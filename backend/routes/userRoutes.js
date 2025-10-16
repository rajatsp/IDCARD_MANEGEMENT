// ✅ backend/routes/userRoutes.js
import express from "express";
import {
  getDivisionUsers,
  createDivisionUser,
  updateDivisionUser,
  deleteDivisionUser,
  updateDivisionUserStatus,
} from "../controller/userController.js";

const router = express.Router();

router.get("/", getDivisionUsers);
router.post("/", createDivisionUser);
router.put("/:id", updateDivisionUser);
router.put("/:id/status", updateDivisionUserStatus);
router.delete("/:id", deleteDivisionUser);

export default router;
