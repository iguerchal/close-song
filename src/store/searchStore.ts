import { create } from "zustand";

interface SearchState {
    searchQuery: string;
    selectedFilters: string[];
    seedTrack: any | null;
    lastFmInfo: any | null;
    chosicData: any | null;
    recommendations: any[];
    isLoading: boolean;
    setSearchQuery: (query: string) => void;
    toggleFilter: (filterId: string) => void;
    setRecommendations: (recs: any[]) => void;
    analyze: (explicitTrack?: any) => Promise<void>;
}

export const useSearchStore = create<SearchState>((set, get) => ({
    searchQuery: "",
    selectedFilters: ["meme_genre", "meme_artiste"],
    seedTrack: null,
    lastFmInfo: null,
    chosicData: null,
    recommendations: [],
    isLoading: false,

    setSearchQuery: (query) => set({ searchQuery: query }),

    toggleFilter: (filterId) => {
        set((state) => ({
            selectedFilters: state.selectedFilters.includes(filterId)
                ? state.selectedFilters.filter((id) => id !== filterId)
                : [...state.selectedFilters, filterId],
        }));
    },

    setRecommendations: (recs) => set({ recommendations: recs }),

    analyze: async (explicitTrack?: any) => {
        const { searchQuery, selectedFilters } = get();
        if (!searchQuery && !explicitTrack) return;

        set({ isLoading: true, seedTrack: null, lastFmInfo: null, chosicData: null, recommendations: [] });

        try {
            let seedTrack = explicitTrack;

            if (!seedTrack) {
                const deezerRes = await fetch(`/api/deezer-search?q=${encodeURIComponent(searchQuery)}`);
                if (!deezerRes.ok) throw new Error("Search failed");
                const { tracks } = await deezerRes.json();

                seedTrack = tracks[0];
                if (!seedTrack) throw new Error("No track found");
            }

            // Update search query strictly to what was found
            const artistName = seedTrack.artists?.[0]?.name || "";
            const trackName = seedTrack.name || "";
            set({ seedTrack, searchQuery: `${trackName} - ${artistName}` });
            const lastFmRes = await fetch(`/api/lastfm-info?artist=${encodeURIComponent(artistName)}&track=${encodeURIComponent(trackName)}`);
            let lastFmInfo = null;
            if (lastFmRes.ok) {
                const data = await lastFmRes.json();
                lastFmInfo = data.info;
                set({ lastFmInfo });
            }

            const chosicRes = await fetch(`/api/chosic-features?artist=${encodeURIComponent(artistName)}&track=${encodeURIComponent(trackName)}`);
            let chosicData = null;
            if (chosicRes.ok) {
                const data = await chosicRes.json();
                chosicData = data.features;
                set({ chosicData });
            }

            const aiRes = await fetch(`/api/ai-recommend`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    seedTrack,
                    lastFmInfo,
                    chosicData,
                    selectedFilters,
                }),
            });

            if (!aiRes.ok) throw new Error("AI recommendation failed");
            const { recommendations } = await aiRes.json();

            const detailedRecs = await Promise.all(
                recommendations.map(async (rec: any) => {
                    try {
                        // 1. Recherche avancée stricte
                        const advanceSearchRes = await fetch(`/api/deezer-search?artist=${encodeURIComponent(rec.artist)}&track=${encodeURIComponent(rec.title)}`);
                        if (advanceSearchRes.ok) {
                            const { tracks } = await advanceSearchRes.json();
                            if (tracks && tracks.length > 0) {
                                return { ...rec, deezerData: tracks[0] };
                            }
                        }

                        // 2. Fallback recherche floue (avec validation)
                        const fallbackSearchRes = await fetch(`/api/deezer-search?q=${encodeURIComponent(rec.title + " " + rec.artist)}`);
                        if (fallbackSearchRes.ok) {
                            const { tracks } = await fallbackSearchRes.json();
                            if (tracks && tracks.length > 0) {
                                const foundArtist = (tracks[0].artists?.[0]?.name || "").toLowerCase();
                                const expectedArtist = (rec.artist || "").toLowerCase();
                                if (foundArtist.includes(expectedArtist) || expectedArtist.includes(foundArtist)) {
                                    return { ...rec, deezerData: tracks[0] };
                                }
                            }
                        }
                    } catch (e) {
                        console.error("Failed to fetch metadata for", rec.title);
                    }
                    // Morceau introuvable ou faux positif
                    return { ...rec, deezerData: null };
                })
            );

            // Filtrage des morceaux sans audio réel et Tri par nombre de filtres validés
            const validRecs = detailedRecs.filter((rec) => rec.deezerData !== null);
            validRecs.sort((a, b) => {
                const scoreA = Array.isArray(a.matchedFilters) ? a.matchedFilters.length : 0;
                const scoreB = Array.isArray(b.matchedFilters) ? b.matchedFilters.length : 0;
                return scoreB - scoreA;
            });

            set({ recommendations: validRecs });
        } catch (error) {
            console.error("Analysis failed:", error);
        } finally {
            set({ isLoading: false });
        }
    }
}));
