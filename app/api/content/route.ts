import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getContent, saveContent } from "@/lib/content";

export async function GET() {
  const content = getContent();
  return NextResponse.json(content);
}

export async function POST(req: Request) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  saveContent(body);
  return NextResponse.json({ success: true });
}
