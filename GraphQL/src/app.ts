import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@apollo/server/express4";
import { ApolloServerPluginDrainHttpServer } from "@apollo/server/plugin/drainHttpServer";
import http from "http";
import { typeDefs } from "./schema/typeDefs";
import { resolvers } from "./resolvers";

const { PORT = "3007", MONGO_URL = "mongodb://127.0.0.1:27017/graphql_parrots" } =
  process.env;

const startServer = async () => {
  // Создаём Express приложение
  const app = express();
  const httpServer = http.createServer(app);

  // Создаём Apollo Server
  const server = new ApolloServer({
    typeDefs,
    resolvers,
    plugins: [ApolloServerPluginDrainHttpServer({ httpServer })],
    formatError: (formattedError, error) => {
      console.error("GraphQL Error:", formattedError);
      return formattedError;
    },
  });

  try {
    // Подключаемся к MongoDB
    await mongoose.connect(MONGO_URL);
    console.log("База данных запущена по адресу:", MONGO_URL);

    // Запускаем Apollo Server
    await server.start();
    console.log("Apollo Server запущен");

    // Применяем middleware
    app.use(
      "/graphql",
      express.json(),
      expressMiddleware(server, {
        context: async ({ req }) => ({ req }),
      })
    );

    // Главная страница с информацией
    app.get("/", (_req, res) => {
      res.send(`
        <!DOCTYPE html>
        <html lang="ru">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>GraphQL Parrots API</title>
          <style>
            body {
              font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
              max-width: 800px;
              margin: 50px auto;
              padding: 20px;
              background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
              min-height: 100vh;
            }
            .container {
              background: white;
              border-radius: 10px;
              padding: 40px;
              box-shadow: 0 10px 40px rgba(0,0,0,0.2);
            }
            h1 {
              color: #333;
              margin-bottom: 10px;
            }
            .subtitle {
              color: #666;
              margin-bottom: 30px;
            }
            .info {
              background: #f0f0f0;
              padding: 20px;
              border-radius: 5px;
              margin: 20px 0;
            }
            a {
              color: #667eea;
              text-decoration: none;
              font-weight: 500;
            }
            a:hover {
              text-decoration: underline;
            }
            .example {
              background: #2d2d2d;
              color: #f8f8f2;
              padding: 15px;
              border-radius: 5px;
              overflow-x: auto;
              margin: 15px 0;
              font-family: 'Courier New', monospace;
              font-size: 13px;
            }
            .keyword { color: #ff79c6; }
            .string { color: #50fa7b; }
            .comment { color: #6272a4; }
          </style>
        </head>
        <body>
          <div class="container">
            <h1>GraphQL Parrots API</h1>
            <p class="subtitle">Управление пользователями и попугаями через GraphQL</p>

            <div class="info">
              <p><strong>GraphQL Endpoint:</strong> <a href="/graphql">http://localhost:${PORT}/graphql</a></p>
              <p><strong>Apollo Studio:</strong> Откройте <a href="/graphql">/graphql</a> в браузере для интерактивного интерфейса</p>
            </div>

            <h2>Пример запроса</h2>
            <div class="example">
<span class="keyword">query</span> {
  <span class="string">users</span> {
    id
    name
    location
    <span class="string">parrots</span> {
      id
      name
      species
    }
  }
}
            </div>

            <h2>Пример мутации</h2>
            <div class="example">
<span class="keyword">mutation</span> {
  <span class="string">createUser</span>(input: {
    name: <span class="string">"Максим"</span>
    location: <span class="string">"Москва"</span>
  }) {
    id
    name
    location
  }
}
            </div>

            <h2>Доступные операции</h2>
            <h3>Queries:</h3>
            <ul>
              <li>users - получить всех пользователей</li>
              <li>user(id) - получить пользователя по ID</li>
              <li>parrots - получить всех попугаев</li>
              <li>parrot(id) - получить попугая по ID</li>
              <li>parrotsByUser(userId) - попугаи пользователя</li>
            </ul>

            <h3>Mutations:</h3>
            <ul>
              <li>createUser - создать пользователя</li>
              <li>updateUser - обновить пользователя</li>
              <li>deleteUser - удалить пользователя</li>
              <li>createParrot - создать попугая</li>
              <li>updateParrot - обновить попугая</li>
              <li>deleteParrot - удалить попугая</li>
            </ul>
          </div>
        </body>
        </html>
      `);
    });

    // Запускаем HTTP сервер
    await new Promise<void>((resolve) =>
      httpServer.listen({ port: PORT }, resolve)
    );

    console.log(`GraphQL сервер запущен на http://localhost:${PORT}/graphql`);
    console.log(`Главная страница: http://localhost:${PORT}`);
  } catch (error) {
    console.error("Ошибка запуска сервера:", error);
    process.exit(1);
  }
};

startServer();
