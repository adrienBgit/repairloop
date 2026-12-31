import { addCategory, getCategories } from "../repositories/store.repository.js";
import { Category } from "../models/types.js";

export function listCategories(): Category[] {
  return getCategories();
}

export function createCategory(name: string): Category {
  const trimmed = nom.trim();
  if (!trimmed) {
    throw new Error("Le nom de catégorie est obligatoire");
  }
}