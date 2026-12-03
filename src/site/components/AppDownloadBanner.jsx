import { useEffect, useState } from "react";
import { Smartphone } from "lucide-react";
import { getAppLinks } from "../../shared/services/siteService";

function StoreButton({ caption, store, href, live }) {
  const base = "flex min-w-44 flex-col rounded-xl px-5 py-3 text-left";

  if (!live) {
    return (
      <div className={`${base} cursor-not-allowed bg-white/10 text-white/70`}>
        <span className="text-xs">Coming soon on</span>
        <span className="text-base font-semibold">{store}</span>
      </div>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`${base} bg-white text-ink transition-colors hover:bg-brand-50`}
    >
      <span className="text-xs text-body">{caption}</span>
      <span className="text-base font-semibold">{store}</span>
    </a>
  );
}

export default function AppDownloadBanner() {
  const [links, setLinks] = useState(null);

  useEffect(() => {
    let cancelled = false;
    getAppLinks().then((data) => {
      if (!cancelled) setLinks(data);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const live = Boolean(links?.isLive);

  return (
    <section id="download" className="px-4 py-16 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 rounded-3xl bg-brand-700 px-6 py-12 text-center md:flex-row md:justify-between md:px-12 md:text-left">
        <div className="max-w-lg">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-white md:mx-0">
            <Smartphone size={24} />
          </div>
          <h2 className="text-2xl font-semibold text-white md:text-3xl">
            Take Arthvix with you
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-white/80 md:text-base">
            Learn on the go, track your earnings and share your referral link
            right from your phone.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <StoreButton
            caption="Get it on"
            store="Google Play"
            href={links?.playStore}
            live={live}
          />
          <StoreButton
            caption="Download on the"
            store="App Store"
            href={links?.appStore}
            live={live}
          />
        </div>
      </div>
    </section>
  );
}
