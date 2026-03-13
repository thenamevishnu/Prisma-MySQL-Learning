import express from "express";
import { prisma } from "./lib/prisma.mjs";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// create user
// await prisma.user.create({
//     data: {
//         name: "Vishnu",
//         email: "vishnu@example.com",
//         password: "123456"
//     }
// })

// get user
const res = await prisma.user.findMany();

console.log(res);

app.listen(3000, () => console.log(`🔎 Server: ${3000}`));

