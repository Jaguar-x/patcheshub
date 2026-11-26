"use client";

import { keychainTypes } from "@/content/keychains";
import { patchTypes } from "@/content/patch-types";
import { pinTypes } from "@/content/pins";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { BrandLogo } from "@/components/brand/brand-logo";
import { ArrowIcon } from "@/components/ui/icons";
import { QuoteIcon } from "@/components/ui/quote-icon";

type ProductLink = { name: string; href: string };
type ProductCategory = { id: string; name: string } & (
  { href: string; links?: never } | { href?: string; links: readonly ProductLink[] }
);

const productMenu: readonly ProductCategory[] = [
  {
    id: "badge",
    name: "Custom Patches",
    href: "/custom-patches",
    links: patchTypes.map(({ id, name }) => ({ name, href: `/custom-patches/${id}-patch` })),
  },
  {
    id: "pins",
    name: "Custom Pins",
    href: "/pins",
    links: pinTypes
      .filter(({ id }) => id === "hard-enamel" || id === "soft-enamel")
      .map(({ id, title }) => ({ name: title, href: `/pins#pin-${id}` })),
  },
  { id: "coins", name: "Custom Coins", href: "/coins" },
  {
    id: "keychains",
    name: "Custom Keychains",
    links: keychainTypes.map(({ id, name }) => ({ name, href: `/keychains/${id}` })),
  },
];

function ProductMenuLabel({ id, name }: { id: string; name: string }) {
  return (
    <span className="product-menu-label">
      <span className={`product-menu-icon product-menu-icon-${id}`}><QuoteIcon kind={id} /></span>
      {name}
    </span>
  );
}

function DropdownChevron() {
  return (
    <svg className="nav-chevron" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [productsOpen, setProductsOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<string | null>(productMenu[0].id);
  const [mobileOpen, setMobileOpen] = useState(false);
  const productNavigationRef = useRef<HTMLDivElement>(null);
  const mobileRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const productButtonRef = useRef<HTMLButtonElement>(null);

  function handleProductsClick(event: MouseEvent<HTMLButtonElement>) {
    const mouseHover = event.detail > 0 && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    setProductsOpen((open) => mouseHover || !open);
  }

  function renderProductLink({ name, href }: ProductLink) {
    return <Link href={href} aria-current={pathname === href ? "page" : undefined} onClick={closeMenus}>{name}</Link>;
  }

  function closeProducts() {
    setProductsOpen(false);
    setActiveProduct(productMenu[0].id);
  }

  function closeMenus() {
    closeProducts();
    setMobileOpen(false);
  }

  useEffect(() => {
    function closeOutside(event: PointerEvent) {
      if (!productNavigationRef.current?.contains(event.target as Node)) closeProducts();
    }
    function onEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (mobileOpen) menuButtonRef.current?.focus();
      else if (productsOpen) productButtonRef.current?.focus();
      closeMenus();
    }
    function onResize() {
      if (window.innerWidth >= 900) setMobileOpen(false);
      else closeProducts();
    }
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", onEscape);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", onEscape);
      window.removeEventListener("resize", onResize);
    };
  }, [mobileOpen, productsOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    mobileRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    function trapFocus(event: KeyboardEvent) {
      if (event.key !== "Tab") return;
      const items = Array.from(mobileRef.current?.querySelectorAll<HTMLElement>("a[href], button, summary") ?? []).filter((item) => item.getClientRects().length > 0);
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    }
    document.addEventListener("keydown", trapFocus);
    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", trapFocus);
    };
  }, [mobileOpen]);

  return (
    <header
      className="site-header"
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse" && !productNavigationRef.current?.querySelector(":focus-visible")) closeProducts();
      }}
    >
      <div className="page-container header-inner">
        <BrandLogo />
        <nav aria-label="Main navigation" className="desktop-nav">
          <div
            ref={productNavigationRef}
            className="product-navigation"
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node)) closeProducts();
            }}
          >
            <button
              ref={productButtonRef}
              type="button"
              aria-expanded={productsOpen}
              aria-controls={productsOpen ? "product-menu" : undefined}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setProductsOpen(true);
              }}
              onClick={handleProductsClick}
            >Products <DropdownChevron /></button>
            {productsOpen && (
              <div id="product-menu" className="product-menu">
                <ul className="page-container product-menu-grid">
                  {productMenu.map(({ id, name, href, links }) => links ? (
                    <li className="product-menu-group" key={id}>
                      <div
                        className="product-menu-category-row"
                        onPointerEnter={(event) => {
                          if (event.pointerType === "mouse") setActiveProduct(id);
                        }}
                      >
                        {id === "badge" && href && (
                          <Link className="product-menu-category" href={href} aria-current={pathname === href ? "page" : undefined} onClick={closeMenus}>
                            <ProductMenuLabel id={id} name={name} />
                          </Link>
                        )}
                        <button
                          type="button"
                          className="product-menu-category"
                          aria-label={id === "badge" ? `${name} submenu` : undefined}
                          aria-expanded={activeProduct === id}
                          aria-controls={`product-links-${id}`}
                          onClick={() => setActiveProduct(id)}
                        >
                          {id !== "badge" && <ProductMenuLabel id={id} name={name} />}
                          <DropdownChevron />
                        </button>
                      </div>
                      <ul
                        className="product-menu-links"
                        id={`product-links-${id}`}
                        aria-label={name}
                        hidden={activeProduct !== id}
                      >
                        {links.map((link) => <li key={link.href}>{renderProductLink(link)}</li>)}
                        {id !== "badge" && href && <li className="product-menu-overview">{renderProductLink({ href, name: `View all ${name.toLowerCase()}` })}</li>}
                      </ul>
                    </li>
                  ) : (
                    <li className="product-menu-group" key={id}>
                      <Link
                        className="product-menu-category"
                        href={href}
                        aria-current={pathname === href ? "page" : undefined}
                        onPointerEnter={(event) => {
                          if (event.pointerType === "mouse") setActiveProduct(null);
                        }}
                        onFocus={() => setActiveProduct(null)}
                        onClick={closeMenus}
                      >
                        <ProductMenuLabel id={id} name={name} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <Link href="/quote" aria-current={pathname === "/quote" ? "page" : undefined} onClick={closeMenus}>Get a Quote</Link>
          <Link href="/about" aria-current={pathname === "/about" ? "page" : undefined} onClick={closeMenus}>Company</Link>
          <Link href="/contact" aria-current={pathname === "/contact" ? "page" : undefined} onClick={closeMenus}>Contact us</Link>
        </nav>
        <Link className="button button-navy header-cta" href="/quote" onClick={closeMenus}>Let’s make it <ArrowIcon /></Link>
        <button ref={menuButtonRef} className="menu-toggle" type="button" aria-label="Open navigation menu" aria-expanded={mobileOpen} aria-controls="mobile-navigation" onClick={() => { setMobileOpen(true); closeProducts(); }}><span /><span /></button>
      </div>
      {mobileOpen && <div ref={mobileRef} id="mobile-navigation" className="mobile-menu" role="dialog" aria-modal="true" aria-label="Navigation">
        <div className="mobile-menu-top"><span className="eyebrow">Explore PatchesHub</span><button type="button" aria-label="Close navigation menu" onClick={() => { closeMenus(); menuButtonRef.current?.focus(); }}>✕</button></div>
        <nav aria-label="Mobile navigation">
          <details className="mobile-product-menu">
            <summary>Products <DropdownChevron /></summary>
            <div className="mobile-products">
              {productMenu.map(({ id, name, href, links }) => links ? (
                <div className={id === "badge" ? "mobile-product-split" : undefined} key={id}>
                  {id === "badge" && href && (
                    <Link className="mobile-product-link" href={href} aria-current={pathname === href ? "page" : undefined} onClick={closeMenus}>
                      <ProductMenuLabel id={id} name={name} />
                    </Link>
                  )}
                  <details className="mobile-submenu">
                    <summary aria-label={id === "badge" ? `${name} submenu` : undefined}>
                      {id !== "badge" && <ProductMenuLabel id={id} name={name} />}
                      <DropdownChevron />
                    </summary>
                    <ul>
                      {id !== "badge" && href && <li>{renderProductLink({ href, name: `View all ${name.toLowerCase()}` })}</li>}
                      {links.map((link) => <li key={link.href}>{renderProductLink(link)}</li>)}
                    </ul>
                  </details>
                </div>
              ) : (
                <Link key={id} className="mobile-product-link" href={href} aria-current={pathname === href ? "page" : undefined} onClick={closeMenus}>
                  <ProductMenuLabel id={id} name={name} />
                </Link>
              ))}
            </div>
          </details>
          <Link href="/quote" aria-current={pathname === "/quote" ? "page" : undefined} onClick={closeMenus}>Get a Quote <ArrowIcon /></Link>
          <Link href="/about" aria-current={pathname === "/about" ? "page" : undefined} onClick={closeMenus}>Company <ArrowIcon /></Link>
          <Link href="/contact" onClick={closeMenus}>Contact <ArrowIcon /></Link>
        </nav>
        <Link href="/quote" className="button button-red" onClick={closeMenus}>Start your project <ArrowIcon /></Link>
        <p className="mobile-menu-note">Your idea belongs out in the world.</p>
      </div>}
    </header>
  );
}
