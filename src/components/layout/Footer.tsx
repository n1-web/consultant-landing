export function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="section-container flex flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-3">
          <div className="flex h-7 w-7 items-center justify-center rounded border border-amber/20 bg-amber/5">
            <span className="font-mono text-[10px] text-amber">SA</span>
          </div>
          <span className="text-xs text-white/30">
            Независимый бизнес-консультант · Системный аналитик
          </span>
        </div>
        <p className="text-xs text-white/20">
          © {new Date().getFullYear()} · Конфиденциальность гарантирована
        </p>
      </div>
    </footer>
  );
}
