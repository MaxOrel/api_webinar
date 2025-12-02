import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import * as soap from "soap";
import fs from "fs";
import path from "path";
import { ParrotsServiceImpl } from "./services/parrot-service";

const app = express();
const { PORT = "3006", MONGO_URL = "mongodb://127.0.0.1:27017/soap_parrots" } =
  process.env;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));

const wsdlPath = path.join(__dirname, "wsdl/parrots-service.wsdl");
const xml = fs.readFileSync(wsdlPath, "utf8");

const connect = async () => {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("База данных запущена по адресу:", MONGO_URL);

    app.listen(PORT, () => {
      console.log("SOAP сервер запущен на порту:", PORT);
      console.log(`WSDL доступен по адресу: http://localhost:${PORT}/wsdl`);
      console.log(`SOAP endpoint: http://localhost:${PORT}/soap`);

      soap.listen(app, "/soap", ParrotsServiceImpl, xml);

      app.get("/wsdl", (_req, res) => {
        res.type("application/xml");
        res.send(xml);
      });

      app.get("/", (_req, res) => {
        res.send(`
          <html>
            <head>
              <title>SOAP Parrots Service</title>
              <style>
                body { font-family: Arial, sans-serif; max-width: 800px; margin: 50px auto; padding: 20px; }
                h1 { color: #333; }
                a { color: #0066cc; text-decoration: none; }
                a:hover { text-decoration: underline; }
                .info { background: #f0f0f0; padding: 15px; border-radius: 5px; margin: 20px 0; }
              </style>
            </head>
            <body>
              <h1>SOAP Parrots Service</h1>
              <div class="info">
                <p><strong>WSDL:</strong> <a href="/wsdl">http://localhost:${PORT}/wsdl</a></p>
                <p><strong>Endpoint:</strong> http://localhost:${PORT}/soap</p>
                <p><strong>Test Client:</strong> <a href="/client.html">Open Test Client</a></p>
              </div>
              <h2>Available Operations:</h2>
              <ul>
                <li>GetAllUsers</li>
                <li>GetUserById</li>
                <li>CreateUser</li>
                <li>DeleteUser</li>
                <li>GetAllParrots</li>
                <li>GetParrotById</li>
                <li>GetParrotsByUserId</li>
                <li>CreateParrot</li>
                <li>UpdateParrot</li>
                <li>DeleteParrot</li>
              </ul>
            </body>
          </html>
        `);
      });
    });
  } catch (error) {
    console.error("Ошибка подключения:", error);
    process.exit(1);
  }
};

connect();
