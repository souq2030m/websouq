import { Facebook, Instagram, Linkedin, MessageCircle, Music2, Youtube } from "lucide-react";
import { socialLinks } from "@/lib/social";

function XIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M18.244 2H21.5l-7.5 8.57L22.5 22h-6.59l-5.16-6.74L5.2 22H1.94l8.03-9.17L1.5 2h6.75l4.66 6.18L18.244 2zm-1.16 18h1.82L7.03 3.94H5.08L17.084 20z" />
    </svg>
  );
}

const items = [
  { href: socialLinks.tiktok, label: "TikTok", icon: Music2 },
  { href: socialLinks.instagram, label: "Instagram", icon: Instagram },
  { href: socialLinks.facebook, label: "Meta / Facebook", icon: Facebook },
  { href: socialLinks.x, label: "X", icon: null },
  { href: socialLinks.linkedin, label: "LinkedIn", icon: Linkedin },
  { href: socialLinks.youtube, label: "YouTube", icon: Youtube },
  { href: socialLinks.whatsapp, label: "WhatsApp", icon: MessageCircle },
] as const;

export function SocialLinks() {
  return (
    <div className="social-row">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <a
            key={item.label}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="social-btn"
            aria-label={item.label}
            title={item.label}
          >
            {Icon ? <Icon size={16} /> : <XIcon size={15} />}
          </a>
        );
      })}
    </div>
  );
}
