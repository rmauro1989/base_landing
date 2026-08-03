import Link from "next/link";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/icons";
import { siteConfig } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <Link href="#" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-sm text-primary-foreground">
            {siteConfig.name.charAt(0)}
          </span>
          <span>{siteConfig.name}</span>
        </Link>

        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} {siteConfig.name}. Todos los derechos reservados.
        </p>

        <div className="flex items-center gap-4">
          <a
            href={siteConfig.social.twitter}
            target="_blank"
            rel="noreferrer"
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Twitter"
          >
            <TwitterIcon className="h-[18px] w-[18px]" />
          </a>
          <a
            href={siteConfig.social.github}
            target="_blank"
            rel="noreferrer"
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label="GitHub"
          >
            <GithubIcon className="h-[18px] w-[18px]" />
          </a>
          <a
            href={siteConfig.social.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label="LinkedIn"
          >
            <LinkedinIcon className="h-[18px] w-[18px]" />
          </a>
        </div>
      </div>
    </footer>
  );
}
