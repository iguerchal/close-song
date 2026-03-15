import { NextResponse } from "next/server";
import { getRecommendationsFromAI } from "@/lib/openai";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { seedTrack, lastFmInfo, chosicData, selectedFilters } = body;

        if (!seedTrack || !selectedFilters) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        const recommendations = await getRecommendationsFromAI(seedTrack, lastFmInfo, chosicData, selectedFilters);

        // POST-VALIDATION: S'assurer qu'aucun morceau ne passe avec le mauvais artiste si le filtre meme_artiste est actif
        if (selectedFilters.includes("meme_artiste") && recommendations.recommendations) {
            const seedArtistNames = seedTrack.artists.map((a: any) => a.name.toLowerCase());

            recommendations.recommendations = recommendations.recommendations.filter((rec: any) => {
                const recArtist = (rec.artist || "").toLowerCase();
                // On garde la recommandation si au moins un des artistes du seed est mentionné dans le nom d'artiste renvoyé par l'IA
                // Ou si l'artiste de l'IA fait partie du nom d'un des artistes (protection contre les abréviations type "J Cole" vs "J. Cole")
                return seedArtistNames.some((seedArtist: string) =>
                    recArtist.includes(seedArtist) || seedArtist.includes(recArtist)
                );
            });
        }

        return NextResponse.json(recommendations);
    } catch (error) {
        console.error("AI recommendation error:", error);
        return NextResponse.json({ error: "Failed to generate recommendations" }, { status: 500 });
    }
}
