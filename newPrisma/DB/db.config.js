// import { PrismaClient } from '../generated/prisma/index.js';

// const prisma = new PrismaClient({
//   log: ["query", "info", "warn", "error"],
// });

// export default prisma;


// import { PrismaClient } from "../generated/prisma/index.js";
// import dotenv from "dotenv";

// dotenv.config();

// const prisma = new PrismaClient({
//   datasources: {
//     db: {
//       url: process.env.DATABASE_URL,
//     },
//   },
// });

// export default prisma;


// import { PrismaClient } from "../generated/prisma/index.js";
// const prisma = new PrismaClient(); // ❗ no options here

// export default prisma;

// import { PrismaClient } from "@prisma/client";
// import { Pool } from "pg";
// import { PrismaPg } from "@prisma/adapter-pg";

// const pool = new Pool({
//   connectionString: process.env.DATABASE_URL,
// });

// const adapter = new PrismaPg(pool);

// const prisma = new PrismaClient({
//   adapter, // ✅ this satisfies Prisma 7 "client" engine
// });

// export default prisma;
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient(); // no adapter, no options

export default prisma;