import { ArrowUpRight } from "lucide-react";
import { QAMAR } from "@/lib/partners";

/** Bloco de parceria com a Qamar Properties (ligações seguidas para qamar.pt). */
export function PartnerQamar({ variant = "light" }: { variant?: "light" | "dark" }) {
  const dark = variant === "dark";
  return (
    <section
      aria-labelledby="parceria-qamar-title"
      className={`gf-partner ${dark ? "on-dark tex-dark is-dark" : "is-light"}`}
    >
      <div className="section-container">
        <div className="gf-partner-card" data-reveal>
          <div className="gf-partner-brand">
            <p className="gf-partner-eyebrow">Parceiro imobiliário</p>
            <a href={QAMAR.url} target="_blank" rel="noopener" className="gf-partner-logo" title={`${QAMAR.name} — ${QAMAR.tagline}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={dark ? QAMAR.logoLight : QAMAR.logoDark}
                alt={`${QAMAR.name} — ${QAMAR.tagline}`}
                width={228}
                height={36}
                loading="lazy"
                decoding="async"
              />
            </a>
          </div>

          <div className="gf-partner-body">
            <h2 id="parceria-qamar-title" className="gf-partner-title">
              Vai comprar ou vender casa em Aveiro? A Qamar trata do negócio, nós tratamos da obra.
            </h2>
            <p className="gf-partner-text">
              A <a href={QAMAR.url} target="_blank" rel="noopener">Qamar Properties</a>, parceiros imobiliários em Aveiro,
              acompanha quem quer <a href={QAMAR.sell} target="_blank" rel="noopener">vender casa em Aveiro</a> ou{" "}
              <a href={QAMAR.buy} target="_blank" rel="noopener">comprar casa em Aveiro</a>, com tudo por escrito.
              Quando a casa precisa de obras, o orçamento é da Freitas Renovações — antes da escritura.
            </p>
            <a href={QAMAR.url} target="_blank" rel="noopener" className="link-arrow gf-partner-cta">
              Conhecer a Qamar Properties <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
