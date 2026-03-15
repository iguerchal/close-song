import OpenAI from "openai";

const openai = process.env.OPENAI_API_KEY
    ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
    : null;

const FILTER_RULES_MAP: Record<string, string> = {
    "meme_artiste": "Même Artiste: NON NÉGOCIABLE. Les morceaux doivent être d'au moins un des artistes principaux de la piste de base (s'il y a un featuring, n'importe lequel des artistes est valide). Limite de 10 recommandations levée : si l'artiste n'a que 3 bons morceaux pertinents, n'en renvoyer que 3. Ignorer les noms de collectifs ou producteurs s'ils n'ont pas de discographie propre pertinente.",
    "artistes_similaires": "Artistes Similaires: Exclure l'artiste original. Sélectionner uniquement des artistes ayant de fortes similarités musicales ou d'audience avec la base.",
    "meme_genre": "Même Genre Principal: NON NÉGOCIABLE. Le genre principal doit être identique (ex: Rap, Rock, Électro).",
    "meme_sous_genre": "Même Sous-genre exact: NON NÉGOCIABLE. Le sous-genre doit correspondre précisément (ex: Drill UK, Shoegaze, Synthwave).",
    "meme_annee": "Sortis la même année: NON NÉGOCIABLE. L'année de sortie doit être exactement la même que celle du morceau de base.",
    "meme_decennie": "Même décennie: NON NÉGOCIABLE. Le morceau de recommandation doit être sorti dans la même décennie.",
    "style_instru": "Même style d'Instrumentale: L'arrangement doit être similaire (ex: acoustique, synthétique, etc).",
    "instru_dominant": "Même Instrument dominant: NON NÉGOCIABLE. L'instrument principal doit être central dans la piste recommandée.",
    "meme_bpm": "Même Tempo / BPM: Flexible : +/- 5 BPM par rapport à la piste de référence.",
    "meme_tonalite": "Même Tonalité / Clé: La clé musicale doit être identique ou harmoniquement compatible.",
    "type_production": "Type de Production: La qualité et le mixage doivent être similaires (Lo-Fi, studio, etc).",
    "genre_instru": "Même genre d'instrumentale: Le beat/instru doit appartenir au même sous-style.",
    "energie": "Même Énergie: Flexible : la variance d'énergie globale doit être de +/- 15% maximum.",
    "danceability": "Même Danceability: Flexible : la variance doit être de +/- 15% maximum.",
    "humeur": "Même Humeur / Mood: La valence émotionnelle doit correspondre.",
    "type_voix": "Même type de Voix: Mêmes caractéristiques vocales.",
    "sexe_voix": "Même Voix (M/F): Le chant principal (si existant) doit être du même genre.",
    "instrumental": "100% Instrumental: NON NÉGOCIABLE. La piste ne doit contenir aucune parole ni chant.",
    "acapella": "Acapella: NON NÉGOCIABLE. Exclusivement la voix.",
    "langue": "Même Langue des paroles: NON NÉGOCIABLE. La langue doit correspondre si la piste contient des paroles.",
    "popularite": "Niveau de popularité: Notoriété similaire (+/- 20 points).",
    "nouveautes": "Nouveautés uniquement: NON NÉGOCIABLE. Morceaux sortis au cours des 12 derniers mois maximum.",
    "classiques": "Classiques uniquement: NON NÉGOCIABLE. Morceaux ayant au moins 15 ans d'ancienneté et un fort impact culturel.",
};

export async function getRecommendationsFromAI(
    seedTrack: any,
    lastFmInfo: any,
    chosicData: any,
    selectedFilters: string[]
) {
    if (!openai) {
        throw new Error("OpenAI is not configured");
    }

    const systemPrompt = `You are an elite, highly knowledgeable music curator AI.
Your sole purpose is to discover and recommend real, existing music tracks based on a given seed track and strict user constraints.

CRITICAL RULES:
1. NO HALLUCINATIONS: Every recommended track must be a real, verifiable song available on major platforms like Deezer or Apple Music. Do not invent tracks or attribute real tracks to the wrong artists.
2. FILTER RULES ARE ABSOLUTE: If a user applied a filter marked "NON NÉGOCIABLE", you must NEVER break this rule. If obeying the rules means finding fewer than 10 tracks, that is completely fine. Accuracy > Quantity.
3. OUTPUT FORMAT: You must output ONLY a valid JSON object with a single root key "recommendations" containing UP TO 10 track objects.

Expected JSON schema per track object:
{
  "title": "Exact Title of the Song",
  "artist": "Primary Artist Name",
  "reason": "A punchy, max 12-word explanation detailing exactly how it matches the user's explicit filters and the seed track.",
  "matchedFilters": ["array of filter IDs (e.g., 'meme_genre', 'danceability') that this track successfully validates"]
}

FEW-SHOT EXAMPLE (For strict limits):
If the user asks for "meme_artiste" for an underground artist with only 4 songs, return:
{
  "recommendations": [
    { "title": "Song 1", "artist": "Underground Artist", "reason": "...", "matchedFilters": ["meme_artiste"] },
    { "title": "Song 2", "artist": "Underground Artist", "reason": "...", "matchedFilters": ["meme_artiste"] },
    { "title": "Song 3", "artist": "Underground Artist", "reason": "...", "matchedFilters": ["meme_artiste"] }
  ]
}
NEVER hallucinate fake songs just to reach 10.`;

    const genresTags = lastFmInfo?.track?.toptags?.tag?.length > 0
        ? lastFmInfo.track.toptags.tag.map((t: any) => t.name).join(", ")
        : "Not explicitly defined";

    const chosicStats = chosicData ? `
- Tempo/BPM: ${chosicData.tempo}
- Key/Mode: ${chosicData.key}
- Energy: ${chosicData.energy} / 1.0
- Danceability: ${chosicData.danceability} / 1.0
- Valence (Mood): ${chosicData.valence} / 1.0 (closer to 1.0 is happier)` : "No precise audio features available";

    const artistNames = seedTrack.artists?.map((a: any) => a.name).join(", ") || "Unknown Artist";

    const explicitFilterRules = selectedFilters.map(filterId => {
        return `- [${filterId}]: ${FILTER_RULES_MAP[filterId] || filterId}`;
    });

    const userPrompt = `I need up to 10 track recommendations based on the following seed song.

SEED TRACK:
- Title: "${seedTrack.name}"
- Artists: ${artistNames}
- Genres/Vibe: ${genresTags}
- Popularity: ${seedTrack.popularity}/100
- Release Date: ${seedTrack.album?.release_date || "Unknown"}
${chosicStats}

USER APPLIED FILTERS (STRICT COMBINATION):
These specific filters have been selected by the user. You MUST guarantee that every single recommendation clearly embodies these traits according to their exact rules:
${explicitFilterRules.length > 0 ? explicitFilterRules.join("\n") : "No special filters applied, just find similar songs"}

Proceed to generate the JSON.`;

    const completion = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt }
        ],
        response_format: { type: "json_object" },
        temperature: 0.7,
    });

    const content = completion.choices[0].message.content;
    if (!content) return { recommendations: [] };

    try {
        const parsed = JSON.parse(content);
        return parsed;
    } catch (e) {
        console.error("OpenAI JSON Parse Error:", e, content);
        return { recommendations: [] };
    }
}
