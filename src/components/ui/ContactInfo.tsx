import { CONTACT_EMAIL, CONTACT_SECONDARY, MAILTO_HREF } from "@/lib/contact";

interface ContactInfoProps {
  className?: string;
}

export function ContactInfo({ className = "" }: ContactInfoProps) {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <a
        href={MAILTO_HREF}
        className="text-sm text-white/50 transition-colors hover:text-amber"
      >
        {CONTACT_EMAIL}
      </a>
      {CONTACT_SECONDARY && (
        <a
          href={CONTACT_SECONDARY.href}
          className="text-sm text-white/50 transition-colors hover:text-amber"
          {...(CONTACT_SECONDARY.href.startsWith("http")
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
        >
          {CONTACT_SECONDARY.label}
        </a>
      )}
    </div>
  );
}
