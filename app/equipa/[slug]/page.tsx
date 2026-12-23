import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Phone } from "lucide-react";
import { pageMetadata } from "@/lib/metadata";
import { CONTRACTOR_INFO } from "@/lib/constants";
import {
  FOUNDERS,
  SITE,
  founderBySlug,
  founderPersonJsonLd,
  profileUrl,
} from "@/lib/founders";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return FOUNDERS.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const f = founderBySlug(slug);
  if (!f) return {};
  const base = pageMetadata({
    title: `${f.name}, ${f.role}`,
    description: `${f.roleSentence} Alvará 124371-PAR.`,
    path: `/equipa/${f.slug}`,
    image: f.og,
  });
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: "profile",
      firstName: f.givenName,
      lastName: f.familyName,
      images: [{ url: `${SITE}${f.og}`, width: 1200, height: 630, alt: f.alt }],
    },
  };
}

export default async function FounderProfile({ params }: Props) {
  const { slug } = await params;
  const f = founderBySlug(slug);
  if (!f) notFound();
  const others = FOUNDERS.filter((o) => o.slug !== f.slug);

  const faq = [
    { q: `Quem é ${f.name}?`, a: f.roleSentence },
    {
      q: `Qual é o cargo de ${f.name} na Freitas Renovações?`,
      a: `${f.name} é ${f.role} da Freitas Renovações (Esboço Lisonjeiro, Unipessoal, Lda.). As suas responsabilidades incluem: ${f.responsibilities.join("; ").toLowerCase()}.`,
    },
    {
      q: `Como contactar ${f.givenName.split(" ")[0]} da Freitas Renovações?`,
      a: `Pelo telefone ${CONTRACTOR_INFO.phoneDisplay}, por WhatsApp ou pelo formulário de orçamento em grupofreitasrenovacoes.pt. A empresa responde em até 12 a 24 horas.`,
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${profileUrl(f)}#profile`,
        url: profileUrl(f),
        name: `${f.name} — ${f.role} da Freitas Renovações`,
        inLanguage: "pt-PT",
        dateModified: "2026-12-20",
        isPartOf: { "@id": `${SITE}/#website` },
        about: { "@id": f.id },
        mainEntity: founderPersonJsonLd(f),
        primaryImageOfPage: { "@id": `${SITE}${f.photo}#image` },
      },
      {
        "@type": "FAQPage",
        mainEntity: faq.map((x) => ({
          "@type": "Question",
          name: x.q,
          acceptedAnswer: { "@type": "Answer", text: x.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: SITE },
          { "@type": "ListItem", position: 2, name: "Equipa", item: `${SITE}/equipa` },
          { "@type": "ListItem", position: 3, name: f.name, item: profileUrl(f) },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <article className="gf-profile on-dark tex-dark">
        <div className="section-container">
          <nav className="gf-profile-crumbs" aria-label="Breadcrumb">
            <Link href="/">Início</Link> <span>›</span> <Link href="/equipa">Equipa</Link> <span>›</span>{" "}
            <span aria-current="page">{f.name}</span>
          </nav>

          <div className="gf-profile-grid">
            <figure className="gf-profile-photo">
              <div className="gf-profile-photo-frame">
                <Image
                  src={f.photo}
                  alt={f.alt}
                  fill
                  priority
                  sizes="(max-width: 900px) 90vw, 440px"
                  quality={88}
                  style={{ objectFit: "cover", objectPosition: "center 15%" }}
                />
              </div>
              <figcaption>{f.caption}</figcaption>
            </figure>

            <div>
              <p className="section-eyebrow">{f.role} · Freitas Renovações</p>
              <h1 className="gf-profile-name">{f.name}</h1>
              <p className="gf-profile-lead">{f.roleSentence}</p>
              {f.longBio.map((p) => (
                <p key={p.slice(0, 20)} className="gf-profile-p">{p}</p>
              ))}

              <h2 className="gf-profile-h2">Responsabilidades</h2>
              <ul className="gf-profile-list">
                {f.responsibilities.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>

              {f.affiliations?.map((a) => (
                <p key={a.url} className="gf-profile-p">
                  {a.role.split(" · ")[0]} da{" "}
                  <a href={a.url} target="_blank" rel="noopener" style={{ color: "#fff", textDecoration: "underline", textUnderlineOffset: 3 }}>
                    {a.name}
                  </a>
                  , {a.role.split(" · ")[1]} — o parceiro imobiliário da Freitas Renovações para quem vai comprar ou vender casa antes de fazer obras.
                </p>
              ))}

              <dl className="gf-profile-facts">
                <div><dt>Empresa</dt><dd>Freitas Renovações · {CONTRACTOR_INFO.legalName}</dd></div>
                <div><dt>Cargo</dt><dd>{f.role}</dd></div>
                <div><dt>Localização</dt><dd>Aveiro, Portugal</dd></div>
                <div><dt>Alvará</dt><dd>124371-PAR · Empreiteiro de obras particulares</dd></div>
              </dl>

              <div className="gf-profile-ctas">
                <Link href="/#hero-form" className="btn-primary">
                  Pedir orçamento <ArrowRight size={16} />
                </Link>
                <a href={`tel:${CONTRACTOR_INFO.phone}`} className="btn-secondary">
                  <Phone size={16} /> {CONTRACTOR_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </article>

      <section className="section-padding" style={{ background: "#F4F4F2" }}>
        <div className="section-container gf-profile-faq">
          <h2 className="section-title">Perguntas sobre {f.name}</h2>
          {faq.map((x) => (
            <div key={x.q} className="gf-profile-qa">
              <h3>{x.q}</h3>
              <p>{x.a}</p>
            </div>
          ))}

          {others.map((o) => (
            <Link key={o.slug} href={`/equipa/${o.slug}`} className="gf-profile-other">
              <Image src={o.photo} alt={o.alt} width={72} height={90} style={{ objectFit: "cover", objectPosition: "center 15%" }} />
              <span>
                <small>Conheça também</small>
                <strong>{o.name}</strong>
                <em>{o.role}</em>
              </span>
              <ArrowRight size={18} />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
