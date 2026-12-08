import React, { useEffect, useState, useMemo, useCallback } from "react";
import TimelineMap from "./TimelineMap";
import { SectionHeading } from "./DesignSystem";
import { loadCreatures } from "@/lib/creatures";
import DinoCard from "./DinoCards";
import { useTheme } from "@/components/ThemeProvider";

interface Dino {
  _id: string;
  name: string;
  period: string;
  type: string;
  diet: string;
  description: string;
  image: string;
  lat: number;
  lng: number;
}

const TimelineSection: React.FC = () => {
  const [dinos, setDinos] = useState<Dino[]>([]);
  const [selectedDino, setSelectedDino] = useState<Dino | null>(null);
  const [selectedEra, setSelectedEra] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const { theme } = useTheme();
  const darkMode = theme === "dark";

  const eras = ["All", "Triassic", "Jurassic", "Cretaceous"];
  const categories = ["ALL", "DINOSAURS", "PTEROSAURS", "CROCODILIANS", "TURTLES AND TORTOISES"];
  const [loadError, setLoadError] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    loadCreatures(controller.signal).then(setDinos).catch(() => { if (!controller.signal.aborted) setLoadError(true); });
    return () => controller.abort();
  }, []);

  const mapTypeToCategory = (type: string) => {
    if (!type) return "DINOSAURS";
    const t = type.toLowerCase();
    if (t.includes("pterosaur")) return "PTEROSAURS";
    if (t.includes("croc")) return "CROCODILIANS";
    if (t.includes("turtle") || t.includes("tortoise")) return "TURTLES AND TORTOISES";
    return "DINOSAURS";
  };

  const filteredDinos = useMemo(() => dinos.filter((dino) => {
    const dinoCategory = mapTypeToCategory(dino.type);
    const dinoEra = (dino.period || "").toLowerCase();
    const matchCategory = selectedCategory === "ALL" || dinoCategory === selectedCategory;
    const matchEra = selectedEra.toLowerCase() === "all" || dinoEra.includes(selectedEra.toLowerCase());
    return matchCategory && matchEra;
  }), [dinos, selectedCategory, selectedEra]);
  const handleMarkerClick = useCallback((dino: Dino) => setSelectedDino(dino), []);

  return <section className="j-container j-section">
    <SectionHeading eyebrow="Discovery atlas / 02" title="Explore prehistoric Earth">Browse the existing creature locations on a present-day world map. Select a marker to open its field record.</SectionHeading>
    <div className="j-map-layout">
      <aside className="j-panel p-4 space-y-5" aria-label="Map filters">
        <div><h3 className="j-kicker mb-3">Geological era</h3><div className="flex flex-wrap gap-2 lg:flex-col">{eras.map(era => <button key={era} type="button" className="j-btn" aria-pressed={selectedEra===era} onClick={()=>setSelectedEra(era)}>{era}</button>)}</div></div>
        <div><h3 className="j-kicker mb-3">Creature category</h3><div className="flex flex-wrap gap-2 lg:flex-col">{categories.map(cat => <button key={cat} type="button" className="j-btn" aria-pressed={selectedCategory===cat} onClick={()=>setSelectedCategory(cat)}>{cat}</button>)}</div></div>
        <p className="j-muted text-xs" role="status">{filteredDinos.length} matching creatures</p>
      </aside>
      <div className="min-w-0"><div className="j-panel j-map-frame"><TimelineMap dinos={filteredDinos} onMarkerClick={handleMarkerClick} darkMode={darkMode}/></div>
        {loadError && <p role="alert" className="mt-2 text-[var(--j-danger)]">Could not load creatures. Refresh the page to try again.</p>}
      </div>
    </div>
    {selectedDino && <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4" onClick={()=>setSelectedDino(null)}><div role="dialog" aria-modal="true" aria-label="Creature details" className="w-full max-w-lg" onClick={e=>e.stopPropagation()}><DinoCard key={selectedDino._id} dino={selectedDino} onClose={()=>setSelectedDino(null)}/></div></div>}
  </section>;
};
export default TimelineSection;
