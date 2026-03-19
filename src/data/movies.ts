/**
 * Dataset dei 50 film con titolo, generi e immagine.
 * I dati NON vengono mai modificati — solo l'ordine viene randomizzato.
 */
export interface Movie {
  titolo: string;
  genere: string[];
  img: string;
}

export const movies: Movie[] = [
  { titolo: "Il Padrino", genere: ["Drammatico"], img: "https://i.postimg.cc/9MT0Yszs/image.png" },
  { titolo: "Forrest Gump", genere: ["Drammatico"], img: "https://i.postimg.cc/3xRwckkK/image.png" },
  { titolo: "Titanic", genere: ["Romantico", "Drammatico"], img: "https://i.postimg.cc/pLhHjz9r/image.png" },
  { titolo: "La La Land", genere: ["Musicale", "Romantico"], img: "https://i.postimg.cc/NGdqPpmL/image.png" },
  { titolo: "Mission: Impossible", genere: ["Azione"], img: "https://i.postimg.cc/c4vjkZdT/image.png" },
  { titolo: "Die Hard", genere: ["Azione"], img: "https://i.postimg.cc/76LXCM6G/image.png" },
  { titolo: "Mad Max: Fury Road", genere: ["Azione"], img: "https://i.postimg.cc/zXWmX545/image.png" },
  { titolo: "Star Wars", genere: ["Fantascienza"], img: "https://i.postimg.cc/qRLRFyXD/image.png" },
  { titolo: "Blade Runner", genere: ["Fantascienza"], img: "https://i.postimg.cc/W47TpjFs/image.png" },
  { titolo: "Inception", genere: ["Fantascienza", "Thriller"], img: "https://i.postimg.cc/MK8D8SwM/image.png" },
  { titolo: "Il Signore degli Anelli", genere: ["Fantasy"], img: "https://i.postimg.cc/j2Crx7Pf/image.png" },
  { titolo: "Harry Potter", genere: ["Fantasy"], img: "https://i.postimg.cc/k5wZ25nK/image.png" },
  { titolo: "La Storia Infinita", genere: ["Fantasy"], img: "https://i.postimg.cc/VL0MHZpR/image.png" },
  { titolo: "Il Silenzio degli Innocenti", genere: ["Thriller"], img: "https://i.postimg.cc/4Nc717HH/image.png" },
  { titolo: "Seven", genere: ["Thriller"], img: "https://i.postimg.cc/KYG6mH6p/image.png" },
  { titolo: "Shutter Island", genere: ["Thriller", "Drammatico"], img: "https://i.postimg.cc/Xqbc0Th6/image.png" },
  { titolo: "L'Esorcista", genere: ["Horror"], img: "https://i.postimg.cc/Ss0cWBmw/image.png" },
  { titolo: "Halloween", genere: ["Horror"], img: "https://i.postimg.cc/Rhk15Gjg/image.png" },
  { titolo: "The Shining", genere: ["Horror"], img: "https://i.postimg.cc/KvTwKWvG/image.png" },
  { titolo: "Toy Story", genere: ["Animazione"], img: "https://i.postimg.cc/xd64DDgy/image.png" },
  { titolo: "Il Re Leone", genere: ["Animazione"], img: "https://i.postimg.cc/NFHJHytN/image.png" },
  { titolo: "Nightmare Before Christmas", genere: ["Animazione"], img: "https://i.postimg.cc/kg912Xp8/image.png" },
  { titolo: "La Vita è Bella", genere: ["Commedia", "Drammatico"], img: "https://i.postimg.cc/76701SCh/image.png" },
  { titolo: "Borat", genere: ["Commedia"], img: "https://i.postimg.cc/sXyD8W6j/image.png" },
  { titolo: "Una Notte da Leoni", genere: ["Comico"], img: "https://i.postimg.cc/Wz1ppvPz/image.png" },
  { titolo: "Ghostbusters", genere: ["Commedia", "Fantascienza"], img: "https://i.postimg.cc/ncMV6pk2/image.png" },
  { titolo: "Quasi Amici", genere: ["Commedia"], img: "https://i.postimg.cc/xdG9KCfY/image.png" },
  { titolo: "Indiana Jones", genere: ["Avventura"], img: "https://i.postimg.cc/C16XDTft/image.png" },
  { titolo: "I Predatori dell'Arca Perduta", genere: ["Avventura", "Azione"], img: "https://i.postimg.cc/RhkYs7Gv/image.png" },
  { titolo: "Robin Hood - Principe dei Ladri", genere: ["Avventura"], img: "https://i.postimg.cc/m2MZbVvP/image.png" },
  { titolo: "Apocalypse Now", genere: ["Guerra", "Bellico"], img: "https://i.postimg.cc/cLBs3C40/image.png" },
  { titolo: "Full Metal Jacket", genere: ["Guerra", "Bellico"], img: "https://i.postimg.cc/rphMhHr3/image.png" },
  { titolo: "Salvate il soldato Ryan", genere: ["Guerra", "Bellico"], img: "https://i.postimg.cc/gjhp2kB1/image.png" },
  { titolo: "Amadeus", genere: ["Biografico"], img: "https://i.postimg.cc/mgB4T4Ns/image.png" },
  { titolo: "Gandhi", genere: ["Biografico"], img: "https://i.postimg.cc/1tkx213x/image.png" },
  { titolo: "Toro Scatenato", genere: ["Biografico", "Sportivo"], img: "https://i.postimg.cc/59zWvysf/image.png" },
  { titolo: "The Social Network", genere: ["Biografico", "Drammatico"], img: "https://i.postimg.cc/2S2smZSq/image.png" },
  { titolo: "L'Inferno di Cristallo", genere: ["Catastrofico"], img: "https://i.postimg.cc/yNxwN8Dj/image.png" },
  { titolo: "Twister", genere: ["Catastrofico"], img: "https://i.postimg.cc/WzvW0N1x/image.png" },
  { titolo: "The Matrix", genere: ["Catastrofico", "Fantascienza"], img: "https://i.postimg.cc/pTTXRvvr/image.png" },
  { titolo: "Interstellar", genere: ["Gangster", "Poliziesco"], img: "https://i.postimg.cc/nLMhtZZS/image.png" },
  { titolo: "Scarface", genere: ["Gangster", "Drammatico"], img: "https://i.postimg.cc/yN5Y158S/image.png" },
  { titolo: "Il Cavaliere Oscuro", genere: ["Fumetto", "Azione"], img: "https://i.postimg.cc/L5F9f1f4/image.png" },
  { titolo: "Watchmen", genere: ["Fumetto", "Fantascienza"], img: "https://i.postimg.cc/D0Q2cwdH/image.png" },
  { titolo: "Testimone d'accusa", genere: ["Giudiziario", "Thriller"], img: "https://i.postimg.cc/MKD6MXGf/image.png" },
  { titolo: "Erin Brockovich", genere: ["Giudiziario", "Biografico"], img: "https://i.postimg.cc/vZ2Ghjfb/image.png" },
  { titolo: "Balla coi lupi", genere: ["Western"], img: "https://i.postimg.cc/Lsr2K1xY/image.png" },
  { titolo: "Per un pugno di dollari", genere: ["Western"], img: "https://i.postimg.cc/kGCCDd3b/image.png" },
  { titolo: "Austin Powers", genere: ["Commedia", "Spionaggio"], img: "https://i.postimg.cc/Jz0Lsqgp/image.png" },
  { titolo: "The Blues Brothers", genere: ["Musicale", "Commedia"], img: "https://i.postimg.cc/CKfpNKwn/image.png" },
];
