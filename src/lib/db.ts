import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.js";

const adapter = new PrismaPg(process.env.DATABASE_URL!);

export const prismaClient = new PrismaClient({ adapter });
