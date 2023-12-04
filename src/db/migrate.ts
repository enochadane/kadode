import { drizzle } from "drizzle-orm/postgres-js";
import { migrate } from "drizzle-orm/postgres-js/migrator";
import postgres from "postgres";

const databaseUrl = drizzle(
  postgres(`${process.env.DB_URL}`, { ssl: "require", max: 1 })
);

const main = async () => {
  try {
    console.log("migration started...");
    await migrate(databaseUrl, { migrationsFolder: "drizzle" });
    console.log("migration ended...");
  } catch (error) {
    console.log(error)
  }
  process.exit(0);
};

main();
