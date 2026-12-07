import { ImageResponse } from "next/og";

export const alt =
  "MyanType — Free Myanmar Unicode Typing Practice & Speed Test";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          backgroundColor: "#262729",
          color: "#e2e0d8",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "14px",
              backgroundColor: "#e2b714",
              color: "#262729",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
              fontWeight: 700,
            }}
          >
            MT
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "34px",
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            <span>myan</span>
            <span style={{ color: "#e2b714" }}>type</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "58px",
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: "-0.03em",
            }}
          >
            Myanmar Unicode Typing Practice &amp; Speed Test
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#9ca0a8",
              lineHeight: 1.4,
            }}
          >
            Built-in Myanmar3 / Pyidaungsu QWERTY keyboard, System IME support,
            live WPM &amp; Syllables Per Minute, proverbs, and guided drills.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: "20px",
            color: "#e2b714",
          }}
        >
          <span>Time &amp; Words</span>
          <span style={{ color: "#73757a" }}>|</span>
          <span>Myanmar Proverbs</span>
          <span style={{ color: "#73757a" }}>|</span>
          <span>8 Guided Drills</span>
          <span style={{ color: "#73757a" }}>|</span>
          <span>5 Themes</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
