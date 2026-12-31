import { Request, Response } from "express";
import { createCategory, listCategories } from "../services/categories.service.js";

export function getAllCategories(_req: Request, res: Response): void {
  const data = listCategories();
  res.json(data);
}

export function postCategory(req: Request, res: Response): void {
  try {
    const { name } = req.body as { name?: string };
    const created = createCategory(name ?? "");
    res.status(201).json(created);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Erreur invalide";
    res.status(400).json({ error: message });
  }
}