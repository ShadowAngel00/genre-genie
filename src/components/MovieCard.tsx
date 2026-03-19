import type { Movie } from "@/data/movies";

interface MovieCardProps {
  movie: Movie;
  selected: boolean;
  onToggle: () => void;
}

/** Card singola di un film con effetto hover e stato selezionato */
const MovieCard = ({ movie, selected, onToggle }: MovieCardProps) => {
  return (
    <div
      onClick={onToggle}
      className={`
        relative cursor-pointer rounded-lg overflow-hidden bg-card
        transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]
        border-2 select-none
        ${selected
          ? "border-primary bg-surface-hover scale-[0.98]"
          : "border-transparent hover:-translate-y-2 hover:bg-surface-hover"
        }
      `}
    >
      {/* Checkmark per selezione */}
      {selected && (
        <div className="absolute top-2.5 right-2.5 z-10 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
          <span className="text-primary-foreground text-xs font-bold">✓</span>
        </div>
      )}

      {/* Immagine poster */}
      <div className="aspect-[2/3] w-full overflow-hidden bg-muted">
        <img
          src={movie.img}
          alt={movie.titolo}
          loading="lazy"
          className={`w-full h-full object-cover transition-opacity duration-300 ${
            selected ? "" : "hover:opacity-70"
          }`}
        />
      </div>

      {/* Titolo */}
      <div className="p-3">
        <p className="text-sm font-semibold truncate text-foreground">
          {movie.titolo}
        </p>
      </div>
    </div>
  );
};

export default MovieCard;
