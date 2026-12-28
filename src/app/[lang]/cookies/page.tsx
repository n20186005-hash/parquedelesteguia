import type { Metadata } from "next";
import { getSiteNotices } from "@/i18n/site-notices";
import CookiesClient from "./CookiesClient";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const copy = getSiteNotices(lang);
  return { title: copy.cookiesTitle, description: copy.cookiesDescription };
}

export default async function CookiesPage({ params }: Props) {
  const { lang } = await params;
  return <CookiesClient lang={lang} />;
}
