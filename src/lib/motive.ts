// Gezeichnete Motive für Karten, Liste und Rezeptkopf.
// svg: Inhalt für viewBox "0 0 100 100" in Goldtönen, farbe: dunkler Kartengrund dahinter.
interface Motiv {
  farbe: string;
  svg: string;
}

const motive = {
  banane: { farbe: '#1d3352', svg: '<path d="M22 14c-3 34 14 62 58 66 6 1 9-5 4-8C56 62 40 44 33 13c-1-5-10-5-11 1z" fill="#f3d3a4"/><path d="M36 12c6 26 24 46 50 54 6 1 7-6 3-9C66 46 52 32 46 11c-2-5-11-4-10 1z" fill="#f6dfba"/><path d="M20 15l2-10 24-1 2 9-14 6z" fill="#cd9150"/>' },
  curry: { farbe: '#5c3d10', svg: '<path d="M30 28c22-8 40 6 38 26-2 18-16 30-46 34-4 0-4-4 0-6 18-8 24-16 22-26-2-8-8-10-14-12-8-3-8-13 0-16z" fill="#e2a863"/><path d="M26 30c4-8 14-10 24-6-4 4-6 8-6 12-6-2-12 0-16 4-4-2-4-6-2-10z" fill="#d19552"/><path d="M34 24c0-8 4-14 12-18l5 6c-6 3-8 7-8 12z" fill="#d19552"/>' },
  fisch: { farbe: '#21506a', svg: '<g transform="rotate(-14 50 50)"><rect x="10" y="20" width="74" height="17" rx="4" fill="#ebba79"/><rect x="18" y="42" width="74" height="17" rx="4" fill="#e6b06d"/><rect x="8" y="64" width="74" height="17" rx="4" fill="#ebba79"/><path d="M20 26h8v4h-8zM42 28h10v4H42zM64 25h8v4h-8zM30 49h10v4H30zM56 47h8v4h-8zM76 50h8v4h-8zM18 71h8v4h-8zM40 70h10v4H40zM64 73h8v4h-8z" fill="#f6ddb6"/></g>' },
  gruenkohl: { farbe: '#24482f', svg: '<path d="M50 6c7-4 13 0 13 6 8-2 13 4 10 11 9 0 12 8 7 14 8 3 9 12 2 16 5 6 1 14-7 14-1 8-10 10-15 5-3 5-17 5-20 0-5 5-14 3-15-5-8 0-12-8-7-14-7-4-6-13 2-16-5-6-2-14 7-14-3-7 2-13 10-11 0-6 6-10 13-6z" fill="#edbf7f"/><path d="M47 22h6l3 74H44zM49 42L30 28l-2 4 21 18zM51 42l19-14 2 4-21 18zM49 62L28 50l-2 4 23 16zM51 62l21-12 2 4-23 16z" fill="#f6dfba"/>' },
  haselnuss: { farbe: '#5a3b2a', svg: '<path d="M38 40c22 0 30 14 26 30-3 12-14 20-26 24-12-4-23-12-26-24-4-16 4-30 26-30z" fill="#dfa25c"/><path d="M10 50c4-14 14-20 28-20s24 6 28 20c-8-3-12 4-18 0-6 5-14 5-20 0-6 4-10-3-18 0z" fill="#f4d9ae"/><path d="M68 12c18 0 25 12 22 26-3 10-12 17-22 20-5-2-9-4-13-8 0-10-6-18-14-20 2-11 11-18 27-18z" fill="#e5af6b"/><path d="M42 20C46 8 56 4 68 4s22 5 25 17c-7-3-11 3-16 0-5 4-12 4-18 0-5 3-10-3-17-1z" fill="#f7e2bf"/>' },
  lauch: { farbe: '#74324a', svg: '<path d="M40 48L18 6l14 8 6-10 10 26 4-27 11 11 13-9-18 43z" fill="#d19552"/><path d="M41 40l-8-22 14 18 4-20 5 20 12-14-9 22z" fill="#edbf7f"/><path d="M40 44h20l-1 40c4 3 4 8-1 10H42c-5-2-5-7-1-10z" fill="#faeed6"/><path d="M45 48h3v34h-3zM53 48h3v34h-3z" fill="#f4d9af"/>' },
  mohn: { farbe: '#4c5a22', svg: '<path d="M48 54h5c0 16 2 28 7 42h-6c-5-14-6-26-6-42z" fill="#d19552"/><path d="M50 8c14-6 26 2 25 15 13 2 17 18 7 26-7 7-18 7-24 3-5 8-19 8-24-1-9 3-20-2-22-11-2-10 6-18 16-17 1-11 12-18 22-15z" fill="#e2a863"/><path d="M50 26c6-6 16 0 13 8 5 6-3 14-10 11-6 4-15-1-13-8-4-6 3-13 10-11z" fill="#b0773e"/><circle cx="51" cy="36" r="4" fill="#f3d3a4"/>' },
  moehre: { farbe: '#7d3a1d', svg: '<path d="M54 34C46 22 34 18 30 6c12 0 20 6 26 16 0-10 2-16 10-20 4 10 2 18-2 24 8-6 16-8 26-4-6 10-16 12-26 14z" fill="#d19552"/><path d="M44 30c10-6 26 2 28 14-8 22-28 42-54 54-4 1-6-1-5-5 4-26 14-50 31-63z" fill="#f6ddb6"/><path d="M36 44l14 6-2 4-14-6zM52 60l12 4-2 4-13-4zM28 66l12 4-2 4-12-4z" fill="#ebba79"/>' },
  knoedel: { farbe: '#40284f', svg: '<path d="M4 62h92c0 20-18 32-46 32S4 82 4 62z" fill="#f2ce9a"/><circle cx="29" cy="48" r="20" fill="#f7e3c2"/><circle cx="71" cy="48" r="20" fill="#f7e3c2"/><circle cx="50" cy="28" r="21" fill="#f9e9cc"/><path d="M4 62h92l-1 8H5z" fill="#faeed6"/><path d="M44 18l8-4 2 6-6 4zM60 32l6-2 0 6-5 1zM24 42l7-2 0 6-6 1zM74 44l6 2-3 5-5-2z" fill="#d19552"/>' },
  bohne: { farbe: '#6e2023', svg: '<path d="M16 26c10-18 36-16 42 2 4 12-6 16-8 24-2 10-14 16-24 10C14 55 9 39 16 26z" fill="#bf8447"/><path d="M58 48c12-8 30 0 32 16 2 18-16 30-32 24-10-4-8-12-14-18-6-8 4-16 14-22z" fill="#f2ce9a"/><path d="M24 30c5-7 13-8 18-5l-2 5c-5-2-9 0-12 4zM70 54c7 1 11 6 11 12l-5 0c0-4-3-7-7-7z" fill="#faeed6"/>' },
  lasagne: { farbe: '#5c1c38', svg: '<path d="M8 30l42-16 42 16-6 8 6 8-6 8 6 8-6 8 4 10-40 14-40-14 4-10-6-8 6-8-6-8 6-8z" fill="#f3d3a4"/><path d="M8 40c14 10 28 2 42 14 14-12 28-4 42-14v10c-14 10-28 2-42 14C36 52 22 60 8 50zM8 62c14 10 28 2 42 14 14-12 28-4 42-14v10c-14 10-28 2-42 14C36 74 22 82 8 72z" fill="#e2a863"/><path d="M8 30l42-16 42 16-42 17z" fill="#f8e5c6"/><path d="M46 24l10-5 3 8-9 6z" fill="#d19552"/>' },
  aubergine: { farbe: '#4b3a63', svg: '<path d="M58 28c16 4 20 18 12 32C62 78 46 96 28 92 10 88 8 68 20 56c10-10 18-10 24-20 4-6 8-10 14-8z" fill="#c28749"/><path d="M44 34c2-10 10-16 20-14 10 1 16 8 14 20-6 0-8-4-12-8-2 4-4 8-8 8-1-5-4-7-14-6z" fill="#edbf7f"/><path d="M66 22c0-8 4-14 12-17l5 6c-6 3-8 7-8 13z" fill="#d19552"/><path d="M22 66c3-6 8-9 13-11l2 5c-5 2-8 5-10 9z" fill="#f1cd99"/>' },
  pilz: { farbe: '#5c1c38', svg: '<path d="M38 50h24c-2 14 0 26 6 38 1 4-1 7-5 7H37c-4 0-6-3-5-7 6-12 8-24 6-38z" fill="#f8e5c5"/><path d="M4 48C6 20 26 5 50 5s44 15 46 43c0 8-6 10-12 9-22-4-46-4-68 0-6 1-12-1-12-9z" fill="#f2cf9d"/><path d="M26 26l10-7 5 8-9 7zM56 16l12 3-3 9-11-3zM74 36l10 3-3 8-9-3zM46 36l9 1-1 8-9-1z" fill="#faeed6"/>' },
  ramen: { farbe: '#7d3a1d', svg: '<path d="M60 40L88 2l5 3-24 38zM50 40L74 0l5 3-20 40z" fill="#cd9150"/><path d="M10 48c0-14 12-20 22-14 6-10 22-8 26 2 12-4 24 2 26 12z" fill="#f3d3a4"/><circle cx="34" cy="42" r="12" fill="#da9d58"/><circle cx="34" cy="42" r="9" fill="#faeed6"/><path d="M4 48h92c0 22-12 36-28 42v6H32v-6C16 84 4 70 4 48z" fill="#cc904f"/><path d="M12 60l8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 6-6-2 7-4 5-8-7-8 7-8-7-8 7-8-7-8 7-8-7-8 7-8-7-3 2z" fill="#faeed6"/>' },
  pfanne: { farbe: '#74324a', svg: '<path d="M64 56l8-8 26 28c4 6-4 14-10 10z" fill="#cd9150"/><circle cx="42" cy="40" r="37" fill="#b0773e"/><path d="M38 14c8-5 18 0 19 8 10 2 13 13 7 20 1 10-9 17-18 13-8 8-22 3-22-8-9-4-9-17 0-21 0-7 7-13 14-12z" fill="#f3d3a4"/><path d="M34 24c6-4 12 0 12 5-5-2-9-1-12 2zM50 32c6-2 10 3 8 8-3-3-6-4-10-3zM30 42c6-2 10 3 9 8-3-3-6-4-10-3z" fill="#f8e5c4"/><path d="M42 20l5 2-3 4-4-2zM28 34l5 1-2 5-4-2zM48 46l5 1-2 5-4-2z" fill="#d19552"/>' },
  tofu: { farbe: '#4c5a22', svg: '<path d="M8 34l40-18 44 14-38 22z" fill="#faeed6"/><path d="M8 34l46 18v42L8 74z" fill="#f7e3c2"/><path d="M92 30L54 52v42l38-24z" fill="#f4d6a9"/><path d="M20 50l8 3v7l-8-3zM36 66l8 3v7l-8-3zM18 66l7 3v6l-7-3zM66 58l8-5v7l-8 5zM78 62l7-4v6l-7 4z" fill="#eec181"/><path d="M40 28l10-5 8 5-10 5z" fill="#d19552"/>' },
  salat: { farbe: '#3d5432', svg: '<path d="M10 46C4 34 14 22 26 26 28 12 44 8 52 18c8-10 26-6 27 8 12-2 19 10 12 20z" fill="#d19552"/><path d="M18 48c-2-10 8-16 16-11 4-9 18-9 22 0 8-6 20 0 20 11z" fill="#edbf7f"/><circle cx="66" cy="40" r="11" fill="#e2a863"/><circle cx="34" cy="44" r="8" fill="#f2ce9a"/><path d="M4 48h92c0 24-16 42-36 45H40C20 90 4 72 4 48z" fill="#cc904f"/><path d="M4 48h92l-1 9H5z" fill="#f2d09f"/>' },
  tomate: { farbe: '#24482f', svg: '<path d="M50 24c26-10 46 6 44 32-2 24-20 38-44 38S8 80 6 56c-2-26 18-42 44-32z" fill="#e2a863"/><path d="M50 26c-6 10-16 14-26 10 6-4 8-8 10-13-6 0-11-2-14-7 12-3 20-2 26 2 0-6 1-10 5-15l7 3c-3 4-4 8-4 13 7-4 16-4 25 0-4 5-9 6-14 6 2 5 5 8 11 11-10 4-20 0-26-10z" fill="#edbf7f"/><path d="M18 52c1-7 4-11 9-14l3 5c-4 2-6 6-6 11z" fill="#f2ce9a"/>' },
  spinat: { farbe: '#5c3d10', svg: '<path d="M36 6c18 10 28 30 16 52-3 6-8 8-12 8C22 60 14 30 36 6z" fill="#d19552"/><path d="M84 24c4 20-4 42-26 48-8 2-14-1-15-6 0-20 18-38 41-42z" fill="#e4ac68"/><path d="M36 20h4l4 44-5 32h-6l5-32zM74 36l3 3-29 33-7 24h-6l8-28z" fill="#f6dfba"/>' },
  wrap: { farbe: '#6e2023', svg: '<path d="M22 30C20 12 36 4 46 14c6-10 26-8 28 4 10 2 10 12 4 18z" fill="#edbf7f"/><circle cx="42" cy="26" r="10" fill="#ebba79"/><circle cx="62" cy="24" r="9" fill="#da9d58"/><path d="M14 30c20 8 50 8 72 0L66 92c-4 6-28 6-32 0z" fill="#f7e3c2"/><path d="M86 30L66 92c-3 4-12 5-20 4 0-26 14-50 40-66z" fill="#f3d3a4"/><path d="M28 48l7 1-1 6-7-1zM38 66l7 1-1 6-7-1zM66 54l6-3 1 6-6 3z" fill="#e5af6b"/>' },
  zitrone: { farbe: '#21506a', svg: '<path d="M10 62C2 36 22 12 50 14c8 0 14-6 22-4 4 1 4 7 8 11 18 18 14 50-8 62-12 6-22 2-32 2S16 84 10 62z" fill="#f3d3a4"/><circle cx="48" cy="50" r="29" fill="#f9e9cd"/><path d="M48 46l-8-19c5-3 11-3 16 0zM52 48l8-19c5 2 9 6 11 11zM53 52l20-8c2 5 2 11 0 16zM51 55l19 9c-2 5-6 9-11 11zM47 56l8 20c-5 2-11 2-16 0zM44 54l-8 19c-5-2-9-6-11-11zM43 50l-20 8c-2-5-2-11 0-16zM45 47l-19-9c2-5 6-9 11-10z" fill="#f0c88f"/>' },
  topf: { farbe: '#1d3352', svg: '<path d="M12 38h76v44c0 6-4 10-10 10H22c-6 0-10-4-10-10zM2 46h12v10H2zM86 46h12v10H86z" fill="#e2a863"/><path d="M8 26h84v10H8zM42 14h16v12H42z" fill="#f2ce9a"/>' },
  kuchen: { farbe: '#74324a', svg: '<path d="M8 44L78 20c10 4 14 14 14 24z" fill="#faeed6"/><path d="M8 44h84v44H8z" fill="#f2cf9d"/><path d="M8 60h84v10H8z" fill="#da9d58"/><circle cx="66" cy="20" r="9" fill="#e2a863"/>' },
  brot: {
    farbe: '#5a3b2a',
    svg: '<path fill="#e2a863" d="M8 58C8 36 26 24 50 24s42 12 42 34c0 13-9 20-21 20H29C17 78 8 71 8 58z"/><path fill="#bf8447" d="M8 58c0 13 9 20 21 20h42c12 0 21-7 21-20 0 8-9 12-21 12H29C17 70 8 66 8 58z"/><path fill="#faeed6" d="M22 53c14-15 38-20 58-13-18 0-38 5-52 17-3 2-8-1-6-4z"/><path fill="#f2cf9d" d="M44 60c8-6 20-9 32-7-10 1-19 4-27 9-3 2-8 0-5-2z"/>',
  },
} satisfies Record<string, Motiv>;

type Name = keyof typeof motive;

/** Dateiname des Rezepts → Motiv */
const jeRezept: Record<string, Name> = {
  bananenbrot: 'banane',
  curry: 'curry',
  'fischstaebchen-mit-kartoffelpueree-und-spinat': 'fisch',
  'gruenkohl-eintopf': 'gruenkohl',
  haselnusskuchen: 'haselnuss',
  'kaese-lauch-hackfleisch-suppe': 'lauch',
  'kaesekuchen-mit-mohn-und-streuseln': 'mohn',
  'kartoffel-moehren-suppe': 'moehre',
  kartoffelknoedel: 'knoedel',
  'kidneybohnen-erdnuss-eintopf': 'bohne',
  lasagne: 'lasagne',
  'nudeln-mit-ofengemuesesosse': 'aubergine',
  'pilzgulasch-mit-rotkohl-und-kloessen': 'pilz',
  ramen: 'ramen',
  'ruehrei-just-egg': 'pfanne',
  'ruehrei-tofu': 'tofu',
  salat: 'salat',
  sauerteigbrot: 'brot',
  'spicy-tomaten-nudeln': 'tomate',
  'spinat-spaetzle-pfanne': 'spinat',
  wraps: 'wrap',
  zitronenkuchen: 'zitrone',
};

/** Ohne eigenes Motiv entscheidet die Kategorie, sonst der Topf. */
const jeKategorie: Record<string, Name> = { Backen: 'kuchen', Frühstück: 'pfanne', Abendbrot: 'salat' };

export const motivFuer = (id: string, kategorie: string): Motiv =>
  motive[jeRezept[id] ?? jeKategorie[kategorie] ?? 'topf'];
