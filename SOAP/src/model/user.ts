import { Document, model, Schema } from "mongoose";

export interface IUser extends Document {
  name: string;
  profilePic?: string;
  location?: string;
  favBirdQuote?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const userSchema = new Schema(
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
  }
);

userSchema.virtual("parrots", {
  ref: "parrot",
  localField: "_id",
  foreignField: "owner",
});

export default model("user", userSchema);
