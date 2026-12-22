import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FOUNDERS, presentationVideoJsonLd } from "@/lib/founders";
import { PresentationVideo } from "@/components/presentation-video";

/** Fundadores + vídeo de apresentação vertical. `variant="light"` para fundo claro. */
export function FoundersSection({
  variant = "dark",
  showLink = true,
  id = "fundadores",
  headingLevel = "h2",
}: {
  variant?: "dark" | "light";
  showLink?: boolean;
  id?: string;
  headingLevel?: "h1" | "h2";
}) {
  const dark = variant === "dark";
  const Heading = headingLevel;
  const NameTag = headingLevel === "h1" ? "h2" : "h3";
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`section-padding gf-founders ${dark ? "on-dark tex-dark is-dark" : "on-light is-light"}`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...presentationVideoJsonLd }) }}
      />
      <div className="section-container">
        <div className="gf-founders-grid">
          <div className="gf-founders-video">
            <PresentationVideo />
          </div>

          <div className="gf-founders-head">
            <p className="section-eyebrow">Quem está por trás</p>
            <Heading id={`${id}-title`} className="section-title">
              Os fundadores. <span className={dark ? "text-metal" : undefined}>Presentes em cada obra.</span>
            </Heading>
            <p className="gf-founders-lead">
              Quem lhe apresenta o orçamento é quem responde pela obra — do primeiro levantamento à entrega da chave.
            </p>
          </div>

          <div className="gf-founders-body">
            <ul className="gf-founders-list">
              {FOUNDERS.map((f, i) => (
                <li key={f.name} className="gf-founder" data-reveal style={{ ["--d" as string]: `${i * 120}ms` }}>
                  <Link href={`/equipa/${f.slug}`} className="gf-founder-link" aria-label={`${f.name}, ${f.role} — ver perfil`}>
                    <figure className="gf-founder-photo">
                      <Image
                        src={f.photo}
                        alt={f.alt}
                        fill
                        sizes="(max-width: 760px) 46vw, 260px"
                        quality={85}
                        style={{ objectFit: "cover", objectPosition: "center 18%" }}
                      />
                    </figure>
                    <NameTag className="gf-founder-name">{f.name}</NameTag>
                    <p className="gf-founder-role">{f.role}</p>
                    <p className="gf-founder-bio">{f.bio}</p>
                  </Link>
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
