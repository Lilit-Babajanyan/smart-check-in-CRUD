import express from "express";
import sequelize, { dbConnection } from "./config/db.js";
import "./models/student.model.js";
import studentRoutes from "./routes/student.routes.js";
import cors from "cors";

const app = express();
const PORT = Number(process.env.PORT ?? "3000");

app.use(express.json());
app.use(cors({
    origin: "http://localhost:3001"
}));

app.use("/students", studentRoutes);

await dbConnection();

await sequelize.sync();

console.log("Database synchronized successfully");

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
