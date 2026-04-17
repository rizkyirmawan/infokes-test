import { db } from "../db/mysql";

export const getAllFolders = async () => {
  const [rows] = await db.query("SELECT * FROM folders ORDER BY name");
  return rows;
};

export const getChildren = async (parentId: number) => {
  const [rows] = await db.query(
    "SELECT * FROM folders WHERE parent_id = ? ORDER BY name",
    [parentId],
  );

  return rows;
};
