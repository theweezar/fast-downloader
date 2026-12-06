interface Props {
  onClick: () => void;
  expanded: boolean;
}

export default function FloatingButton({ onClick, expanded }: Props) {
  return (
    <button
      onClick={onClick}
      aria-expanded={expanded}
      aria-label="Open Fast Downloader"
      title="Fast Downloader"
      style={{ top: "50%", transform: "translateY(-50%)" }}
      className="fixed right-0 flex h-12 w-10 items-center justify-center rounded-l-2xl border border-r-0 border-tab-border bg-tab text-tab-text transition-colors duration-200 hover:bg-tab-hover hover:text-tab-text-hover cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-focus z-[2147483646]"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
      </svg>
    </button>
  );
}
