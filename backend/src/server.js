import "dotenv/config";
import express from "express";
import cors from "cors";
import auth from "./utils/auth.js";
import { dbConnection } from "./db/db_client.js";
import { toNodeHandler } from "better-auth/node";

const app = express();

// Just checking the if db is connected, it will throw an error if not
await dbConnection.query("SELECT 1");

app.all("/api/auth/{*any}", toNodeHandler(auth));
app.use(cors());

app.use(express.json());
app.get("/", (req, res) => {
  res.json({ message: "woks" });
});

app.listen(process.env.PORT | 3000, () => {
  console.log("Listening on: " + process.env.BETTER_AUTH_URL);
});
