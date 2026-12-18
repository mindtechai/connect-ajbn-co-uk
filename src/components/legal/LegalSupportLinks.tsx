import { Link } from "@/lib/router-compat";
import { ShieldCheck, LifeBuoy, Mail } from "lucide-react";

export const SUPPORT_EMAIL = "support@ajbn.co.uk";

const LINK =
  "inline-flex min-h-11 items-center gap-2 rounded-md px-3 text-sm font-medium text-primary underline underline-offset-2 hover:text-primary/80 outline-hidden focus-visible:ring-2 focus-visible:ring-ring";

interface Props {
  /** "card" sits in a page as its own section; "footer" is a compact centred row. */
  variant?: "card" | "footer";
  className?: string;
}

/** Privacy, support and contact links shown inside the app (settings, profile, sign-in). */
export function LegalSupportLinks({ variant = "card", className = "" }: Props) {
  const links = (
    <ul
      className={
        variant === "card"
          ? "flex flex-col sm:flex-row sm:flex-wrap gap-1 sm:gap-2 -mx-3"
          : "flex flex-wrap items-center justify-center gap-x-1"
      }
    >
      <li>
        <Link to="/privacy" className={LINK}>
          <ShieldCheck size={16} aria-hidden="true" /> Privacy Policy
        </Link>
      </li>
      <li>
        <a href={`mailto:${SUPPORT_EMAIL}`} className={LINK}>
          <LifeBuoy size={16} aria-hidden="true" /> Contact Support
        </a>
      </li>
      <li>
        <Link to="/contact" className={LINK}>
          <Mail size={16} aria-hidden="true" /> Contact AJBN
        </Link>
      </li>
    </ul>
  );

  if (variant === "footer") {
    return (
      <nav aria-label="Legal and support" className={className}>
        {links}
      </nav>
    );
  }

  return (
    <section
      aria-labelledby="legal-support-heading"
      className={`rounded-xl border bg-card p-6 ${className}`}
    >
      <h2 id="legal-support-heading" className="text-lg font-semibold text-foreground">
        Legal &amp; Support
      </h2>
      <p className="mb-2 mt-1 text-sm text-muted-foreground">
        App support, account help or reporting offensive content: {SUPPORT_EMAIL}
      </p>
      {links}
    </section>
  );
}
