import Link from "@/components/shared/IntentLink"
import { Link2, Mail, Newspaper } from "lucide-react"
import { FaGithub, FaLinkedin } from "react-icons/fa6"
import { SiOrcid, SiBuymeacoffee } from "react-icons/si"
import { socialLinks } from "@/data/social"
import { cn } from "@/lib/utils"

const iconMap: Record<string, React.ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" }>> = {
  github: FaGithub,
  linkedin: FaLinkedin,
  link: Link2,
  mail: Mail,
  orcid: SiOrcid,
  newsletter: Newspaper,
  buymeacoffee: SiBuymeacoffee,
}

interface SocialLinksProps {
  className?: string
  iconSize?: string
  showLabel?: boolean
  footerOnly?: boolean
}

export default function SocialLinks({
  className,
  iconSize = "h-4 w-4",
  showLabel = false,
  footerOnly = false,
}: SocialLinksProps) {
  const links = footerOnly ? socialLinks.filter((s) => s.footer !== false) : socialLinks
  return (
    <div className={cn("flex items-center gap-1 flex-wrap", className)}>
      {links.map((social) => {
        const Icon = iconMap[social.icon] ?? Link2
        return (
          <Link
            key={social.name}
            href={social.url}
            target={social.url.startsWith("http") ? "_blank" : undefined}
            rel={social.url.startsWith("http") ? "noopener noreferrer" : undefined}
            className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 text-muted-foreground hover:text-foreground motion-safe:transition-colors"
            aria-label={social.name}
          >
            <Icon className={iconSize} aria-hidden="true" />
            {showLabel && <span className="text-sm">{social.name}</span>}
          </Link>
        )
      })}
    </div>
  )
}
