import cors from "cors";
import "dotenv/config";
import express, { Response } from "express";
import mongoose from "mongoose";
import path from "path";
import errorHandler from "./middleware/error-handler";
import router from "./routes";
import { AuthContext } from "./types/auth-context";

const app = express();
const { PORT = "3005", MONGO_URL = "mongodb://127.0.0.1:27017/parrots" } =
  process.env;
app.use(express.json());
app.use(cors());
app.use((_req, res: Response<unknown, AuthContext>, next) => {
  res.locals.user = {
    _id: "673cc7d40363fee58eca015d",
  };
  next();
});
app.use(express.static(path.join(__dirname, "public")));

app.use("/api", router);

app.use(errorHandler);

const connect = async () => {
  await mongoose.connect(MONGO_URL);
  console.log("База запущена по адресу:", MONGO_URL);

  await app.listen(PORT);
  console.log("Сервер запущен на порту:", PORT);
};

connect();
