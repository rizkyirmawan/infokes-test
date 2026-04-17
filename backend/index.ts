import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";
import { folderRoutes } from "./src/routes/folder.routes";

const app = new Elysia().use(cors()).use(folderRoutes);

app.listen(3000);

console.log("Server running at http://localhost:3000");
