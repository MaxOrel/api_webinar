import { Document, model, Schema } from "mongoose";

export interface IUser extends Document {
  name: string;
  profilePic: string;
  location: string;
  favBirdQuote: string;
}

const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      unique: true,
    },
    profilePic: {
      type: String,
    },
    location: {
      type: String,
    },
    favBirdQuote: {
      type: String,
    },
  },
  {
    versionKey: false,
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);

// Виртуальное поле для получения попугаев пользователя
userSchema.virtual("parrots", {
  ref: "parrot",
  localField: "_id",
  foreignField: "owner",
});

export default model<IUser>("user", userSchema);
