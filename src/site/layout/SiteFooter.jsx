import { Link } from "react-router-dom";
import { Mail, MapPin } from "lucide-react";
import { brand } from "../../shared/data/mockData";

export default function SiteFooter() {
  return (
    <footer className="bg-ink text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <p className="text-xl font-semibold text-white">
            Arthvix<span className="text-brand-500">.</span>
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-400">
            {brand.tagline}
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Quick links</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link to="/" className="transition-colors hover:text-white">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="transition-colors hover:text-white">
                About
              </Link>
            </li>
            <li>
              <Link
                to="/courses"
                className="transition-colors hover:text-white"
              >
                Courses
              </Link>
            </li>
            <li>
              <Link
                to="/#download"
                className="transition-colors hover:text-white"
              >
                Download app
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-white">Contact</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-center gap-2.5">
              <Mail size={16} className="text-brand-500" />
              {brand.email}
            </li>
            <li className="flex items-center gap-2.5">
              <MapPin size={16} className="text-brand-500" />
              {brand.location}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-slate-500 sm:px-6">
          © {new Date().getFullYear()} {brand.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
