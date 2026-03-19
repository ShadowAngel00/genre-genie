import type { Movie } from "@/data/movies";

interface ResultsScreenProps {
  selectedMovies: Movie[];
  onRestart: () => void;
}

/**
 * Schermata finale: calcola i generi più scelti e mostra il profilo.
 * Usa un oggetto per contare le frequenze dei generi.
 */
const ResultsScreen = ({ selectedMovies, onRestart }: ResultsScreenProps) => {
  // Conta i generi usando un oggetto accumulatore
  const genreCounts: Record<string, number> = {};
  selectedMovies.forEach((movie) => {
    movie.genere.forEach((g) => {
      genreCounts[g] = (genreCounts[g] || 0) + 1;
    });
  });

  // Ordina per frequenza e prendi i top 3
  const sortedGenres = Object.entries(genreCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  const top3 = sortedGenres.map((g) => g[0]);

  // Messaggio personalizzato basato sui generi
  let message = "Hai un gusto eclettico e raffinato!";
  if (top3.includes("Azione") && top3.includes("Fantascienza"))
    message = "Ami l'adrenalina e i mondi futuristici!";
  if (top3.includes("Drammatico") && top3.includes("Thriller"))
    message = "Ti piacciono le storie profonde e piene di tensione.";
  if (top3.includes("Commedia") || top3.includes("Animazione"))
    message = "Cerchi il grande intrattenimento e la positività.";

  return (
    <div className="animate-fade-in-up text-center max-w-[700px] mx-auto">
      <p className="text-muted-foreground text-sm uppercase tracking-widest mb-1">
        Il tuo profilo
      </p>
      <h1 className="text-3xl md:text-4xl font-extrabold text-foreground mb-8">
        I tuoi generi preferiti
      </h1>

      <div className="my-8">
        {/* Genere principale in grande */}
        <span className="block text-5xl font-extrabold text-primary mb-4">
          {top3[0]}
        </span>

        {/* Generi secondari come badge */}
        <div className="flex justify-center gap-3 flex-wrap">
          {top3.slice(1).map((genre) => (
            <span
              key={genre}
              className="inline-block bg-card border border-primary px-6 py-2 rounded-full text-lg font-semibold text-foreground"
            >
              {genre}
            </span>
          ))}
        </div>
      </div>

      <p className="text-xl text-foreground mt-6">{message}</p>

      <button
        onClick={onRestart}
        className="mt-12 bg-primary text-primary-foreground px-10 py-4 rounded-lg font-bold uppercase tracking-wider text-base transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_hsl(358_93%_47%/0.4)]"
      >
        Rifai il test
      </button>
    </div>
  );
};

export default ResultsScreen;
