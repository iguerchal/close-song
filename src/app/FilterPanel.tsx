"use client";

import { useState } from "react";
import { useSearchStore } from "../store/searchStore";

const FILTER_CATEGORIES = [
    {
        id: "essentiels",
        title: "Essentiels",
        icon: "stars",
        filters: [
            { id: "meme_artiste", label: "Même Artiste" },
            { id: "artistes_similaires", label: "Artistes Similaires" },
            { id: "meme_genre", label: "Même Genre Principal" },
            { id: "meme_sous_genre", label: "Même Sous-genre exact" },
            { id: "meme_annee", label: "Sortis la même année" },
            { id: "meme_decennie", label: "Même décennie" },
        ],
    },
    {
        id: "instru",
        title: "Caractéristiques de l'Instrumentale",
        icon: "graphic_eq",
        filters: [
            { id: "style_instru", label: "Même style d'Instrumentale" },
            { id: "instru_dominant", label: "Même Instrument dominant" },
            { id: "meme_bpm", label: "Même Tempo / BPM" },
            { id: "meme_tonalite", label: "Même Tonalité Musicale / Clé" },
            { id: "type_production", label: "Type de Production" },
            { id: "genre_instru", label: "Même genre d'instrumentale" },
        ],
    },
    {
        id: "ambiance",
        title: "Ambiance & Énergie",
        icon: "battery_charging_full",
        filters: [
            { id: "energie", label: "Même Énergie" },
            { id: "danceability", label: "Même \"Danceability\"" },
            { id: "humeur", label: "Même Humeur / Mood" },
        ],
    },
    {
        id: "voix",
        title: "Voix & Paroles",
        icon: "mic",
        filters: [
            { id: "type_voix", label: "Même type de Voix" },
            { id: "sexe_voix", label: "Même Voix (M/F)" },
            { id: "instrumental", label: "100% Instrumental" },
            { id: "acapella", label: "Acapella" },
            { id: "langue", label: "Même Langue des paroles" },
        ],
    },
    {
        id: "popularite",
        title: "Popularité & Découverte",
        icon: "trending_up",
        filters: [
            { id: "popularite", label: "Niveau de popularité similaire" },
            { id: "nouveautes", label: "Nouveautés uniquement" },
            { id: "classiques", label: "Classiques uniquement" },
        ],
    },
];

export default function FilterPanel() {
    const [expandedCats, setExpandedCats] = useState<string[]>(["essentiels"]);
    const selectedFilters = useSearchStore((state) => state.selectedFilters);
    const toggleStoreFilter = useSearchStore((state) => state.toggleFilter);

    const toggleCategory = (id: string) => {
        setExpandedCats((prev) =>
            prev.includes(id) ? prev.filter((catId) => catId !== id) : [...prev, id]
        );
    };

    const toggleFilter = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        toggleStoreFilter(id);
    };

    return (
        <section className="px-4 mb-8">
            <div className="glassmorphism p-5 rounded-xl">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary">tune</span>
                        AI Parameters
                    </h3>
                    <div className="text-[10px] sm:text-xs uppercase tracking-widest text-[#00f3ff] font-bold">
                        Sim. Engine v4.2
                    </div>
                </div>

                <div className="space-y-3">
                    {FILTER_CATEGORIES.map((category) => {
                        const isExpanded = expandedCats.includes(category.id);
                        return (
                            <div
                                key={category.id}
                                className={`flex flex-col rounded-xl border overflow-hidden transition-colors ${isExpanded
                                    ? "border-white/40 bg-white/10"
                                    : "border-white/20 bg-slate-900/40 hover:border-white/50"
                                    }`}
                            >
                                <button
                                    onClick={() => toggleCategory(category.id)}
                                    className={`flex items-center justify-between w-full px-4 py-3 text-left transition-opacity ${isExpanded ? "opacity-100" : "opacity-80 hover:opacity-100"
                                        }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <span className="material-symbols-outlined text-white">
                                            {category.icon}
                                        </span>
                                        <span className="text-sm font-semibold text-white">
                                            {category.title}
                                        </span>
                                    </div>
                                    <span className="material-symbols-outlined text-white text-lg opacity-60">
                                        {isExpanded ? "expand_less" : "expand_more"}
                                    </span>
                                </button>

                                {isExpanded && (
                                    <div className="px-6 pb-6 pt-2">
                                        <div className="flex flex-wrap gap-3">
                                            {category.filters.map((filter) => {
                                                const isSelected = selectedFilters.includes(filter.id);
                                                return (
                                                    <div
                                                        key={filter.id}
                                                        onClick={(e) => toggleFilter(filter.id, e)}
                                                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-all ${isSelected
                                                            ? "bg-primary/10 text-primary border border-primary shadow-[0_0_15px_rgba(140,43,238,0.4)]"
                                                            : "bg-white/10 text-white border border-white/30 hover:bg-white/20 hover:border-white/50"
                                                            }`}
                                                    >
                                                        <span>{filter.label}</span>
                                                        {isSelected && (
                                                            <span className="material-symbols-outlined text-[14px]">
                                                                check
                                                            </span>
                                                        )}
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
