import type { Metadata } from "next";
import Link from "next/link";
import { getSiteNotices } from "@/i18n/site-notices";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const copy = getSiteNotices(lang);
  return { title: copy.privacyTitle, description: copy.privacyDescription };
}

export default async function PrivacyPage({ params }: Props) {
  const { lang } = await params;
  const copy = getSiteNotices(lang);
  return (
    <div style={{ minHeight: "100vh", background: "var(--color-cream)", padding: "2rem" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto", background: "#fff", padding: "3rem", borderRadius: "2px", boxShadow: "0 2px 16px rgba(0,0,0,0.05)" }}>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "2.5rem", color: "var(--color-deep)", marginBottom: "2rem" }}>
          {copy.privacyTitle}
        </h1>

        {copy.privacy.map(([heading, text], index) => (
          <section key={heading} style={{ marginBottom: "2rem" }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", color: "var(--color-deep)", marginBottom: "1rem" }}>
              {heading}
            </h2>
            <p style={{ lineHeight: "1.8", color: "var(--color-earth-soft)" }}>{text}</p>
            {index === 2 && (
              <ul style={{ lineHeight: "1.8", color: "var(--color-earth-soft)", paddingLeft: "1.5rem" }}>
                <li><a href="https://policies.google.com/privacy">{copy.googlePrivacy}</a></li>
                <li><a href="https://www.google.com/help/terms_maps/">{copy.googleTerms}</a></li>
              </ul>
            )}
            {index === 3 && <Link href={`/${lang}/cookies`}>{copy.cookiesTitle}</Link>}
          </section>
        ))}

        <div style={{ marginTop: "3rem", paddingTop: "2rem", borderTop: "1px solid rgba(0,0,0,0.1)" }}>
          <Link href={`/${lang}`} style={{ color: "var(--color-teal)", textDecoration: "none" }}>
            ← {copy.home}
          </Link>
        </div>
      </div>
    </div>
  );
}
