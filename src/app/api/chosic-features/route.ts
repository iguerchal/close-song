import { NextResponse } from "next/server";
import { getChosicAudioFeatures } from "@/lib/chosic";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const track = searchParams.get("track");
    const artist = searchParams.get("artist");

    if (!track || !artist) {
        return NextResponse.json({ error: "Missing track or artist parameters" }, { status: 400 });
    }

    try {
        const features = await getChosicAudioFeatures(track, artist);
        return NextResponse.json({ features });
    } catch (error: any) {
        console.error("Chosic features error:", error);
        return NextResponse.json({ error: error.message || "Failed to fetch features" }, { status: 500 });
    }
}
