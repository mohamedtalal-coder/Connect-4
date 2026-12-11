export function Footer() {
  return (
    <footer className="border-t border-outline-variant bg-surface-container-low">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-4 px-6 py-6">
        <span className="font-mono text-[11px] font-medium text-on-surface-variant">
          Connect Four with Minimax &amp; Alpha-Beta Pruning
        </span>
        <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] font-medium text-on-surface-variant">
          <span>
            <kbd className="rounded-[4px] border border-outline-variant bg-surface px-1.5 py-0.5 text-on-surface">
              1–7
            </kbd>{" "}
            Drop disc
          </span>
          <span>
            <kbd className="rounded-[4px] border border-outline-variant bg-surface px-1.5 py-0.5 text-on-surface">
              R
            </kbd>{" "}
            Restart
          </span>
          <span>
            <kbd className="rounded-[4px] border border-outline-variant bg-surface px-1.5 py-0.5 text-on-surface">
              Ctrl+Z
            </kbd>{" "}
            Undo
          </span>
        </div>
      </div>
    </footer>
  );
}
