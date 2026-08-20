import Link from "next/link";
import {
  Clock,
  Mail,
  MapPin,
  Phone,
  Stethoscope,
} from "lucide-react";

const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "Doctors", href: "/doctors" },
  { label: "My Appointments", href: "/appointments" },
] as const;

const careLinks = [
  { label: "Book Appointment", href: "/doctors" },
  { label: "Departments", href: "/doctors" },
  { label: "Sign in", href: "/sign-in" },
] as const;

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border bg-muted/40">
      <div className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xl font-bold text-primary"
            >
              <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Stethoscope className="size-5" aria-hidden="true" />
              </span>
              MedCare
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Expert doctors, modern facilities, and care that puts your health
              first.
            </p>
          </div>

          <nav aria-labelledby="footer-explore-heading">
            <h2
              id="footer-explore-heading"
              className="text-sm font-semibold tracking-wide text-foreground"
            >
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-care-heading">
            <h2
              id="footer-care-heading"
              className="text-sm font-semibold tracking-wide text-foreground"
            >
              Patient care
            </h2>
            <ul className="mt-4 space-y-2.5">
              {careLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold tracking-wide text-foreground">
              Visit us
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex gap-2.5">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span>123 Health Avenue, Medical District</span>
              </li>
              <li className="flex gap-2.5">
                <Phone
                  className="mt-0.5 size-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <a
                  href="tel:+18005550199"
                  className="hover:text-primary"
                >
                  +1 (800) 555-0199
                </a>
              </li>
              <li className="flex gap-2.5">
                <Mail
                  className="mt-0.5 size-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <a
                  href="mailto:care@medcare.example"
                  className="hover:text-primary"
                >
                  care@medcare.example
                </a>
              </li>
              <li className="flex gap-2.5">
                <Clock
                  className="mt-0.5 size-4 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span>Open daily, 8:00 AM – 8:00 PM</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-border bg-background/60">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-2 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="text-xs text-muted-foreground">
            © {year} MedCare. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Emergency care available 24/7
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
