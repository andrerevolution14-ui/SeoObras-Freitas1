import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FOUNDERS } from "@/lib/founders";
import { PresentationVideo } from "@/components/presentation-video";

/** Fundadores + vídeo de apresentação vertical. `variant="light"` para fundo claro. */
export function FoundersSection({
  variant = "dark",
  showLink = true,
  id = "fundadores",
}: {
  variant?: "dark" | "light";
  showLink?: boolean;
  id?: string;
}) {
  const dark = variant === "dark";
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`section-padding gf-founders ${dark ? "on-dark tex-dark is-dark" : "on-light is-light"}`}
    >
      <div className="section-container">
        <div className="gf-founders-grid">
          <div className="gf-founders-video">
            <PresentationVideo />
          </div>

          <div className="gf-founders-head">
            <p className="section-eyebrow">Quem está por trás</p>
            <h2 id={`${id}-title`} className="section-title">
              Os fundadores. <span className={dark ? "text-metal" : undefined}>Presentes em cada obra.</span>
            </h2>
            <p className="gf-founders-lead">
              Quem lhe apresenta o orçamento é quem responde pela obra — do primeiro levantamento à entrega da chave.
            </p>
          </div>

          <div className="gf-founders-body">
            <ul className="gf-founders-list">
              {FOUNDERS.map((f, i) => (
                <li key={f.name} className="gf-founder" data-reveal style={{ ["--d" as string]: `${i * 120}ms` }}>
                  <div className="gf-founder-photo">
                    <Image
                      src={f.photo}
                      alt={f.alt}
                      fill
                      sizes="(max-width: 760px) 46vw, 260px"
                      quality={85}
                      style={{ objectFit: "cover", objectPosition: "center 18%" }}
                    />
                  </div>
                  <h3 className="gf-founder-name">{f.name}</h3>
                  <p className="gf-founder-role">{f.role}</p>
                  <p className="gf-founder-bio">{f.bio}</p>
                </li>
              ))}
            </ul>

            {showLink && (
              <Link href="/sobre" className={dark ? "btn-primary" : "btn-dark"} id={`${id}-sobre-btn`}>
                Conhecer a empresa
                <ArrowRight size={16} />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
