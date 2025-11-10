import { Router } from "express";
import {
  createParrot,
  deleteParrot,
  getAllParrots,
  getParrotById,
  updateParrot,
} from "../controllers/parrots";

const parrotRouter = Router();

parrotRouter.get("/", getAllParrots);
parrotRouter.get("/:parrotId", getParrotById);
parrotRouter.post("/", createParrot);
parrotRouter.patch("/:parrotId", updateParrot);
parrotRouter.delete("/:parrotId", deleteParrot);

export default parrotRouter;
