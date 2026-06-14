import type Category from "../types/category";


const BASE_URL = "http://localhost:3000/api/categories";

export default async function getCategories(): Promise<Category[]> {
  const res = await fetch(BASE_URL, {
    headers: {
      "Content-Type": "application/json"
    }
  })

  if (!res.ok) {
    throw new Error("Cannot get categories");
  }

  return res.json();
}

export async function createCategory(name: string): Promise<Category> {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      category: {
        name: name
      }
    })
  });

  return res.json();
}