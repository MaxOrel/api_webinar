import { GraphQLError } from "graphql";
import Parrot from "../models/parrot";
import User from "../models/user";

export const resolvers = {
  Query: {
    // User Queries
    users: async () => {
      try {
        return await User.find({});
      } catch (error) {
        throw new GraphQLError("Failed to fetch users", {
          extensions: {
            code: "INTERNAL_SERVER_ERROR",
            error: error instanceof Error ? error.message : "Unknown error",
          },
        });
      }
    },

    user: async (_: any, { id }: { id: string }) => {
      try {
        const user = await User.findById(id);
        if (!user) {
          throw new GraphQLError("User not found", {
            extensions: { code: "NOT_FOUND" },
          });
        }
        return user;
      } catch (error) {
        if (error instanceof GraphQLError) throw error;
        throw new GraphQLError("Failed to fetch user", {
          extensions: {
            code: "INTERNAL_SERVER_ERROR",
            error: error instanceof Error ? error.message : "Unknown error",
          },
        });
      }
    },

    // Parrot Queries
    parrots: async () => {
      try {
        return await Parrot.find({});
      } catch (error) {
        throw new GraphQLError("Failed to fetch parrots", {
          extensions: {
            code: "INTERNAL_SERVER_ERROR",
            error: error instanceof Error ? error.message : "Unknown error",
          },
        });
      }
    },

    parrot: async (_: any, { id }: { id: string }) => {
      try {
        const parrot = await Parrot.findById(id);
        if (!parrot) {
          throw new GraphQLError("Parrot not found", {
            extensions: { code: "NOT_FOUND" },
          });
        }
        return parrot;
      } catch (error) {
        if (error instanceof GraphQLError) throw error;
        throw new GraphQLError("Failed to fetch parrot", {
          extensions: {
            code: "INTERNAL_SERVER_ERROR",
            error: error instanceof Error ? error.message : "Unknown error",
          },
        });
      }
    },

    parrotsByUser: async (_: any, { userId }: { userId: string }) => {
      try {
        const user = await User.findById(userId);
        if (!user) {
          throw new GraphQLError("User not found", {
            extensions: { code: "NOT_FOUND" },
          });
        }
        return await Parrot.find({ owner: userId });
      } catch (error) {
        if (error instanceof GraphQLError) throw error;
        throw new GraphQLError("Failed to fetch parrots", {
          extensions: {
            code: "INTERNAL_SERVER_ERROR",
            error: error instanceof Error ? error.message : "Unknown error",
          },
        });
      }
    },
  },

  Mutation: {
    // User Mutations
    createUser: async (
      _: any,
      { input }: { input: { name: string; profilePic?: string; location?: string; favBirdQuote?: string } }
    ) => {
      try {
        const newUser = await User.create(input);
        return newUser;
      } catch (error: any) {
        if (error.code === 11000) {
          throw new GraphQLError("User with this name already exists", {
            extensions: { code: "CONFLICT" },
          });
        }
        throw new GraphQLError("Failed to create user", {
          extensions: {
            code: "BAD_REQUEST",
            error: error instanceof Error ? error.message : "Unknown error",
          },
        });
      }
    },

    updateUser: async (
      _: any,
      { id, input }: { id: string; input: { name?: string; profilePic?: string; location?: string; favBirdQuote?: string } }
    ) => {
      try {
        const updatedUser = await User.findByIdAndUpdate(id, input, {
          new: true,
          runValidators: true,
        });
        if (!updatedUser) {
          throw new GraphQLError("User not found", {
            extensions: { code: "NOT_FOUND" },
          });
        }
        return updatedUser;
      } catch (error) {
        if (error instanceof GraphQLError) throw error;
        throw new GraphQLError("Failed to update user", {
          extensions: {
            code: "BAD_REQUEST",
            error: error instanceof Error ? error.message : "Unknown error",
          },
        });
      }
    },

    deleteUser: async (_: any, { id }: { id: string }) => {
      try {
        const user = await User.findByIdAndDelete(id);
        if (!user) {
          throw new GraphQLError("User not found", {
            extensions: { code: "NOT_FOUND" },
          });
        }
        // Также удаляем всех попугаев пользователя
        await Parrot.deleteMany({ owner: id });
        return true;
      } catch (error) {
        if (error instanceof GraphQLError) throw error;
        throw new GraphQLError("Failed to delete user", {
          extensions: {
            code: "INTERNAL_SERVER_ERROR",
            error: error instanceof Error ? error.message : "Unknown error",
          },
        });
      }
    },

    // Parrot Mutations
    createParrot: async (
      _: any,
      { input }: { input: { name: string; species: string; age: number; favoriteToys?: string[]; owner: string } }
    ) => {
      try {
        // Проверяем существование владельца
        const owner = await User.findById(input.owner);
        if (!owner) {
          throw new GraphQLError("Owner not found", {
            extensions: { code: "NOT_FOUND" },
          });
        }

        const newParrot = await Parrot.create(input);
        return newParrot;
      } catch (error) {
        if (error instanceof GraphQLError) throw error;
        throw new GraphQLError("Failed to create parrot", {
          extensions: {
            code: "BAD_REQUEST",
            error: error instanceof Error ? error.message : "Unknown error",
          },
        });
      }
    },

    updateParrot: async (
      _: any,
      { id, input }: { id: string; input: { name?: string; species?: string; age?: number; favoriteToys?: string[]; owner?: string } }
    ) => {
      try {
        // Если меняется владелец, проверяем его существование
        if (input.owner) {
          const owner = await User.findById(input.owner);
          if (!owner) {
            throw new GraphQLError("Owner not found", {
              extensions: { code: "NOT_FOUND" },
            });
          }
        }

        const updatedParrot = await Parrot.findByIdAndUpdate(id, input, {
          new: true,
          runValidators: true,
        });
        if (!updatedParrot) {
          throw new GraphQLError("Parrot not found", {
            extensions: { code: "NOT_FOUND" },
          });
        }
        return updatedParrot;
      } catch (error) {
        if (error instanceof GraphQLError) throw error;
        throw new GraphQLError("Failed to update parrot", {
          extensions: {
            code: "BAD_REQUEST",
            error: error instanceof Error ? error.message : "Unknown error",
          },
        });
      }
    },

    deleteParrot: async (_: any, { id }: { id: string }) => {
      try {
        const parrot = await Parrot.findByIdAndDelete(id);
        if (!parrot) {
          throw new GraphQLError("Parrot not found", {
            extensions: { code: "NOT_FOUND" },
          });
        }
        return true;
      } catch (error) {
        if (error instanceof GraphQLError) throw error;
        throw new GraphQLError("Failed to delete parrot", {
          extensions: {
            code: "INTERNAL_SERVER_ERROR",
            error: error instanceof Error ? error.message : "Unknown error",
          },
        });
      }
    },
  },

  // Field Resolvers
  User: {
    parrots: async (parent: any) => {
      return await Parrot.find({ owner: parent._id });
    },
  },

  Parrot: {
    owner: async (parent: any) => {
      return await User.findById(parent.owner);
    },
  },
};
