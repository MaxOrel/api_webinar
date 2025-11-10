import { NextFunction, Request, Response } from "express";
import { constants } from "http2";
import { Error as MongooseError } from "mongoose";
import BadRequestError from "../errors/bad-request-error";
import NotFoundError from "../errors/not-found-error";
import Parrot from "../model/parrot";
import User from "../model/user";
import { AuthContext } from "../types/auth-context";

export const getAllParrots = async (
  _req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const parrots = await Parrot.find({}).populate("owner");
    res.send(parrots);
  } catch (error) {
    next(error);
  }
};

export const getParrotById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { parrotId } = req.params;
    const parrot = await Parrot.findById(parrotId)
      .populate("owner")
      .orFail(() => new NotFoundError("Попугай не найден"));
    res.send(parrot);
  } catch (error) {
    if (error instanceof MongooseError.CastError) {
      next(new BadRequestError("Передан не валидный id"));
    }

    next(error);
  }
};

export const getParrotsByUserId = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { userId } = req.params;

    // Проверяем существование пользователя
    await User.findById(userId).orFail(
      () => new NotFoundError("Пользователь не найден")
    );

    const parrots = await Parrot.find({ owner: userId }).populate("owner");
    res.send(parrots);
  } catch (error) {
    if (error instanceof MongooseError.CastError) {
      next(new BadRequestError("Передан не валидный id"));
    }

    next(error);
  }
};

export const createParrot = async (
  req: Request,
  res: Response<unknown, AuthContext>,
  next: NextFunction
) => {
  try {
    const { name, species, age, favoriteToys, owner } = req.body;

    // Проверяем существование владельца
    await User.findById(owner).orFail(
      () => new NotFoundError("Владелец не найден")
    );

    const newParrot = await Parrot.create({
      name,
      species,
      age,
      favoriteToys,
      owner,
    });

    const populatedParrot = await Parrot.findById(newParrot._id).populate(
      "owner"
    );

    return res.status(constants.HTTP_STATUS_CREATED).send(populatedParrot);
  } catch (error) {
    if (error instanceof MongooseError.ValidationError) {
      return next(new BadRequestError("Невалидные данные попугая"));
    }

    return next(error);
  }
};

export const updateParrot = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { parrotId } = req.params;
    const { name, species, age, favoriteToys, owner } = req.body;

    // Если меняется владелец, проверяем его существование
    if (owner) {
      await User.findById(owner).orFail(
        () => new NotFoundError("Владелец не найден")
      );
    }

    const updatedParrot = await Parrot.findByIdAndUpdate(
      parrotId,
      { name, species, age, favoriteToys, owner },
      { new: true, runValidators: true }
    )
      .populate("owner")
      .orFail(() => new NotFoundError("Попугай не найден"));

    res.send(updatedParrot);
  } catch (error) {
    if (error instanceof MongooseError.ValidationError) {
      return next(new BadRequestError("Невалидные данные попугая"));
    }

    if (error instanceof MongooseError.CastError) {
      return next(new BadRequestError("Передан не валидный id"));
    }

    return next(error);
  }
};

export const deleteParrot = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { parrotId } = req.params;
    const parrot = await Parrot.findByIdAndDelete(parrotId).orFail(
      () => new NotFoundError("Попугай не найден")
    );

    res.send({ message: "Попугай удалён", parrot });
  } catch (error) {
    if (error instanceof MongooseError.CastError) {
      return next(new BadRequestError("Передан не валидный id"));
    }

    return next(error);
  }
};
