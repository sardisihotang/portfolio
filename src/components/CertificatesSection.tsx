import { ArrowUpRight, BookOpen, Maximize2 } from 'lucide-react';
import { certificates } from '../data/certificates';
import type { CertificateItem } from '../data/types';
import { hasLongerDescription } from '../utils/portfolioLogic';
import type { DetailModalPayload } from './DetailModal';
import type { LightboxPayload } from './LightboxModal';
import { ResilientImage } from './ResilientImage';
import { SectionHeader } from './SectionHeader';

interface CertificatesSectionProps {
  onOpenDetail: (payload: DetailModalPayload) => void;
  onOpenLightbox: (payload: LightboxPayload) => void;
}

function toCertModalPayload(cert: CertificateItem): DetailModalPayload {
  return {
    kind: 'certificate',
    title: cert.title,
    subtitle: `SERTIFIKAT · ${cert.issuer}${cert.isPlaceholder ? ' · CONTOH' : ''}`,
    image: cert.image,
    imageAlt: cert.imageAlt,
    fullDescription: cert.fullDescription,
    isPlaceholder: cert.isPlaceholder,
    metaItems: [
      `Penerbit: ${cert.issuer}`,
      `Terbit: ${cert.issueDate}`,
      ...(cert.credentialId ? [`ID: ${cert.credentialId}`] : []),
    ],
    links: cert.credentialUrl
      ? [
          {
            label: 'Lihat Kredensial',
            href: cert.credentialUrl,
            icon: 'external',
          },
        ]
      : [],
  };
}

export function CertificatesSection({
  onOpenDetail,
  onOpenLightbox,
}: CertificatesSectionProps) {
  return (
    <section id="certificates" className="py-12 md:py-16">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          title="Certificates"
          subtitle="Sertifikasi dan pelatihan yang pernah saya ikuti. Klik judul untuk membuka tautan, atau klik gambar untuk melihat ukuran penuh."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {certificates.map((cert) => {
            const showReadMore = hasLongerDescription(
              cert.shortDescription,
              cert.fullDescription
            );

            return (
              <article
                key={cert.id}
                className="group relative flex flex-col border border-[var(--border)] bg-[var(--surface)] transition-colors duration-150 hover:border-[var(--accent)]"
              >
                {/* Clickable Image -> Opens Lightbox */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenLightbox({
                      title: cert.title,
                      issuer: cert.issuer,
                      image: cert.image,
                      imageAlt: cert.imageAlt,
                      credentialUrl: cert.credentialUrl,
                      isPlaceholder: cert.isPlaceholder,
                    });
                  }}
                  aria-label={`Lihat gambar sertifikat ${cert.title}`}
                  className="relative z-10 aspect-[10/7] w-full overflow-hidden border-b border-[var(--border)] bg-[#0A0F1C] text-left focus-visible:outline-offset-[-2px]"
                >
                  <ResilientImage
                    src={cert.image}
                    alt={cert.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-2.5 bottom-2.5 inline-flex h-8 w-8 items-center justify-center border border-[var(--border)] bg-[#0A0F1C]/90 text-[#93A1C0] transition-colors group-hover:border-[#4DA3FF] group-hover:text-[#4DA3FF]"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </button>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between gap-4 p-4 sm:p-5">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--muted)] tabular-nums">
                      <span className="truncate font-medium text-[var(--accent)]">{cert.issuer}</span>
                      <span className="shrink-0">{cert.issueDate}</span>
                    </div>

                    <h3 className="font-display text-base font-bold leading-snug text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                      <a
                        href={cert.credentialUrl || undefined}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="after:absolute after:inset-0"
                      >
                        <span>{cert.title}</span>
                        <ArrowUpRight
                          className="ml-1 inline-block h-3.5 w-3.5 align-text-top opacity-70"
                          aria-hidden="true"
                        />
                      </a>
                    </h3>

                    <p className="line-clamp-3 font-sans text-xs leading-relaxed text-[var(--muted)]">
                      {cert.shortDescription}
                    </p>
                  </div>

                  {/* Footer Controls */}
                  <div className="relative z-10 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
                    <span className="truncate font-mono text-[11px] text-[var(--muted)] tabular-nums">
                      {cert.credentialId}
                    </span>

                    {showReadMore && (
                      <button
                        type="button"
                        aria-label={`Baca selengkapnya tentang ${cert.title}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenDetail(toCertModalPayload(cert));
                        }}
                        className="inline-flex h-9 shrink-0 items-center gap-1.5 border border-[var(--border)] bg-[var(--surface-2)] px-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                      >
                        <BookOpen className="h-3 w-3" aria-hidden="true" />
                        <span>Selengkapnya</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}