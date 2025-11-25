import { Router } from "express";
import { body } from "express-validator";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "./task.controller";
import { authRequired } from "../../middleware/auth";
import { validateRequest } from "../../utils/validateRequest";

const router = Router();

router.use(authRequired);

router.get("/", getTasks);

router.post(
  "/",
  [body("title").notEmpty().withMessage("Title is required")],
  validateRequest,
  createTask
);

router.put("/:id", updateTask);
router.delete("/:id", deleteTask);

export default router;
