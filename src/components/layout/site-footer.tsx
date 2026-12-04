import Link from "next/link";
import { site } from "@/config/site";
import { keychainTypes } from "@/content/keychains";
import { ArrowIcon } from "@/components/ui/icons";

const socials = [
  { name: "Instagram", href: process.env.NEXT_PUBLIC_INSTAGRAM_URL, path: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm9 9a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm1.5-5.5h.01" },
  { name: "Facebook", href: process.env.NEXT_PUBLIC_FACEBOOK_URL, path: "M14 21v-8h3l.5-3H14V8c0-1 .5-2 2-2h2V3h-3a4 4 0 0 0-4 4v3H8v3h3v8" },
  { name: "LinkedIn", href: process.env.NEXT_PUBLIC_LINKEDIN_URL, path: "M5 10v9m0-14h.01M10 19v-9m0 4a4 4 0 0 1 8 0v5" },
];

const productLinks = [
  { name: "Patches", href: "/custom-patches" },
  { name: "Pins", href: "/pins" },
  { name: "Coins", href: "/coins" },
  ...keychainTypes.map(({ id, name }) => ({ name, href: `/keychains/${id}` })),
];

export function SiteFooter() {
  return <footer className="site-footer"><div className="page-container">
    <div className="footer-top">
      <div>
        <Link href="/" className="footer-wordmark" aria-label="PatchesHub home">Patches<span>Hub</span><span className="wordmark-period">.</span></Link>
        <p>For the ideas that deserve<br />to become something real.</p>
        <div className="footer-socials">
          {socials.map(({ name, href, path }) => {
            const icon = <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={path} /></svg>;
            return href
              ? <a key={name} href={href} aria-label={name}>{icon}</a>
              : <span key={name} title={name}>{icon}</span>;
          })}
        </div>
      </div>
      <div className="footer-link-group"><p className="eyebrow">What we make</p>{productLinks.map(({ name, href }) => <Link key={href} href={href}>{name}</Link>)}</div>
      <div className="footer-link-group"><p className="eyebrow">Explore</p><Link href="/#process">How it works</Link><Link href="/#questions">FAQs</Link><Link href="/blog">Blog</Link><Link href="/contact">Contact</Link></div>
      <div className="footer-invitation"><p>Got something<br />in mind?</p><Link href="/quote">Let’s talk about it <ArrowIcon /></Link></div>
    </div>
    <div className="footer-bottom"><p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p><nav className="footer-legal" aria-label="Legal"><Link href="/privacy-policy">Privacy Policy</Link><Link href="/terms-and-conditions">Terms and Conditions</Link></nav><a href="#main-content">Back to top ↑</a></div>
    <div className="footer-signoff" aria-hidden="true">MAKE YOUR MARK<span>↗</span></div>
  </div></footer>;
}
