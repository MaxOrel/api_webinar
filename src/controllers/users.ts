import { Request, Response } from "express";
import mongoose from "mongoose";
import User from "../models/user";

export const getUsers = async (req: Request, res: Response) => {
  try {
    const users = await User.find({});
    res.status(200).send(users);
  } catch (error) {
    res.status(500).send({ message: "Ошибка на стороне сервера" });
  }
};

export const getUserById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id).orFail(() => {
      const error = new Error("Нет пользователя по заданному id");
      error.name = "NotFoundError";
      return error;
    });

    return res.status(200).send(user);
  } catch (error) {
    if (error instanceof Error && error.name === "NotFoundError") {
      return res.status(404).send({ message: error.message });
    }
    if (error instanceof mongoose.Error.CastError) {
      return res.status(400).send({ message: "Не валидный id пользователя" });
    }

    return res
      .status(500)
      .send({ message: "Ошибка на стороне сервера", error });
  }
};

export const createUser = async (req: Request, res: Response) => {
  try {
    // const newUser = await User.create(req.body);
    const newUser = new User(req.body);

    return res.status(201).send(await newUser.save());
  } catch (error) {
    if (error instanceof mongoose.Error.ValidationError) {
      return res
        .status(400)
        .send({ ...error, message: "Ошибка валидации полей" });
    }

    return res
      .status(500)
      .send({ message: "Ошибка на стороне сервера", error });
  }
};
