import { ContactInfo } from "@/components/ui/ContactInfo";
import { BRAND_NAME, BRAND_TAGLINE, CONFIDENTIALITY_NOTE } from "@/lib/profile";

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="section-container flex flex-col gap-6">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-3">
            <div className="flex h-7 shrink-0 items-center justify-center rounded border border-amber/20 bg-amber/5 px-1.5">
              <span className="font-mono text-[9px] text-amber">{BRAND_NAME}</span>
            </div>
            <div>
              <span className="block text-xs text-white/50">{BRAND_NAME}</span>
              <span className="block text-xs text-white/30">{BRAND_TAGLINE}</span>
            </div>
          </div>
          <ContactInfo className="items-center sm:items-end" />
        </div>
        <p className="text-center text-xs text-white/20 sm:text-left">
          © {new Date().getFullYear()} · Конфиденциальность гарантирована —{" "}
          {CONFIDENTIALITY_NOTE}
        </p>
      </div>
    </footer>
  );
}
