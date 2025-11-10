import { Router } from "express";
import { createUser, getAllUsers, getUserById } from "../controllers/users";
import { getParrotsByUserId } from "../controllers/parrots";

const userRouter = Router();
userRouter.get("/", getAllUsers);
userRouter.get("/:userId", getUserById);
userRouter.get("/:userId/parrots", getParrotsByUserId);
userRouter.post("/", createUser);

export default userRouter;
