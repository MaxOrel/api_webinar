import { NextFunction, Request, Response } from "express";
import { constants } from "http2";
import { Error as MongooseError } from "mongoose";
import BadRequestError from "../errors/bad-request-error";
import ConflictError from "../errors/conflict-error";
import NotFoundError from "../errors/not-found-error";
import User from "../model/user";
import { AuthContext } from "../types/auth-context";

export const getAllUsers = async (
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const users = await User.find({}).populate("parrots");
    res.send(users);
  } catch (error) {
    next(error);
  }
};

export const getUserById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { userId } = req.params;
    const user = await User.findById(userId)
      .populate("parrots")
      .orFail(() => new NotFoundError("Пользователь не найден"));
    res.send(user);
  } catch (error) {
    if (error instanceof MongooseError.CastError) {
      next(new BadRequestError("Передан не валидный id"));
    }

    next(error);
  }
};

export const createUser = async (
  req: Request,
  res: Response<unknown, AuthContext>,
  next: NextFunction
) => {
  try {
    const { name, profilePic, location, favBirdQuote } = req.body;
    const newUser = await User.create({
      name,
      profilePic,
      location,
      favBirdQuote,
    });
    return res.status(constants.HTTP_STATUS_CREATED).send(newUser);
  } catch (error) {
    if (error instanceof MongooseError.ValidationError) {
      return next(new BadRequestError("Invalid user data"));
    }

    if (error instanceof Error && error.message.includes("E11000")) {
      return next(new ConflictError("User with this name already exists"));
    }

    return next(error);
  }
};
