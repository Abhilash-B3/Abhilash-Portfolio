import { Github, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface SocialLinksProps {
  variant?: 'default' | 'subtle' | 'dark';
  includeWhatsApp?: boolean;
  includeEmail?: boolean;
}

export function SocialLinks({
  variant = 'default',
  includeWhatsApp = true,
  includeEmail = true,
}: SocialLinksProps) {
  const items = [
    {
      label: 'LinkedIn Profile',
      href: PROFILE.linkedinUrl,
      icon: Linkedin,
      external: true,
    },
    {
      label: 'GitHub Profile',
      href: PROFILE.githubUrl,
      icon: Github,
      external: true,
    },
    ...(includeEmail
      ? [
          {
            label: `Email ${PROFILE.email}`,
            href: `mailto:${PROFILE.email}`,
            icon: Mail,
            external: false,
          },
        ]
      : []),
    ...(includeWhatsApp
      ? [
          {
            label: 'Message on WhatsApp',
            href: PROFILE.whatsappDirectUrl,
            icon: MessageCircle,
            external: true,
          },
        ]
      : []),
  ];

  const baseClass =
    variant === 'dark'
      ? 'border-white/15 bg-white/5 text-slate-200 hover:border-white/35 hover:bg-white/10 hover:text-white'
      : variant === 'subtle'
      ? 'border-[#E3E8EF] bg-white text-[#26364B] hover:border-[#4169A1] hover:text-[#4169A1]'
      : 'border-[#E3E8EF] bg-white text-[#26364B] hover:border-[#101B2D] hover:bg-[#101B2D] hover:text-white';

  return (
    <div className="flex items-center gap-2.5">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.label}
            href={item.href}
            target={item.external ? '_blank' : undefined}
            rel={item.external ? 'noopener noreferrer' : undefined}
            aria-label={item.label}
            title={item.label}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors duration-200 ${baseClass}`}
          >
            <Icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
          </a>
        );
      })}
    </div>
  );
}
