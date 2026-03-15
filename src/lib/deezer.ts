export async function searchDeezerTrack(query: string, strictArtist?: string, strictTrack?: string) {
    let deezerQuery = query;
    if (strictArtist && strictTrack) {
        deezerQuery = `artist:"${strictArtist}" track:"${strictTrack}"`;
    }

    const response = await fetch(
        `https://api.deezer.com/search?q=${encodeURIComponent(deezerQuery)}&limit=5`
    );

    if (!response.ok) {
        const errorText = await response.text();
        console.error("Deezer Search API error:", errorText);
        throw new Error(`Failed to search Deezer track: ${errorText}`);
    }

    const data = await response.json();

    if (!data.data) {
        return [];
    }

    // Map Deezer response to an object format similar to what we used for Spotify
    // to minimize frontend changes
    return data.data.map((track: any) => ({
        id: track.id,
        name: track.title,
        artists: [{ name: track.artist.name }],
        album: {
            images: [{ url: track.album.cover_xl || track.album.cover_medium || track.album.cover }],
        },
        popularity: track.rank ? Math.min(100, Math.floor(track.rank / 10000)) : 50,
        deezer_link: track.link,
        preview: track.preview
    }));
}
