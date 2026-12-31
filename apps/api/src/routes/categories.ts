import { NextResponse } from "next/server";

type Category = { id: string; name: string };

const categoriesStore: Category[] = [];

export async function GET() {
  return NextResponse.json(categoriesStore);
}

export async function POST(request: Request) {
  let body: { name?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Corps JSON invalide" }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  if (!name) {
    return NextResponse.json({ error: "Nom de catégorie requis" }, { status: 400 });
  }

  const id = name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  if (!id || categoriesStore.some((category) => category.id === id)) {
    return NextResponse.json(
      { error: "Catégorie invalide ou déjà existante" },
      { status: 400 }
    );
  }

  const created = { id, name };
  categoriesStore.push(created);
  return NextResponse.json(created, { status: 201 });
}