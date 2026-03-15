import { NextResponse } from "next/server";
import { searchDeezerTrack } from "@/lib/deezer";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q");
    const artist = searchParams.get("artist");
    const track = searchParams.get("track");

    if (!query && (!artist || !track)) {
        return NextResponse.json({ error: "Missing query parameter or artist/track" }, { status: 400 });
    }

    try {
        const tracks = await searchDeezerTrack(query || "", artist || undefined, track || undefined);
        return NextResponse.json({ tracks });
    } catch (error: any) {
        console.error("Track search error:", error);
        return NextResponse.json({ error: error.message || "Failed to search track" }, { status: 500 });
    }
}
