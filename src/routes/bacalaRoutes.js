import express from "express";
import {
  get_bacala,
  get_bacala_id,
  create_bacala,
} from "../controller/bacalaController.js";
const router = express.Router();

router.get("/", get_bacala);
router.get("/:id", get_bacala_id);
router.post("/", create_bacala);

export default router;
