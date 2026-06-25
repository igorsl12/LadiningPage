import { brand, footer, nav } from "@/lib/content";

export function Footer() {
  return (
    <footer className="bg-ardosia text-nevoa">
      <div className="container-page border-t border-nevoa/10 py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="max-w-sm">
            <div className="flex items-center gap-2">
              <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden className="text-cume">
                <path d="M12 3 L21 20 L14 20 L12 15 L10 20 L3 20 Z" fill="currentColor" />
              </svg>
              <span className="text-lg font-semibold">{brand.name}</span>
            </div>
            <p className="mt-3 text-sm text-nevoa/65">{footer.blurb}</p>
          </div>

          <nav aria-label="Navegação do rodapé">
            <h2 className="instrument text-crista">Navegar</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-nevoa/70 transition-colors hover:text-nevoa">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="instrument text-crista">Contato</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${footer.contactEmail}`}
                  className="text-nevoa/70 transition-colors hover:text-nevoa"
                >
                  {footer.contactEmail}
                </a>
              </li>
              <li className="text-nevoa/70">{footer.whatsapp}</li>
              {footer.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-nevoa/70 transition-colors hover:text-nevoa"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-nevoa/10 pt-6 text-xs text-nevoa/45 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl">{footer.disclaimer}</p>
          <p>
            © {new Date().getFullYear()} {brand.name}. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
