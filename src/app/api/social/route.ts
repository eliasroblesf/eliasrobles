import { NextResponse } from "next/server";
import { DEFAULT_SOCIAL_LINKS, readCmsStore } from "@/lib/cms";

export const dynamic = "force-dynamic";

export async function GET() {
  const store = await readCmsStore();
  return NextResponse.json(
    { socialLinks: store.socialLinks || DEFAULT_SOCIAL_LINKS },
    { headers: { "Cache-Control": "no-store" } }
  );
}
