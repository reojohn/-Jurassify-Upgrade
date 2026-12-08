// Recover only known legacy cover paths written by the earlier Phase 5 draft.
const canonical: Record<string,string> = {
  "1": "/images/dinos/trex.jpg",
  "2": "/images/dinos/triceratops.jpg",
  "3": "/images/dinos/velociraptor.jpg",
  "4": "/images/dinos/stegosaurus.jpg",
  "5": "/images/dinos/brachiosaurus.jpg",
  "6": "/images/dinos/allosaurus.jpg",
  "7": "/images/dinos/pteranodon.jpg",
  "8": "/images/dinos/quetzalcoatlus.jpg",
  "9": "/images/dinos/dimorphodon.jpg",
  "10": "/images/dinos/crocodylus.jpg",
  "11": "/images/dinos/sarcosuchus.jpg",
  "12": "/images/dinos/araripesuchus.jpg",
  "13": "/images/dinos/proganochelys.jpg",
  "14": "/images/dinos/archelon.jpg",
  "15": "/images/dinos/odontochelys.jpg",
  "16": "/images/dinos/ankylosaurus.jpg",
  "17": "/images/dinos/diplodocus.jpg",
  "18": "/images/dinos/iguanodon.jpg",
  "19": "/images/dinos/spinosaurus.jpg",
  "20": "/images/dinos/microraptor.jpg",
  "21": "/images/dinos/plesiosaurus.jpg",
  "22": "/images/dinos/liopleurodon.jpg",
  "23": "/images/dinos/mosasaurus.jpg",
  "24": "/images/dinos/elasmosaurus.jpg",
  "25": "/images/dinos/kronosaurus.jpg",
  "26": "/images/dinos/ichthyosaurus.jpg",
  "27": "/images/dinos/stygimoloch.jpg",
  "28": "/images/dinos/therizinosaurus.jpg",
  "29": "/images/dinos/gigantoraptor.jpg",
  "30": "/images/dinos/gallimimus.jpg",
  "31": "/images/dinos/pachycephalosaurus.jpg",
  "32": "/images/dinos/megaraptor.jpg",
  "33": "/images/dinos/suchomimus.jpg",
  "34": "/images/dinos/plateosaurus.jpg",
  "35": "/images/dinos/herrerasaurus.jpg",
  "36": "/images/dinos/apatosaurus.jpg",
  "37": "/images/dinos/camarasaurus.jpg",
  "38": "/images/dinos/ornitholestes.jpg",
  "39": "/images/dinos/compsognathus.jpg",
  "40": "/images/dinos/oviraptor.jpg",
  "41": "/images/dinos/carnotaurus.jpg",
  "42": "/images/dinos/pachyrhinosaurus.jpg",
  "43": "/images/dinos/deinonychus.jpg",
  "44": "/images/dinos/kentrosaurus.jpg",
  "45": "/images/dinos/giraffatitan.jpg",
  "46": "/images/dinos/ceratosaurus.jpg",
  "47": "/images/dinos/rhamphorhynchus.jpg",
  "48": "/images/dinos/ornithocheirus.jpg",
  "49": "/images/dinos/pterodactylus.jpg",
  "50": "/images/dinos/deinosuchus.jpg",
  "51": "/images/dinos/purussaurus.jpg",
  "52": "/images/dinos/baurusuchus.jpg",
  "53": "/images/dinos/kayentachelys.jpg",
  "54": "/images/dinos/protostega.jpg",
  "55": "/images/dinos/sinaspider.jpg",
  "56": "/images/dinos/euoplocephalus.jpg",
  "57": "/images/dinos/barosaurus.jpg",
  "58": "/images/dinos/ouranosaurus.jpg",
  "59": "/images/dinos/giganotosaurus.jpg",
  "60": "/images/dinos/rahonavis.jpg",
  "61": "/images/dinos/tarchia.jpg",
  "62": "/images/dinos/styracosaurus.jpg",
  "63": "/images/dinos/utahraptor.jpg",
  "64": "/images/dinos/huayangosaurus.jpg",
  "65": "/images/dinos/amargasaurus.jpg",
  "66": "/images/dinos/yangchuanosaurus.jpg",
  "67": "/images/dinos/dsungaripterus.jpg",
  "68": "/images/dinos/hatzegopteryx.jpg",
  "69": "/images/dinos/anurognathus.jpg",
  "70": "/images/dinos/razanandrongobe.jpg",
  "71": "/images/dinos/gryposuchus.jpg",
  "72": "/images/dinos/kaprosuchus.jpg",
  "73": "/images/dinos/kallokibotion.jpg",
  "74": "/images/dinos/ocepechelon.jpg",
  "75": "/images/dinos/meiolania.jpg",
  "76": "/images/dinos/nodosaurus.jpg",
  "77": "/images/dinos/amphicoelias.jpg",
  "78": "/images/dinos/tenontosaurus.jpg",
  "79": "/images/dinos/suchomimus.jpg",
  "80": "/images/dinos/buitreraptor.jpg"
};
export function repairLegacyImage(id: string, image: string): string {
    return /^\/optimized\/editorial\/(era-triassic|era-jurassic|era-cretaceous|field-record)\.webp$/.test(image) && Object.hasOwn(canonical,id) ? canonical[id] : image;
}

export const COLLECTION_KEY = 'jurassify:explorer:v1';
export const NOTE_LIMIT = 5000;
export interface CreatureRef { dinoId: string; dinoName: string; image: string }
export interface Entry extends CreatureRef { favorite: boolean; note: string }
export type Collection = Entry[];
export function validateCollection(value: unknown): Collection {
    if (!Array.isArray(value) || value.length > 1000) throw new Error('Invalid collection.');
    const ids = new Set<string>();
    return value.map(raw => {
        const item = raw && typeof raw.image === 'string' && typeof raw.dinoId === 'string' ? { ...raw, image: repairLegacyImage(raw.dinoId, raw.image) } : raw;
        if (!item || typeof item.dinoId !== 'string' || !/^[1-9][0-9]{0,7}$/.test(item.dinoId) || ids.has(item.dinoId) ||
            typeof item.dinoName !== 'string' || !item.dinoName.trim() || item.dinoName.length > 120 ||
            typeof item.image !== 'string' || !/^\/images\/dinos\/[a-zA-Z0-9_-]+\.(jpg|jpeg|png|webp)$/.test(item.image) ||
            typeof item.favorite !== 'boolean' || typeof item.note !== 'string' || item.note.length > NOTE_LIMIT ||
            (!item.favorite && !item.note.trim())) throw new Error('Invalid creature in collection.');
        ids.add(item.dinoId);
        return { dinoId: item.dinoId, dinoName: item.dinoName, image: item.image, favorite: item.favorite, note: item.note };
    });
}
export function changeEntry(entries: Collection, creature: CreatureRef, change: Partial<Pick<Entry, 'favorite' | 'note'>>): Collection {
    const old = entries.find(x => x.dinoId === creature.dinoId);
    const entry: Entry = { favorite: false, note: '', ...old, dinoId: creature.dinoId, dinoName: creature.dinoName, image: creature.image, ...change };
    entry.note = entry.note.slice(0, NOTE_LIMIT);
    const rest = entries.filter(x => x.dinoId !== creature.dinoId);
    return entry.favorite || entry.note.trim() ? [...rest, entry] : rest;
}
export function mergeCollections(current: Collection, incoming: Collection): Collection {
    // Existing notes win on conflicts; importing never silently overwrites an existing note.
    return validateCollection(incoming.reduce((all, item) => {
        const existing = all.find(x => x.dinoId === item.dinoId);
        return changeEntry(all, existing || item, { favorite: Boolean(existing?.favorite || item.favorite), note: existing?.note.trim() ? existing.note : item.note });
    }, current));
}
export function parseBackup(text: string): Collection {
    const data = JSON.parse(text);
    if (!data || data.format !== 'jurassify-explorer' || data.version !== 1) throw new Error('Not a supported Jurassify backup.');
    return validateCollection(data.entries);
}
export function serializeBackup(entries: Collection): string {
    return JSON.stringify({ format: 'jurassify-explorer', version: 1, entries }, null, 2);
}
export function thumbnail(image: string): string {
    return `/optimized/markers/${image.split('/').pop()?.replace(/\.[^.]+$/, '')}.webp`;
}
