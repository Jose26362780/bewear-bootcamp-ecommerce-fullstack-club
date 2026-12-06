"use server";

import { db } from "@/db";

export async function getCategories() {
  const categories = await db.query.categoryTable.findMany({});
  return categories;
}
