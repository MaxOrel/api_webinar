import { Router } from "express";
import { constants } from "http2";
import userRouter from "./users";
import parrotRouter from "./parrots";

const router = Router();
router.use("/users", userRouter);
router.use("/parrots", parrotRouter);
router.use("*", (_req, res) => {
  res
    .status(constants.HTTP_STATUS_NOT_FOUND)
    .send({ message: "Маршрут не найден" });
});

export default router;
