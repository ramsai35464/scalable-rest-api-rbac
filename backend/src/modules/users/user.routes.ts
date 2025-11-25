import { Router } from "express";

const router = Router();

router.get("/", (_req, res) => {
  res.json({ message: "Admin users endpoint - coming soon" });
});

export default router;
