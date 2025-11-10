import { Document, model, Schema } from "mongoose";

export interface IUser extends Document {
  name: string;
  profilePic: string;
  location: string;
  favBirdQuote: string;
  parrotsOwned: [
    {
      name: string;
      favoriteToys: [string];
    }
  ];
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
    parrotsOwned: [
      {
        name: {
          type: String,
        },
        favoriteToys: {
          type: Array,
        },
      },
    ],
  },
  { versionKey: false, timestamps: true },
);

export default model<IUser>("user", userSchema);
