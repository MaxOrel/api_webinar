import User from "../model/user";
import Parrot from "../model/parrot";
import { Error as MongooseError } from "mongoose";

export const ParrotsServiceImpl = {
  ParrotsService: {
    ParrotsServicePort: {
      // User operations
      GetAllUsers: async function () {
        try {
          const users = await User.find({}).populate("parrots");
          const userList = users.map((u: any) => ({
            id: u._id.toString(),
            name: u.name,
            profilePic: u.profilePic || "",
            location: u.location || "",
            favBirdQuote: u.favBirdQuote || "",
            createdAt: u.createdAt?.toString() || "",
            updatedAt: u.updatedAt?.toString() || "",
          }));
          return {
            users: userList,
          };
        } catch (error) {
          throw {
            Fault: {
              Code: {
                Value: "soap:Server",
              },
              Reason: {
                Text: "Failed to get users",
              },
              Detail: {
                error: error instanceof Error ? error.message : "Unknown error",
              },
            },
          };
        }
      },

      GetUserById: async function (args: { id: string }) {
        try {
          const user = await User.findById(args.id).populate("parrots");
          if (!user) {
            throw new Error("User not found");
          }
          return {
            user: {
              id: user._id.toString(),
              name: user.name,
              profilePic: user.profilePic || "",
              location: user.location || "",
              favBirdQuote: user.favBirdQuote || "",
              createdAt: user.createdAt?.toString() || "",
              updatedAt: user.updatedAt?.toString() || "",
            },
          };
        } catch (error) {
          throw {
            Fault: {
              Code: {
                Value: "soap:Client",
              },
              Reason: {
                Text: error instanceof Error ? error.message : "User not found",
              },
            },
          };
        }
      },

      CreateUser: async function (args: {
        name: string;
        profilePic: string;
        location: string;
        favBirdQuote: string;
      }) {
        try {
          const newUser = await User.create({
            name: args.name,
            profilePic: args.profilePic,
            location: args.location,
            favBirdQuote: args.favBirdQuote,
          });
          return {
            user: {
              id: newUser._id.toString(),
              name: newUser.name,
              profilePic: newUser.profilePic || "",
              location: newUser.location || "",
              favBirdQuote: newUser.favBirdQuote || "",
              createdAt: newUser.createdAt?.toString() || "",
              updatedAt: newUser.updatedAt?.toString() || "",
            },
          };
        } catch (error) {
          if (error instanceof MongooseError.ValidationError) {
            throw {
              Fault: {
                Code: {
                  Value: "soap:Client",
                },
                Reason: {
                  Text: "Invalid user data",
                },
              },
            };
          }
          throw {
            Fault: {
              Code: {
                Value: "soap:Server",
              },
              Reason: {
                Text: error instanceof Error ? error.message : "Failed to create user",
              },
            },
          };
        }
      },

      DeleteUser: async function (args: { id: string }) {
        try {
          const user = await User.findByIdAndDelete(args.id);
          if (!user) {
            throw new Error("User not found");
          }
          return {
            response: {
              message: "User deleted successfully",
              success: true,
            },
          };
        } catch (error) {
          throw {
            Fault: {
              Code: {
                Value: "soap:Client",
              },
              Reason: {
                Text: error instanceof Error ? error.message : "User not found",
              },
            },
          };
        }
      },

      // Parrot operations
      GetAllParrots: async function () {
        try {
          const parrots = await Parrot.find({}).populate("owner");
          const parrotList = parrots.map((p: any) => ({
            id: p._id.toString(),
            name: p.name,
            species: p.species,
            age: p.age,
            favoriteToys: { item: p.favoriteToys },
            owner: p.owner.toString(),
            createdAt: p.createdAt?.toString() || "",
            updatedAt: p.updatedAt?.toString() || "",
          }));
          return {
            parrots: parrotList,
          };
        } catch (error) {
          throw {
            Fault: {
              Code: {
                Value: "soap:Server",
              },
              Reason: {
                Text: "Failed to get parrots",
              },
            },
          };
        }
      },

      GetParrotById: async function (args: { id: string }) {
        try {
          const parrot = await Parrot.findById(args.id).populate("owner");
          if (!parrot) {
            throw new Error("Parrot not found");
          }
          return {
            parrot: {
              id: parrot._id.toString(),
              name: parrot.name,
              species: parrot.species,
              age: parrot.age,
              favoriteToys: { item: parrot.favoriteToys },
              owner: parrot.owner.toString(),
              createdAt: parrot.createdAt?.toString() || "",
              updatedAt: parrot.updatedAt?.toString() || "",
            },
          };
        } catch (error) {
          throw {
            Fault: {
              Code: {
                Value: "soap:Client",
              },
              Reason: {
                Text: error instanceof Error ? error.message : "Parrot not found",
              },
            },
          };
        }
      },

      GetParrotsByUserId: async function (args: { userId: string }) {
        try {
          const user = await User.findById(args.userId);
          if (!user) {
            throw new Error("User not found");
          }
          const parrots = await Parrot.find({ owner: args.userId }).populate(
            "owner"
          );
          const parrotList = parrots.map((p: any) => ({
            id: p._id.toString(),
            name: p.name,
            species: p.species,
            age: p.age,
            favoriteToys: { item: p.favoriteToys },
            owner: p.owner.toString(),
            createdAt: p.createdAt?.toString() || "",
            updatedAt: p.updatedAt?.toString() || "",
          }));
          return {
            parrots: parrotList,
          };
        } catch (error) {
          throw {
            Fault: {
              Code: {
                Value: "soap:Client",
              },
              Reason: {
                Text: error instanceof Error ? error.message : "User not found",
              },
            },
          };
        }
      },

      CreateParrot: async function (args: {
        name: string;
        species: string;
        age: number;
        favoriteToys: { item: string[] };
        owner: string;
      }) {
        try {
          const user = await User.findById(args.owner);
          if (!user) {
            throw new Error("Owner not found");
          }

          const newParrot = await Parrot.create({
            name: args.name,
            species: args.species,
            age: args.age,
            favoriteToys: args.favoriteToys?.item || [],
            owner: args.owner,
          });

          const populatedParrot = await Parrot.findById(
            newParrot._id
          ).populate("owner");

          return {
            parrot: {
              id: populatedParrot!._id.toString(),
              name: populatedParrot!.name,
              species: populatedParrot!.species,
              age: populatedParrot!.age,
              favoriteToys: { item: populatedParrot!.favoriteToys },
              owner: populatedParrot!.owner.toString(),
              createdAt: populatedParrot!.createdAt?.toString() || "",
              updatedAt: populatedParrot!.updatedAt?.toString() || "",
            },
          };
        } catch (error) {
          throw {
            Fault: {
              Code: {
                Value: "soap:Client",
              },
              Reason: {
                Text:
                  error instanceof Error ? error.message : "Failed to create parrot",
              },
            },
          };
        }
      },

      UpdateParrot: async function (args: {
        id: string;
        name: string;
        species: string;
        age: number;
        favoriteToys: { item: string[] };
        owner: string;
      }) {
        try {
          if (args.owner) {
            const user = await User.findById(args.owner);
            if (!user) {
              throw new Error("Owner not found");
            }
          }

          const updatedParrot = await Parrot.findByIdAndUpdate(
            args.id,
            {
              name: args.name,
              species: args.species,
              age: args.age,
              favoriteToys: args.favoriteToys?.item || [],
              owner: args.owner,
            },
            { new: true, runValidators: true }
          ).populate("owner");

          if (!updatedParrot) {
            throw new Error("Parrot not found");
          }

          return {
            parrot: {
              id: updatedParrot._id.toString(),
              name: updatedParrot.name,
              species: updatedParrot.species,
              age: updatedParrot.age,
              favoriteToys: { item: updatedParrot.favoriteToys },
              owner: updatedParrot.owner.toString(),
              createdAt: updatedParrot.createdAt?.toString() || "",
              updatedAt: updatedParrot.updatedAt?.toString() || "",
            },
          };
        } catch (error) {
          throw {
            Fault: {
              Code: {
                Value: "soap:Client",
              },
              Reason: {
                Text:
                  error instanceof Error ? error.message : "Failed to update parrot",
              },
            },
          };
        }
      },

      DeleteParrot: async function (args: { id: string }) {
        try {
          const parrot = await Parrot.findByIdAndDelete(args.id);
          if (!parrot) {
            throw new Error("Parrot not found");
          }
          return {
            response: {
              message: "Parrot deleted successfully",
              success: true,
            },
          };
        } catch (error) {
          throw {
            Fault: {
              Code: {
                Value: "soap:Client",
              },
              Reason: {
                Text: error instanceof Error ? error.message : "Parrot not found",
              },
            },
          };
        }
      },
    },
  },
};
