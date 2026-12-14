import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../assets/logo.png";

const links: [string, string][] = [
  ["Home", "/"],
  ["Programs", "/programs"],
  ["Beyond", "/beyond"],
  ["About", "/about"],
];

export default function Header({ active }: { active: string }) {
  // Mobile menu open / closed
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-wrap py-4 md:py-5">
      <div className="flex items-center justify-between gap-3">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-2.5 text-[1.25rem] font-bold md:text-[1.375rem]"
        >
          <img src={logo} alt="" className="h-9 w-auto object-contain" />
          Jah Agcaoili
        </Link>

        {/* ---------- Mobile: hamburger button ---------- */}
        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-[10px] border border-ink/15 bg-white md:hidden"
        >
          <svg
            className="h-6 w-6"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {menuOpen ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>

        {/* ---------- Desktop / tablet: normal nav ---------- */}
        <nav
          aria-label="Main"
          className="hidden flex-wrap items-center gap-7 md:flex"
        >
          {links.map(([label, to]) => (
            <NavLink
              key={label}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                `border-b-2 pb-1 text-[0.8125rem] font-medium uppercase tracking-[0.04em] ${
                  isActive || label === active
                    ? "border-brand"
                    : "border-transparent"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
          <Link
            to="/booking"
            className="rounded-[10px] bg-brand px-4 py-2 text-[0.8125rem] font-semibold tracking-normal text-white normal-case hover:brightness-90"
          >
            Book a Session
          </Link>
        </nav>
      </div>

      {/* ---------- Mobile: dropdown menu ---------- */}
      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="mt-3 flex flex-col border-t border-ink/10 pt-2 md:hidden"
        >
          {links.map(([label, to]) => (
            <NavLink
              key={label}
              to={to}
              end={to === "/"}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `border-l-4 py-3.5 pl-4 text-[0.9375rem] font-semibold uppercase tracking-[0.04em] ${
                  isActive || label === active
                    ? "border-brand text-ink"
                    : "border-transparent text-muted"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
          <Link
            to="/booking"
            onClick={() => setMenuOpen(false)}
            className="mt-3 block w-full rounded-[10px] bg-brand px-4 py-3.5 text-center text-base font-semibold text-white hover:brightness-90"
          >
            Book a Session
          </Link>
        </nav>
      )}
    </header>
  );
}
