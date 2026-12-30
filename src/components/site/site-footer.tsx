import { personalInfo } from '@/config/personal';
import { SmartLink } from './smart-link';

const FOOTER_LINKS = [
  { label: 'LinkedIn', href: personalInfo.socials.linkedin },
  { label: 'GitHub', href: personalInfo.socials.github },
  { label: 'Email', href: `mailto:${personalInfo.email}` },
  { label: 'X', href: personalInfo.socials.x },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto flex flex-row gap-4 pt-12 text-muted-foreground">
      {FOOTER_LINKS.map((link) => (
        <SmartLink key={link.label} href={link.href} className="hover:underline">
          {link.label}
        </SmartLink>
      ))}
    </footer>
  );
}
