interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

/** Barra di progresso che mostra il round corrente */
const ProgressBar = ({ currentStep, totalSteps }: ProgressBarProps) => {
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className="flex-grow max-w-[300px] bg-card h-1.5 rounded-full ml-8 relative overflow-hidden">
      <div
        className="absolute left-0 top-0 h-full bg-primary rounded-full transition-all duration-500 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
};

export default ProgressBar;
