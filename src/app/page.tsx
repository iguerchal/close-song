export default function Home() {
  return (
    <div className="relative flex h-full w-full flex-col bg-space-gradient overflow-x-hidden pb-24">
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
        <div className="w-full max-w-md relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary to-accent rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative flex items-center bg-[#1a1122] rounded-xl border border-white/10 p-1.5 focus-within:neon-border">
            <span className="material-symbols-outlined text-slate-400 ml-3">search</span>
            <input className="w-full bg-transparent border-none outline-none focus:ring-0 text-white placeholder-slate-500 py-3 px-3" placeholder="Enter a song name or URL" type="text" />
            <button className="bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-lg font-bold text-sm transition-all flex items-center gap-2 shrink-0">
              <span>Analyze</span>
              <span className="material-symbols-outlined text-sm">auto_awesome</span>
            </button>
          </div>
        </div>
      </section>

      {/* AI Parameters */}
      <section className="px-4 mb-8">
        <div className="glassmorphism p-5 rounded-xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">tune</span>
              AI Parameters
            </h3>
            <div className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Similarity Engine v4.2</div>
          </div>
          <div className="flex flex-wrap gap-2 mb-6">
            <button className="px-4 py-2 rounded-full bg-primary text-white text-xs font-semibold flex items-center gap-2">
              Same Genre <span className="material-symbols-outlined text-xs">check</span>
            </button>
            <button className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 text-xs font-semibold flex items-center gap-2 hover:bg-white/10 transition">
              Same BPM
            </button>
            <button className="px-4 py-2 rounded-full bg-primary/20 border border-primary/30 text-primary text-xs font-semibold flex items-center gap-2">
              Same Energy <span className="material-symbols-outlined text-xs">bolt</span>
            </button>
            <button className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-300 text-xs font-semibold flex items-center gap-2 hover:bg-white/10 transition">
              Vocals Only
            </button>
          </div>
          <div className="flex items-center justify-between bg-white/5 rounded-lg p-3">
            <div className="space-y-1">
              <div className="text-xs text-slate-400 font-medium">Similarity Match</div>
              <div className="text-2xl font-bold text-white">98.4<span className="text-sm text-primary ml-1">%</span></div>
            </div>
            <div className="relative w-16 h-16 flex items-center justify-center">
              <span className="material-symbols-outlined text-accent text-4xl opacity-50 absolute">radar</span>
              <div className="w-full h-full border-2 border-accent/20 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Results Grid */}
      <section className="px-4 space-y-4">
        <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest px-1">Top Discoveries</h2>

        {/* Music Card 1 */}
        <div className="glassmorphism rounded-xl overflow-hidden p-4 group">
          <div className="flex gap-4">
            <div className="relative h-24 w-24 shrink-0 rounded-lg overflow-hidden group-hover:scale-105 transition-transform duration-300">
              <img className="w-full h-full object-cover" alt="Album art showing neon waves" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfi0jfa_CGeUEdFw6vZPfsacDvwNIqo-sQzWrrz3woTt4CWgxQ9QxwoYgNzhEH91d5XqvTavnjwS6YMk5d1NzCkkdWSl7wpPWWQByganc3BkrErfHZ7OvctiovJ-NAS_MX-yvSHfajmHST7KA7KzJwtSNqqAjcKZz2eFGfefzJGudpGeR3dj3AC9xYuDRXBBQlKDP2sijR6vmsC8f21GKUynj8rITNEdkkaTp58HewXCdMqkJz2bq2DfciFfSGfqHUn74XtLiBLyc" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="material-symbols-outlined text-white text-4xl">play_circle</span>
              </div>
            </div>
            <div className="flex flex-col justify-center overflow-hidden">
              <h4 className="text-white font-bold truncate">Midnight Drive</h4>
              <p className="text-slate-400 text-sm truncate mb-2">Neon Architect</p>
              <div className="bg-primary/10 border border-primary/20 rounded-lg px-2 py-1 flex items-center gap-1.5 w-fit">
                <span className="material-symbols-outlined text-[14px] text-primary">auto_awesome</span>
                <span className="text-[10px] font-medium text-slate-300">Recommended for 80s synth energy</span>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-3">
            {/* Audio waveform mock */}
            <div className="h-6 flex items-center gap-1 overflow-hidden">
              <div className="flex-1 flex items-end gap-[2px] h-full opacity-60">
                <div className="w-1 bg-accent/40 rounded-full h-[30%]"></div>
                <div className="w-1 bg-accent/60 rounded-full h-[60%]"></div>
                <div className="w-1 bg-accent/80 rounded-full h-[90%]"></div>
                <div className="w-1 bg-accent rounded-full h-[70%]"></div>
                <div className="w-1 bg-accent/60 rounded-full h-[40%]"></div>
                <div className="w-1 bg-accent/30 rounded-full h-[80%]"></div>
                <div className="w-1 bg-accent/70 rounded-full h-[50%]"></div>
                <div className="w-1 bg-accent rounded-full h-[95%]"></div>
                <div className="w-1 bg-accent/50 rounded-full h-[40%]"></div>
                <div className="w-1 bg-accent/40 rounded-full h-[30%]"></div>
                <div className="w-1 bg-accent/80 rounded-full h-[90%]"></div>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 py-2 px-3 rounded-lg bg-[#1DB954]/20 border border-[#1DB954]/40 text-[#1DB954] text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 hover:bg-[#1DB954]/30 transition-colors">
                Listen on Spotify
              </button>
              <button className="flex-1 py-2 px-3 rounded-lg bg-[#ef5464]/20 border border-[#ef5464]/40 text-[#ef5464] text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 hover:bg-[#ef5464]/30 transition-colors">
                Listen on Deezer
              </button>
            </div>
          </div>
        </div>

        {/* Music Card 2 */}
        <div className="glassmorphism rounded-xl overflow-hidden p-4 group">
          <div className="flex gap-4">
            <div className="relative h-24 w-24 shrink-0 rounded-lg overflow-hidden group-hover:scale-105 transition-transform duration-300">
              <img className="w-full h-full object-cover" alt="Album art showing cosmic patterns" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAeYaFBdhOkhyY99lArQGzqTH1K5vUVMOFAL3yl5qk6IPou5Wh8wBQ1mAmSzwoRMTXMmh6g-Sxdwq6WKAZgVgE5rxAjQlFiu_D7J6Hze3N2dRhxj3fUsY3VuqATYXu2f7xKdp-Ua72oFt9sWHtB2Z_X2pRw18xmA0vjxtaG3PsPkNeJJ9JhlaP_KrhqrAlNpgdUBDMrj9g9zK5pbY_owmkaCR_sQoa6d7RGOQFIRSaOG179VQeWBjvzZqx1QKKsq51YBPj0SOdlO0I" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="material-symbols-outlined text-white text-4xl">play_circle</span>
              </div>
            </div>
            <div className="flex flex-col justify-center overflow-hidden">
              <h4 className="text-white font-bold truncate">Star Dust Memories</h4>
              <p className="text-slate-400 text-sm truncate mb-2">The Galaxy Trio</p>
              <div className="bg-primary/10 border border-primary/20 rounded-lg px-2 py-1 flex items-center gap-1.5 w-fit">
                <span className="material-symbols-outlined text-[14px] text-primary">auto_awesome</span>
                <span className="text-[10px] font-medium text-slate-300">Matches your BPM and Rhythm</span>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-3">
            <div className="h-6 flex items-center gap-1 overflow-hidden">
              <div className="flex-1 flex items-end gap-[2px] h-full opacity-60">
                <div className="w-1 bg-primary/40 rounded-full h-[40%]"></div>
                <div className="w-1 bg-primary/60 rounded-full h-[70%]"></div>
                <div className="w-1 bg-primary/80 rounded-full h-[50%]"></div>
                <div className="w-1 bg-primary rounded-full h-[30%]"></div>
                <div className="w-1 bg-primary/60 rounded-full h-[80%]"></div>
                <div className="w-1 bg-primary/30 rounded-full h-[60%]"></div>
                <div className="w-1 bg-primary/70 rounded-full h-[90%]"></div>
                <div className="w-1 bg-primary rounded-full h-[40%]"></div>
                <div className="w-1 bg-primary/50 rounded-full h-[60%]"></div>
                <div className="w-1 bg-primary/80 rounded-full h-[50%]"></div>
                <div className="w-1 bg-primary/30 rounded-full h-[80%]"></div>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 py-2 px-3 rounded-lg bg-[#1DB954]/20 border border-[#1DB954]/40 text-[#1DB954] text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 hover:bg-[#1DB954]/30 transition-colors">
                Listen on Spotify
              </button>
              <button className="flex-1 py-2 px-3 rounded-lg bg-[#ef5464]/20 border border-[#ef5464]/40 text-[#ef5464] text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 hover:bg-[#ef5464]/30 transition-colors">
                Listen on Deezer
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom NavBar */}
      <nav className="fixed bottom-0 left-0 right-0 glassmorphism border-t border-white/10 px-6 py-3 flex justify-between items-center z-50">
        <button className="flex flex-col items-center gap-1 text-primary cursor-pointer hover:text-primary transition-colors">
          <span className="material-symbols-outlined fill-1">explore</span>
          <span className="text-[10px] font-bold uppercase">Discover</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400 cursor-pointer hover:text-white transition-colors">
          <span className="material-symbols-outlined">library_music</span>
          <span className="text-[10px] font-bold uppercase">Library</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400 cursor-pointer hover:text-white transition-colors">
          <span className="material-symbols-outlined">trending_up</span>
          <span className="text-[10px] font-bold uppercase">Trends</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400 cursor-pointer hover:text-white transition-colors">
          <span className="material-symbols-outlined">person</span>
          <span className="text-[10px] font-bold uppercase">Profile</span>
        </button>
      </nav>
    </div>
  );
}
