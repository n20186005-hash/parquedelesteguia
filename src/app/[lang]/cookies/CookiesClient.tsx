"use client";

import Link from "next/link";
import { useState } from "react";
import { getSiteNotices } from "@/i18n/site-notices";

const defaultSelection = [true, false, true, false];

export default function CookiesClient({ lang }: { lang: string }) {
  const copy = getSiteNotices(lang);
  const [selection, setSelection] = useState(defaultSelection);

  const handleToggle = (index: number) => {
    setSelection((prev) => prev.map((selected, i) => i === index ? !selected : selected));
  };

  const handleConfirm = () => {
    alert(copy.cookiesFeedback);
  };

  const handleReset = () => {
    setSelection((prev) => prev.map((selected, index) => index === 0 && selected));
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--color-cream)", padding: "2rem" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto", background: "#fff", padding: "3rem", borderRadius: "2px", boxShadow: "0 2px 16px rgba(0,0,0,0.05)" }}>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "2.5rem", color: "var(--color-deep)", marginBottom: "1rem" }}>
          {copy.cookiesTitle}
        </h1>

        <section style={{ marginBottom: "2rem" }}>
          <p style={{ lineHeight: "1.8", color: "var(--color-earth-soft)", marginBottom: "1.5rem" }}>
            {copy.cookiesIntro}
          </p>
        </section>

        <section style={{ marginBottom: "2rem" }}>
          {copy.cookieCategories.map(([name, description], index) => (
            <div
              key={name}
              style={{
                padding: "1.5rem",
                border: "1px solid rgba(0,0,0,0.1)",
                borderRadius: "2px",
                marginBottom: "1rem",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", color: "var(--color-deep)", margin: 0 }}>
                  {name}
                </h3>
                <label style={{ display: "flex", alignItems: "center", cursor: index === 0 ? "not-allowed" : "pointer" }}>
                  <input
                    type="checkbox"
                    checked={selection[index]}
                    onChange={() => handleToggle(index)}
                    aria-label={name}
                    disabled={index === 0}
                    style={{ marginRight: "0.5rem" }}
                  />
                  <span style={{ fontSize: "0.9rem", color: selection[index] ? "var(--color-teal)" : "var(--color-stone)" }}>
                    {selection[index] ? copy.selected : copy.unselected}
                  </span>
                </label>
              </div>
              <p style={{ fontSize: "0.9rem", lineHeight: "1.6", color: "var(--color-earth-soft)", marginBottom: "0.5rem" }}>
                {description}
              </p>
            </div>
          ))}
        </section>

        <section style={{ marginBottom: "2rem" }}>
          <p style={{ lineHeight: "1.8", color: "var(--color-earth-soft)" }}>
            {copy.cookiesNote}
          </p>
        </section>

        <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", marginTop: "2rem" }}>
          <button
            onClick={handleConfirm}
            style={{
              padding: "0.75rem 2rem",
              background: "var(--color-teal)",
              color: "#fff",
              border: "none",
              borderRadius: "2px",
              cursor: "pointer",
              fontFamily: "var(--font-body)",
              fontSize: "0.9rem",
              fontWeight: 500,
            }}
          >
            {copy.cookiesConfirm}
          </button>
          <button
            onClick={handleReset}
            style={{
              padding: "0.75rem 2rem",
              background: "transparent",
              color: "var(--color-teal)",
              border: "1.5px solid var(--color-teal)",
              borderRadius: "2px",
              cursor: "pointer",
              fontFamily: "var(--font-body)",
              fontSize: "0.9rem",
              fontWeight: 500,
            }}
          >
            {copy.cookiesReset}
          </button>
        </div>

        <div style={{ marginTop: "3rem", paddingTop: "2rem", borderTop: "1px solid rgba(0,0,0,0.1)" }}>
          <Link href={`/${lang}`} style={{ color: "var(--color-teal)", textDecoration: "none" }}>
            ← {copy.home}
          </Link>
        </div>
      </div>
    </div>
  );
}
