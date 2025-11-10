import { gql } from "graphql-tag";

export const typeDefs = gql`
  # User Type
  type User {
    id: ID!
    name: String!
    profilePic: String
    location: String
    favBirdQuote: String
    parrots: [Parrot!]
    createdAt: String
    updatedAt: String
  }

  # Parrot Type
  type Parrot {
    id: ID!
    name: String!
    species: String!
    age: Int!
    favoriteToys: [String!]!
    owner: User!
    createdAt: String
    updatedAt: String
  }

  # Input Types for Mutations
  input CreateUserInput {
    name: String!
    profilePic: String
    location: String
    favBirdQuote: String
  }

  input UpdateUserInput {
    name: String
    profilePic: String
    location: String
    favBirdQuote: String
  }

  input CreateParrotInput {
    name: String!
    species: String!
    age: Int!
    favoriteToys: [String!]
    owner: ID!
  }

  input UpdateParrotInput {
    name: String
    species: String
    age: Int
    favoriteToys: [String!]
    owner: ID
  }

  # Queries
  type Query {
    # User Queries
    users: [User!]!
    user(id: ID!): User

    # Parrot Queries
    parrots: [Parrot!]!
    parrot(id: ID!): Parrot
    parrotsByUser(userId: ID!): [Parrot!]!
  }

  # Mutations
  type Mutation {
    # User Mutations
    createUser(input: CreateUserInput!): User!
    updateUser(id: ID!, input: UpdateUserInput!): User!
    deleteUser(id: ID!): Boolean!

    # Parrot Mutations
    createParrot(input: CreateParrotInput!): Parrot!
    updateParrot(id: ID!, input: UpdateParrotInput!): Parrot!
    deleteParrot(id: ID!): Boolean!
  }
`;
