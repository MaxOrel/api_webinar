import mongoose from "mongoose";
import isURL from "validator/lib/isURL";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      minlength: [2, "Минимальная длинна 2 символа"],
    },

    avatar: {
      type: String,
      required: {
        value: true,
        message: "Обязательное поле",
      },
      validate: [(data: string) => isURL(data), 'Не валидный аватар'],
    },
  },
  {
    versionKey: false,
  },
);

export default mongoose.model("user", userSchema);
