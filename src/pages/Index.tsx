import { useState, useCallback, useMemo } from "react";
import { movies, type Movie } from "@/data/movies";
import { shuffleArray } from "@/lib/shuffle";
import MovieCard from "@/components/MovieCard";
import ProgressBar from "@/components/ProgressBar";
import ResultsScreen from "@/components/ResultsScreen";

const ROUNDS = 5;
const MOVIES_PER_ROUND = 10;
const REQUIRED_SELECTIONS = 3;

/**
 * Pagina principale di MovieMatch.
 * Gestisce lo stato del quiz: intro → 5 round → risultati.
 */
const Index = () => {
  // "intro" | "quiz" | "results"
  const [phase, setPhase] = useState<"intro" | "quiz" | "results">("intro");
  const [shuffledMovies, setShuffledMovies] = useState<Movie[]>([]);
  const [currentRound, setCurrentRound] = useState(1);
  const [currentSelection, setCurrentSelection] = useState<Set<number>>(new Set());
  const [allSelected, setAllSelected] = useState<Movie[]>([]);

  /** Avvia il quiz: randomizza i film con Fisher-Yates */
  const startQuiz = useCallback(() => {
    const shuffled = shuffleArray(movies);
    setShuffledMovies(shuffled);
    setCurrentRound(1);
    setCurrentSelection(new Set());
    setAllSelected([]);
    setPhase("quiz");
  }, []);

  /** Film del round corrente (slice dopo shuffle) */
  const roundMovies = useMemo(() => {
    const start = (currentRound - 1) * MOVIES_PER_ROUND;
    return shuffledMovies.slice(start, start + MOVIES_PER_ROUND);
  }, [shuffledMovies, currentRound]);

  /** Toggle selezione di un film */
  const toggleMovie = useCallback(
    (globalIndex: number) => {
      setCurrentSelection((prev) => {
        const next = new Set(prev);
        if (next.has(globalIndex)) {
          next.delete(globalIndex);
        } else if (next.size < REQUIRED_SELECTIONS) {
          next.add(globalIndex);
        }
        return next;
      });
    },
    []
  );

  /** Avanza al round successivo o mostra risultati */
  const nextStep = useCallback(() => {
    // Salva le selezioni correnti
    const selected = Array.from(currentSelection).map((i) => shuffledMovies[i]);
    const newAllSelected = [...allSelected, ...selected];
    setAllSelected(newAllSelected);

    if (currentRound < ROUNDS) {
      setCurrentRound((r) => r + 1);
      setCurrentSelection(new Set());
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setPhase("results");
    }
  }, [currentSelection, shuffledMovies, allSelected, currentRound]);

  const canProceed = currentSelection.size === REQUIRED_SELECTIONS;

  return (
    <div className="max-w-[1100px] mx-auto px-4 py-8 min-h-screen flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between mb-12">
        <span className="text-primary text-2xl md:text-3xl font-black tracking-tight uppercase">
          MovieMatch
        </span>
        {phase === "quiz" && (
          <ProgressBar currentStep={currentRound} totalSteps={ROUNDS} />
        )}
      </header>

      {/* Contenuto principale */}
      <main className="flex-grow">
        {/* INTRO */}
        {phase === "intro" && (
          <div className="animate-fade-in-up">
            <h1 className="text-3xl md:text-5xl font-extrabold text-foreground mb-2 text-balance">
              Analizza i tuoi gusti.
            </h1>
            <p className="text-muted-foreground text-lg mb-10 max-w-xl">
              Ti mostreremo 50 film in 5 round. Scegline esattamente 3 per ogni
              gruppo per scoprire il tuo profilo cinematografico.
            </p>
            <button
              onClick={startQuiz}
              className="bg-primary text-primary-foreground px-10 py-4 rounded-lg font-bold uppercase tracking-wider text-base transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_hsl(358_93%_47%/0.4)]"
            >
              Inizia il Test
            </button>
          </div>
        )}

        {/* QUIZ ROUNDS */}
        {phase === "quiz" && (
          <div>
            <h1 className="text-2xl md:text-4xl font-extrabold text-foreground mb-1">
              Round {currentRound} di {ROUNDS}
            </h1>
            <p className="text-muted-foreground text-base mb-8">
              Seleziona i 3 film che preferisci in questo gruppo.
            </p>

            {/* Griglia film */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6 mb-12">
              {roundMovies.map((movie, i) => {
                const globalIndex = (currentRound - 1) * MOVIES_PER_ROUND + i;
                return (
                  <MovieCard
                    key={movie.titolo}
                    movie={movie}
                    selected={currentSelection.has(globalIndex)}
                    onToggle={() => toggleMovie(globalIndex)}
                  />
                );
              })}
            </div>
          </div>
        )}

        {/* RISULTATI */}
        {phase === "results" && (
          <ResultsScreen
            selectedMovies={allSelected}
            onRestart={startQuiz}
          />
        )}
      </main>

      {/* Footer con pulsante Avanti */}
      {phase === "quiz" && (
        <footer className="flex justify-center py-8 border-t border-border mt-auto">
          <button
            disabled={!canProceed}
            onClick={nextStep}
            className={`
              px-10 py-4 rounded-lg font-bold uppercase tracking-wider text-base
              transition-all duration-300
              ${canProceed
                ? "bg-primary text-primary-foreground hover:scale-105 hover:shadow-[0_0_20px_hsl(358_93%_47%/0.4)] cursor-pointer"
                : "bg-muted text-muted-foreground cursor-not-allowed opacity-50"
              }
            `}
          >
            {currentRound === ROUNDS ? "Vedi Risultati" : "Avanti"}
          </button>
        </footer>
      )}
    </div>
  );
};

export default Index;
