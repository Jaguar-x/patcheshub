import Link from "next/link";

export function WhatsAppButton() {
  const whatsappUrl = process.env.NEXT_PUBLIC_WHATSAPP_URL?.trim();

  return (
    <Link
      className="whatsapp-button"
      href={whatsappUrl || "/contact"}
      aria-label={whatsappUrl ? "Chat with PatchesHub on WhatsApp" : "Contact PatchesHub"}
    >
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" aria-hidden="true">
        <path
          d="M20.5 11.7a8.5 8.5 0 0 1-12.7 7.4l-4.3 1.1 1.2-4.1a8.5 8.5 0 1 1 15.8-4.4Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M9 7.4c.3 0 .5.2.6.5l.8 1.8c.1.2 0 .4-.1.6l-.6.7c.6 1.3 1.7 2.4 3.2 3l.7-.8c.2-.2.4-.3.6-.1l1.8.8c.3.1.4.3.4.6-.1 1.2-1 1.9-2 1.9-2.9 0-6.9-3.7-7.1-6.8 0-1.1.7-2.2 1.7-2.2Z"
          fill="currentColor"
        />
      </svg>
    </Link>
  );
}
