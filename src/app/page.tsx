"use client";

import { useState, useRef, useEffect } from "react";
import FilterPanel from "./FilterPanel";
import { useSearchStore } from "../store/searchStore";

export default function Home() {
  const { searchQuery, setSearchQuery, analyze, recommendations, isLoading, seedTrack } = useSearchStore();

  const [playingTrackId, setPlayingTrackId] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isFetchingSuggestions, setIsFetchingSuggestions] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (!searchQuery || searchQuery.trim().length === 0) {
        setSuggestions([]);
        return;
      }
      setIsFetchingSuggestions(true);
      try {
        const res = await fetch(`/api/deezer-search?q=${encodeURIComponent(searchQuery)}`);
        if (res.ok) {
          const { tracks } = await res.json();
          setSuggestions(tracks || []);
        }
      } catch (error) {
        console.error("Failed to fetch suggestions", error);
      } finally {
        setIsFetchingSuggestions(false);
      }
    };

    const timeoutId = setTimeout(fetchSuggestions, 300);
    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  const handlePlayPreview = (trackId: string, previewUrl: string | undefined) => {
    if (!previewUrl) {
      console.warn("No preview available for this track");
      return;
    }

    if (playingTrackId === trackId) {
      // Toggle off
      audioRef.current?.pause();
      setPlayingTrackId(null);
    } else {
      // Toggle on
      if (audioRef.current) {
        audioRef.current.pause();
      }
      const newAudio = new Audio(previewUrl);
      newAudio.play().catch(e => console.error("Audio play blocked", e));
      newAudio.addEventListener('ended', () => setPlayingTrackId(null));
      audioRef.current = newAudio;
      setPlayingTrackId(trackId);
    }
  };


  return (
    <div className="relative flex min-h-screen w-full flex-col bg-space-gradient overflow-x-hidden pb-24">
      {/* Header */}
      <header className="sticky top-0 z-50 px-4 py-4 glassmorphism flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="text-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-3xl">music_note</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-white">Close Song</h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/20 border border-primary/30">
            <span className="material-symbols-outlined text-primary text-sm">verified</span>
            <span className="text-xs font-bold text-primary uppercase tracking-wider">Premium</span>
          </div>
          <div className="w-10 h-10 rounded-full border-2 border-primary/50 overflow-hidden">
            <img className="w-full h-full object-cover" alt="User profile avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDp5ndXXIP7sEgppxM2vvMZx1dPmY0AnUUF8DYFjHVgP8f3r9_mCOU6KJjiiOy9-KRhmY5wFswkW7TPLXYb0mDDNPLeyKYPfKD94UVXCjpD8owjepiz_ehhP9jv6ziZvjoJ-mNEpubqRAzPF2CuN9MFQyIN5BLVkt_dbWAh4NJ8yQnJZezZ_33EdEUaMKVh_FiburDjO7ocGOP26J65WkW7xzpv-GChyG8CtjiinGgeXudGmAG2v4S3bRpVHexL0p62x09d-2icVa0" />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="px-4 py-8 flex flex-col items-center">
        <div ref={containerRef} className="w-full max-w-md relative group z-40">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative flex items-center bg-[#1a1122] rounded-xl border border-white/10 p-1.5 focus-within:neon-border">
            <span className="material-symbols-outlined text-slate-400 ml-3">search</span>
            <input
              className="w-full bg-transparent border-none outline-none focus:ring-0 text-white placeholder-slate-500 py-3 px-3"
              placeholder="Enter a song name or artist..."
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  setShowSuggestions(false);
                  analyze();
                }
              }}
            />
            <button
              onClick={() => {
                setShowSuggestions(false);
                analyze();
              }}
              disabled={isLoading || !searchQuery}
              className="bg-primary hover:bg-primary/90 disabled:opacity-50 text-white px-5 py-2.5 rounded-lg font-bold text-sm transition-all flex items-center gap-2 shrink-0"
            >
              <span>{isLoading ? "Analyzing..." : "Analyze"}</span>
              <span className="material-symbols-outlined text-sm">{isLoading ? "hourglass_empty" : "auto_awesome"}</span>
            </button>
          </div>

          {/* Autocomplete Suggestions */}
          {showSuggestions && searchQuery.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-[#1a1122]/95 backdrop-blur-md rounded-xl border border-white/10 shadow-2xl overflow-hidden">
              {isFetchingSuggestions && suggestions.length === 0 ? (
                <div className="p-4 text-center text-slate-400 text-sm flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined animate-spin text-sm">cycle</span>
                  Searching...
                </div>
              ) : suggestions.length > 0 ? (
                <ul className="max-h-72 overflow-y-auto custom-scrollbar">
                  {suggestions.map((track) => (
                    <li
                      key={track.id}
                      className="flex items-center gap-3 p-3 hover:bg-white/5 cursor-pointer transition-colors border-b border-white/5 last:border-none"
                      onClick={() => {
                        setSearchQuery(`${track.name} - ${track.artists[0]?.name}`);
                        setShowSuggestions(false);
                        analyze(track);
                      }}
                    >
                      <img src={track.album?.images?.[0]?.url || "https://placehold.co/40"} alt={track.name} className="w-10 h-10 rounded-md object-cover flex-shrink-0" />
                      <div className="flex flex-col overflow-hidden">
                        <span className="text-white text-sm font-medium truncate">{track.name}</span>
                        <span className="text-slate-400 text-xs truncate">{track.artists?.[0]?.name}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="p-4 text-center text-slate-500 text-sm">No track found</div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* AI Parameters */}
      <FilterPanel />

      {/* Results Grid */}
      <section className="px-4 space-y-4">
        {seedTrack && !isLoading && (
          <>
            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest px-1">Selected Track</h2>
            <div className="glassmorphism rounded-xl overflow-hidden p-4 group border border-primary/30 relative">
              <div className="absolute inset-0 bg-primary/5"></div>
              <div className="relative flex gap-4">
                <div
                  className="relative h-24 w-24 shrink-0 rounded-lg overflow-hidden group-hover:scale-105 transition-transform duration-300 cursor-pointer group"
                  onClick={() => handlePlayPreview(seedTrack.id, seedTrack.preview)}
                >
                  {/* Using deezer track album structure we mapped */}
                  <img className="w-full h-full object-cover" alt="Album art" src={seedTrack.album?.images?.[0]?.url || "https://placehold.co/100"} />
                  <div className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity ${playingTrackId === seedTrack.id ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}>
                    <span className={`material-symbols-outlined text-white text-4xl shadow-lg ${playingTrackId === seedTrack.id ? "animate-pulse text-primary" : ""}`}>
                      {playingTrackId === seedTrack.id ? "pause_circle" : "play_circle"}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col justify-center overflow-hidden">
                  <h4
                    className="text-white font-bold truncate cursor-pointer hover:underline hover:text-primary transition-colors"
                    onClick={() => {
                      window.open(seedTrack.deezer_link || `https://www.deezer.com/search/${encodeURIComponent(seedTrack.name + " " + seedTrack.artists?.[0]?.name)}`, '_blank');
                    }}
                    title="Ouvrir le titre complet dans une nouvelle fenêtre"
                  >
                    {seedTrack.name}
                  </h4>
                  <p className="text-slate-400 text-sm truncate mb-2">{seedTrack.artists?.[0]?.name}</p>
                  <div className="bg-white/10 border border-white/20 rounded-lg px-2 py-1 flex items-center gap-1.5 w-fit">
                    <span className="material-symbols-outlined text-[14px] text-white">album</span>
                    <span className="text-[10px] font-medium text-slate-300 line-clamp-1">Base Song</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent my-4"></div>
          </>
        )}

        <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest px-1">Top Discoveries</h2>

        {recommendations.length === 0 && !isLoading && (
          <div className="text-center text-slate-400 py-8">
            <span className="material-symbols-outlined text-4xl mb-2 opacity-50">music_note</span>
            <p className="text-sm">Enter a song to get AI recommendations</p>
          </div>
        )}

        {recommendations.map((rec, idx) => (
          <div key={idx} className="glassmorphism rounded-xl overflow-hidden p-4 group">
            <div className="flex gap-4">
              <div
                className="relative h-24 w-24 shrink-0 rounded-lg overflow-hidden flex-none group-hover:scale-105 transition-transform duration-300 cursor-pointer group"
                onClick={() => handlePlayPreview(rec.deezerData?.id || rec.title, rec.deezerData?.preview)}
              >
                <img className="w-full h-full object-cover" alt="Album art" src={rec.deezerData?.album?.images[0]?.url || "https://placehold.co/100"} />
                <div className={`absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity ${(playingTrackId === (rec.deezerData?.id || rec.title)) ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}>
                  <span className={`material-symbols-outlined text-white text-4xl shadow-lg ${(playingTrackId === (rec.deezerData?.id || rec.title)) ? "animate-pulse text-primary" : ""}`}>
                    {(playingTrackId === (rec.deezerData?.id || rec.title)) ? "pause_circle" : "play_circle"}
                  </span>
                </div>
              </div>
              <div className="flex flex-col justify-center overflow-hidden">
                <h4
                  className="text-white font-bold truncate cursor-pointer hover:underline hover:text-primary transition-colors"
                  onClick={() => {
                    window.open(rec.deezerData?.deezer_link || `https://www.deezer.com/search/${encodeURIComponent(rec.deezerData?.name || rec.title)}`, '_blank');
                  }}
                  title="Ouvrir le titre complet dans une nouvelle fenêtre"
                >
                  {rec.deezerData?.name || rec.title}
                </h4>
                <p className="text-slate-400 text-sm truncate mb-2">{rec.deezerData?.artists?.[0]?.name || rec.artist}</p>
                <div className="flex gap-2 flex-wrap">
                  <div className="bg-primary/10 border border-primary/20 rounded-lg px-2 py-1 flex items-center gap-1.5 w-fit">
                    <span className="material-symbols-outlined text-[14px] text-primary">auto_awesome</span>
                    <span className="text-[10px] font-medium text-slate-300 line-clamp-2">{rec.reason}</span>
                  </div>
                  {rec.matchedFilters && rec.matchedFilters.length > 0 && (
                    <div className="bg-green-500/10 border border-green-500/30 rounded-lg px-2 py-1 flex items-center gap-1.5 w-fit" title={`Filtres validés: ${rec.matchedFilters.join(', ')}`}>
                      <span className="material-symbols-outlined text-[12px] text-green-400">task_alt</span>
                      <span className="text-[10px] font-bold text-green-400">{rec.matchedFilters.length} Critères</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Bottom NavBar */}
      <nav className="fixed bottom-0 left-0 right-0 glassmorphism border-t border-white/10 z-50">
        <div className="max-w-md mx-auto px-6 sm:px-8 py-3 flex justify-between items-center">
          <button className="flex flex-col items-center gap-1 text-primary cursor-pointer hover:text-primary transition-colors p-2">
            <span className="material-symbols-outlined fill-1">explore</span>
            <span className="text-[10px] font-bold uppercase">Discover</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-slate-400 cursor-pointer hover:text-white transition-colors p-2">
            <span className="material-symbols-outlined">library_music</span>
            <span className="text-[10px] font-bold uppercase">Library</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-slate-400 cursor-pointer hover:text-white transition-colors p-2">
            <span className="material-symbols-outlined">trending_up</span>
            <span className="text-[10px] font-bold uppercase">Trends</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-slate-400 cursor-pointer hover:text-white transition-colors p-2">
            <span className="material-symbols-outlined">person</span>
            <span className="text-[10px] font-bold uppercase">Profile</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
