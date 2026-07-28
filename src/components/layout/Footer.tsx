import { ContactInfo } from "@/components/ui/ContactInfo";
import { BRAND_NAME, BRAND_TAGLINE, CONFIDENTIALITY_NOTE } from "@/lib/profile";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-navy-dark/40 py-14">
      <div className="section-container flex flex-col gap-8">
        <div className="flex flex-col items-center justify-between gap-8 sm:flex-row sm:items-start">
          <div className="flex items-center gap-4">
            <div className="flex h-9 shrink-0 items-center justify-center rounded-lg border border-accent/20 bg-accent-subtle px-2">
              <span className="font-mono text-[10px] font-medium text-accent-light">
                {BRAND_NAME}
              </span>
            </div>
            <div>
              <span className="block text-sm font-medium text-white/70">
                {BRAND_NAME}
              </span>
              <span className="block text-xs leading-relaxed text-white/40">
                {BRAND_TAGLINE}
              </span>
            </div>
          </div>
          <ContactInfo className="items-center sm:items-end" />
        </div>
        <p className="border-t border-white/[0.04] pt-8 text-center text-xs leading-relaxed text-white/35 sm:text-left">
          © {new Date().getFullYear()} · Конфиденциальность гарантирована —{" "}
          {CONFIDENTIALITY_NOTE}
        </p>
      </div>
    </footer>
  );
}
