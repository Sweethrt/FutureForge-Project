type SearchEmptyStateProps = {
  onClear: () => void;
};

export function SearchEmptyState({ onClear }: SearchEmptyStateProps) {
  return (
    <section className="mx-auto mb-10 flex h-[200px] max-w-3xl flex-col items-center justify-center rounded-xl border border-[#8695aa] bg-white px-6 py-8 text-center text-[#111827]" aria-live="polite">
      <h2 className="text-lg font-bold ">No clinic found</h2>
      <p className="mt-2 text-sm text-[#37465d] mb-5">Try another clinic, specialty, or area.</p>
      <button
        type="button"
        onClick={onClear}
        className="mt-5 h-[42px] rounded-md bg-[#172554] px-6 text-xs font-semibold text-white transition-colors hover:bg-[#263b75]"
      >
        Clear search
      </button>
    </section>
  );
}
