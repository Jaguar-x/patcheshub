"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import { QuoteForm } from "@/components/forms/quote-form";
import { quoteSelection } from "@/lib/quote-selection";

export function QuotePopup({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [opened, setOpened] = useState(false);
  const titleId = useId();
  const params = new URLSearchParams(href.split("?")[1]);
  const selection = quoteSelection(params.get("product"), params.get("style"));

  return <>
    <a href={href} className={className} aria-haspopup="dialog" onClick={(event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialog.current?.showModal) return;
      event.preventDefault();
      dialog.current.showModal();
      setOpened(true);
    }}>{children}</a>
    <dialog ref={dialog} className="quote-popup" aria-labelledby={titleId} onClose={() => setOpened(false)}>
      <header className="quote-popup-header">
        <h2 id={titleId}>Get a quote</h2>
        <button type="button" aria-label="Close quote form" onClick={() => dialog.current?.close()}>×</button>
      </header>
      {opened && <QuoteForm {...selection} />}
    </dialog>
  </>;
}
