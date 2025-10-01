import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { z } from "zod";

const QuerySchema = z.object({
  query: z.string().optional().default(""),
  sort: z.enum(["asc", "desc"]).optional().default("desc"),
});

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const parsed = QuerySchema.parse({
      query: searchParams.get("query") || "",
      sort: searchParams.get("sort") || "desc",
    });

    const filePath = path.join(process.cwd(), "src", "data", "articles.json");
    const raw = fs.readFileSync(filePath, "utf-8");
    const articles = JSON.parse(raw);

    const q = parsed.query.toLowerCase().trim();
    let filtered = articles.filter((a) => {
      if (!q) return true;
      return (
        (a.title || "").toLowerCase().includes(q) ||
        (a.summary || "").toLowerCase().includes(q)
      );
    });

    filtered.sort((a, b) => {
      const da = new Date(a.date).getTime();
      const db = new Date(b.date).getTime();
      return parsed.sort === "asc" ? da - db : db - da;
    });

    return NextResponse.json({ total: filtered.length, data: filtered });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: err.message || "Invalid request" },
      { status: 400 }
    );
  }
}
