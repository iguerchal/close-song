import { NextResponse } from "next/server";
import { getLastFmTrackInfo, getLastFmSimilarTracks } from "@/lib/lastfm";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const artist = searchParams.get("artist");
    const track = searchParams.get("track");

    if (!artist || !track) {
        return NextResponse.json({ error: "Missing artist or track" }, { status: 400 });
    }

    try {
        const info = await getLastFmTrackInfo(artist, track);
        const similar = await getLastFmSimilarTracks(artist, track);
        return NextResponse.json({ info, similar });
    } catch (error) {
        console.error("Last.fm error:", error);
        return NextResponse.json({ error: "Failed to fetch Last.fm data" }, { status: 500 });
    }
}
