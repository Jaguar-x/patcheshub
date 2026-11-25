import { pageMetadata } from "@/config/metadata";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { KeychainsPage } from "@/components/sections/keychains-page";
import { keychainMetadata } from "@/lib/keychain-metadata";
import { keychainTypes } from "@/content/keychains";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return keychainTypes.map(({ id }) => ({ slug: id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const type = keychainTypes.find(({ id }) => id === slug);
  if (!type) return {};

  const path = `/keychains/${type.id}` as const;
  return keychainMetadata(path, pageMetadata[path]);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const type = keychainTypes.find(({ id }) => id === slug);
  if (!type) notFound();
  return <KeychainsPage type={type} />;
}
