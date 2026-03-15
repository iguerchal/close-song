export async function getChosicAudioFeatures(trackName: string, artistName: string) {
    try {
        const query = `${trackName} ${artistName}`;
        const url = `https://chosic.com/api/songs/get-songs`;

        const response = await fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                search: query,
            }),
        });

        if (!response.ok) {
            throw new Error(`Chosic API failed with status ${response.status}`);
        }

        const data = await response.json();

        // Chosic usually returns an array under "songs" or similar. We need the exact structure.
        // Assuming data is an array or has a "songs" array. Let's take the first one.
        const songs = Array.isArray(data) ? data : data?.songs || data?.data;

        if (songs && songs.length > 0) {
            return songs[0]; // Returns audio features like tempo, energy, danceability, valence, key
        }

        return null; // Not found
    } catch (error) {
        console.error("Failed to fetch Chosic Audio Features:", error);
        return null;
    }
}
