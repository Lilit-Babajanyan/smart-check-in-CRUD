import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME!,
  process.env.DB_USER!,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST ?? "localhost",
    port: Number(process.env.DB_PORT ?? "5432"),
    dialect: "postgres",
    logging: console.log,
  },
);

export const dbConnection = async (): Promise<void> => {
  try {
    await sequelize.authenticate();
    console.log("DB connected successfully");
  } catch (error) {
    console.log("DB connection is failed", error);
    throw error;
  }
};

export default sequelize;
