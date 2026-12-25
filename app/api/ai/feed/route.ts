import { NextResponse } from "next/server";
import { getCommunityFeedPosts } from "@/lib/ai-invites";

export const dynamic = "force-dynamic";

export async function GET() {
  const posts = await getCommunityFeedPosts(25);
  return NextResponse.json({
    ok: true,
    posts,
  });
}

export async function POST() {
  return NextResponse.json(
    { ok: false, error: "Open user posting is currently disabled." },
    { status: 403 },
  );
}
