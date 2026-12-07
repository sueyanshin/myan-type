import React from "react";

export const SEO_FAQS = [
  {
    question: "How do I practice Myanmar typing without installing a Myanmar keyboard?",
    answer:
      "MyanType includes a built-in Myanmar3 / Pyidaungsu QWERTY mapper. Leave the input mode set to Myanmar3 QWERTY and type directly on any standard US keyboard while following the highlighted on-screen key guide.",
  },
  {
    question: "Does MyanType work with macOS, Windows, and Linux Myanmar Unicode IMEs?",
    answer:
      "Yes. Switch the header toggle to System IME to type with your operating system's Pyidaungsu, Myanmar3, or Myanmar QWERTY keyboard, with full composition handling and canonical Unicode normalization.",
  },
  {
    question: "What is SPM in a Myanmar typing test?",
    answer:
      "SPM stands for Syllables Per Minute. Because Myanmar script combines consonants, medials, vowels, and tone marks into multi-codepoint syllable clusters, MyanType tracks both standard WPM and Myanmar SPM alongside per-syllable accuracy.",
  },
  {
    question: "How do I type stacked consonants (ပါဌ်ဆင့်) and pre-posed ေ in Myanmar3?",
    answer:
      "Use Shift+F (္) between consonants to stack them (for example, မင်္ဂလာ), and press a (ေ) either before or after the base consonant—MyanType automatically normalizes both visual-order and logical-order input.",
  },
];

export function SeoGuideSection() {
  return (
    <section
      aria-label="Myanmar Unicode Typing Practice Guide"
      className="w-full max-w-4xl mx-auto px-4 sm:px-6 pt-10 pb-16 border-t"
      style={{ borderColor: "var(--mt-border)" }}
    >
      <div className="space-y-8 text-sm leading-relaxed" style={{ color: "var(--mt-sub)" }}>
        <header className="space-y-2">
          <h1
            className="text-xl sm:text-2xl font-semibold tracking-tight"
            style={{ color: "var(--mt-text)" }}
          >
            Free Myanmar Unicode Typing Practice &amp; Speed Test{" "}
            <span className="font-myanmar font-normal text-lg" style={{ color: "var(--mt-main)" }}>
              (မြန်မာစာရိုက် လေ့ကျင့်ခန်း)
            </span>
          </h1>
          <p>
            MyanType is a minimalist, Monkeytype-inspired typing trainer engineered
            specifically for <strong>Myanmar Unicode (Pyidaungsu / Myanmar3)</strong>.
            Practice timed speed tests, everyday Myanmar vocabulary, classic proverbs,
            and structured keyboard drills directly in your browser with zero sign-up.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <article className="space-y-2">
            <h2
              className="text-base font-semibold font-mono"
              style={{ color: "var(--mt-text)" }}
            >
              Built-in Myanmar3 QWERTY &amp; System IME
            </h2>
            <p>
              Whether you already use an OS Myanmar Unicode keyboard or are typing from
              an English QWERTY laptop, MyanType adapts instantly. Visual-order{" "}
              <span className="font-myanmar">ေ</span> keystrokes, stacked{" "}
              <span className="font-myanmar">ပါဌ်ဆင့်</span> clusters, and Unicode NFC
              diacritic ordering are handled seamlessly without breaking glyph shaping.
            </p>
          </article>

          <article className="space-y-2">
            <h2
              className="text-base font-semibold font-mono"
              style={{ color: "var(--mt-text)" }}
            >
              8 Guided Drills, Quotes &amp; Weak-Syllable Review
            </h2>
            <p>
              Master all 33 consonants (<span className="font-myanmar">ဗျည်း ၃၃ လုံး</span>),
              medials (<span className="font-myanmar">ျ ြ ွ ှ</span>), final{" "}
              <span className="font-myanmar">အသတ်</span> rhymes, stacked clusters,
              Shift-layer keys, and Myanmar numerals. After every test, review WPM,
              Syllables Per Minute (SPM), and click <strong>Practice Missed</strong> to
              drill your weakest syllables.
            </p>
          </article>
        </div>

        <div className="space-y-4">
          <h2
            className="text-base font-semibold font-mono"
            style={{ color: "var(--mt-text)" }}
          >
            Frequently Asked Questions
          </h2>
          <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SEO_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="rounded-xl p-4 border"
                style={{
                  backgroundColor: "var(--mt-bg-sub)",
                  borderColor: "var(--mt-border)",
                }}
              >
                <dt
                  className="font-medium mb-1.5"
                  style={{ color: "var(--mt-text)" }}
                >
                  {faq.question}
                </dt>
                <dd className="text-xs leading-relaxed">{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
