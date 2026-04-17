import { getAllFolders, getChildren } from "../repositories/folder.repository";

export const getFolders = async () => {
  return await getAllFolders();
};

export const getFolderChildren = async (id: number) => {
  return await getChildren(id);
};
