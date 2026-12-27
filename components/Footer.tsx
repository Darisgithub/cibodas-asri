import { NAV_ITEMS, SITE } from "../data/site";
import { anchorTo } from "../lib/scroll";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 bg-forest text-white sm:mt-20 lg:mt-28">
      <div className="shell flex flex-col gap-6 py-9 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-xl font-bold">{SITE.name}</p>
          <p className="mt-1.5 text-sm text-white/80">
            © {year} {SITE.manager} · {SITE.region}
          </p>
          <p className="mt-1 text-xs text-white/65">Foto dan video pada halaman ini bersifat ilustrasi.</p>
        </div>

        <nav aria-label="Navigasi footer">
          <ul className="-mx-2.5 flex flex-wrap gap-y-1 text-sm">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={anchorTo(item.id)}
                  className="inline-flex min-h-11 items-center rounded-full px-2.5 text-white/85 transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
