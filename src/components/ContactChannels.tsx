import { FiPhone, SiInstagram, SiKakaotalk, SiNaver, SiWhatsapp, iconSize } from "@/components/ui/icons";
import { contactDetails } from "@/content/contact";
import type { Dictionary } from "@/i18n/dictionaries";

const icons = { whatsapp: SiWhatsapp, kakao: SiKakaotalk, instagram: SiInstagram, naver: SiNaver, phone: FiPhone };

/** Shows confirmed channels only; renders nothing when none is confirmed. */
export function ContactChannels({ content, vertical = false }: { content: Dictionary["contact"]; vertical?: boolean }) {
  const keys = (Object.keys(icons) as (keyof typeof icons)[]).filter((key) => contactDetails.channels[key]);
  if (!keys.length) return null;
  return (
    <div aria-label={content.channelsLabel} role="group" className={`flex gap-2 ${vertical ? "flex-col" : "flex-wrap"}`}>
      {keys.map((key) => {
        const Icon = icons[key];
        const href = contactDetails.channels[key];
        const label = content.channels[key];
        const className = "flex size-11 shrink-0 items-center justify-center rounded-full border border-line bg-bg text-ink-muted transition-colors hover:border-brand hover:text-brand";
        return (
          <a key={key} href={href} aria-label={label} title={label} className={className}
            target={href.startsWith("https://") ? "_blank" : undefined} rel={href.startsWith("https://") ? "noopener noreferrer" : undefined}>
            <Icon size={iconSize.md} aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
}
