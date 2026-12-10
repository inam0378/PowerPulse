import { NextResponse } from "next/server";
import { getSettings } from "@/lib/data";

// Public, read-only: the launch offer counter shown on the website.
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const { launchOffer } = await getSettings();
    const total = Math.max(1, Math.round(Number(launchOffer.totalSeats) || 100));
    const sold = Math.min(total, Math.max(0, Math.round(Number(launchOffer.licensesSold) || 0)));
    return NextResponse.json({ sold, total }, { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } });
  } catch {
    return NextResponse.json({ sold: null, total: 100 }, { status: 200 });
  }
}
