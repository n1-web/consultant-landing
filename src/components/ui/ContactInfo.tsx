import { CONTACT_EMAIL, CONTACT_SECONDARY, MAILTO_HREF } from "@/lib/contact";

interface ContactInfoProps {
  className?: string;
}

export function ContactInfo({ className = "" }: ContactInfoProps) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <a
        href={MAILTO_HREF}
        className="text-sm text-white/50 transition-colors duration-250 hover:text-accent-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-2 focus-visible:ring-offset-navy rounded-sm"
      >
        {CONTACT_EMAIL}
      </a>
      {CONTACT_SECONDARY && (
        <a
          href={CONTACT_SECONDARY.href}
          className="text-sm text-white/50 transition-colors duration-250 hover:text-accent-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-2 focus-visible:ring-offset-navy rounded-sm"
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
