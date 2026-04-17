import { Elysia } from "elysia";
import { getFolders, getFolderChildren } from "../services/folder.service";

export const folderRoutes = new Elysia();

folderRoutes.get("/api/v1/folders", async () => {
  return await getFolders();
});

folderRoutes.get("/api/v1/folders/:id/children", async ({ params }) => {
  const id = Number(params.id);
  return await getFolderChildren(id);
});
