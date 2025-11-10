import { Document, model, Schema, Types } from "mongoose";

export interface IParrot extends Document {
  name: string;
  species: string;
  age: number;
  favoriteToys: string[];
  owner: Types.ObjectId;
  createdAt?: Date;
  updatedAt?: Date;
}

const parrotSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
    },
    species: {
      type: String,
      required: [true, "Species is required"],
    },
    age: {
      type: Number,
      required: [true, "Age is required"],
      min: [0, "Age must be positive"],
    },
    favoriteToys: {
      type: [String],
      default: [],
    },
    owner: {
      type: Schema.Types.ObjectId,
      ref: "user",
      required: [true, "Owner is required"],
    },
  },
  { versionKey: false, timestamps: true }
);

export default model("parrot", parrotSchema);
