import express from "express";
import mongoose from "mongoose";
import router from './routes';

const app = express();

mongoose.set("strictQuery", true);
mongoose.connect("mongodb://127.0.0.1:27017/mestodb");

app.use(express.json());

app.use(router);

app.listen(3000, () => {
  console.log("Server listeting on port", 3000);
});
