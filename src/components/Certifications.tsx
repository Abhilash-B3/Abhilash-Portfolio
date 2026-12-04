import { motion, useReducedMotion } from 'motion/react';
import { Award, ExternalLink } from 'lucide-react';
import { CERTIFICATIONS } from '../data/certifications';
import type { CertificationIssuerKey } from '../data/types';
import { SectionHeading } from './SectionHeading';

const ISSUER_MONOGRAM: Record<CertificationIssuerKey, string> = {
  anthropic: 'A\\',
  nptel: 'NP',
  aws: 'AWS',
  coursera: 'CO',
  ibm: 'IBM',
  zscaler: 'ZS',
  knowvation: 'KL',
};

export function Certifications() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="certifications"
      className="border-b border-[#E2E8F0] bg-white py-14 sm:py-16"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <SectionHeading
          eyebrow="Continuous Learning"
          title="Certifications"
        />

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.article
              key={cert.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.4,
                delay: idx * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              className="group flex h-full flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#F4F6FA] p-6 transition-[border-color,background-color,box-shadow] duration-200 hover:border-[#3B69B0]/55 hover:bg-white hover:shadow-[0_14px_32px_rgba(10,19,36,0.06)]"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div
                    aria-hidden="true"
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white font-mono text-[12px] font-semibold tracking-tight text-[#0A1324] transition-colors duration-200 group-hover:border-[#0A1324] group-hover:bg-[#0A1324] group-hover:text-white"
                  >
                    {ISSUER_MONOGRAM[cert.issuerKey]}
                  </div>
                  <Award
                    aria-hidden="true"
                    className="h-4 w-4 text-[#94A3B8] transition-colors group-hover:text-[#3B69B0]"
                    strokeWidth={1.85}
                  />
                </div>

                <h3 className="mt-5 font-display text-[16px] font-bold leading-snug text-[#0A1324]">
                  {cert.title}
                </h3>
              </div>

              <div className="mt-6 border-t border-[#E2E8F0] pt-4">
                <p className="text-[13.5px] font-semibold leading-snug text-[#1E2F47]">
                  {cert.issuer}
                </p>

                <p className="mt-1.5 text-[12.5px] text-[#5D697A] tabular-nums">
                  {cert.issuedDate
                    ? `Issued ${cert.issuedDate}`
                    : 'Completed Program'}
                </p>

                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View certificate for ${cert.title}`}
                    className="mt-3.5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#3B69B0] whitespace-nowrap transition-colors hover:text-[#0A1324]"
                  >
                    <span>View Certificate</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
