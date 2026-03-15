const LASTFM_API_KEY = process.env.LASTFM_API_KEY;

export async function getLastFmTrackInfo(artist: string, track: string) {
    const url = `https://ws.audioscrobbler.com/2.0/?method=track.getInfo&api_key=${LASTFM_API_KEY}&artist=${encodeURIComponent(
        artist
    )}&track=${encodeURIComponent(track)}&format=json`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Failed to fetch Last.fm track info");
    }

    return response.json();
}

export async function getLastFmSimilarTracks(artist: string, track: string) {
    const url = `https://ws.audioscrobbler.com/2.0/?method=track.getsimilar&api_key=${LASTFM_API_KEY}&artist=${encodeURIComponent(
        artist
    )}&track=${encodeURIComponent(track)}&format=json&limit=10`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Failed to fetch Last.fm similar tracks");
    }

    return response.json();
}
