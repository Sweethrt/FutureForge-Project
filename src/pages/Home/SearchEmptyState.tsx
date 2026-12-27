type SearchEmptyStateProps = {
  onClear: () => void;
};

// EDITABLE EMPTY SEARCH TEXT
const searchEmptyText = {
  heading: "No clinic found",
  message: "Try another clinic, specialty, or area.",
  clearButton: "Clear search",
};

export function SearchEmptyState({ onClear }: SearchEmptyStateProps) {
  return (
    <section className="mx-auto mb-10 flex h-[200px] max-w-3xl flex-col items-center justify-center rounded-xl border border-[#8695aa] bg-white px-6 py-8 text-center text-[#111827]" aria-live="polite">
      <h2 className="text-lg font-bold ">{searchEmptyText.heading}</h2>
      <p className="mt-2 text-sm text-[#37465d] mb-5">{searchEmptyText.message}</p>
      <button
        type="button"
        onClick={onClear}
        className="mt-5 h-[42px] rounded-md bg-[#172554] px-6 text-xs font-semibold text-white transition-colors hover:bg-[#263b75]"
      >
        {searchEmptyText.clearButton}
      </button>
    </section>
  );
}
