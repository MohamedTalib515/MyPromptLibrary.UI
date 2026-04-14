interface SpinnerProps {
  label?: string;
}

function Spinner({ label = "Loading..." }: SpinnerProps) {
  return (
    <div className="flex items-center gap-3 text-sm text-gray-600" role="status" aria-live="polite">
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-primary-500" />
      <span>{label}</span>
    </div>
  );
}

export default Spinner;
