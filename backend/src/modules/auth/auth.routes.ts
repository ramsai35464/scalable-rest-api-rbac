import { Router } from "express";
import { body } from "express-validator";
import { register, login, me } from "./auth.controller";
import { validateRequest } from "../../utils/validateRequest";
import { authRequired } from "../../middleware/auth";

const router = Router();

router.post(
  "/register",
  [
    body("name").notEmpty(),
    body("email").isEmail(),
    body("password").isLength({ min: 6 }),
  ],
  validateRequest,
  register
);

router.post(
  "/login",
  [body("email").isEmail(), body("password").notEmpty()],
  validateRequest,
  login
);

router.get("/me", authRequired, me);

export default router;
