import { ImageResponse } from "next/og";

// Shared preview image (Facebook, LinkedIn, WhatsApp, X, Google Discover)
export const alt = "Rakib Hosain — Full Stack Software Developer (Laravel, React.js, Next.js)";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const STACK = ["Laravel", "PHP", "React.js", "Next.js", "MySQL"];

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          color: "#fff",
          background:
            "radial-gradient(circle at 85% 15%, rgba(99,102,241,0.45), transparent 45%), radial-gradient(circle at 10% 90%, rgba(139,92,246,0.35), transparent 45%), #0a0a12",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 64,
              height: 64,
              borderRadius: 18,
              fontSize: 30,
              fontWeight: 800,
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            }}
          >
            RH
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "rgba(224,231,255,0.7)" }}>
            Portfolio · Dhaka, Bangladesh
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", fontSize: 96, fontWeight: 800, letterSpacing: -3 }}>
            Rakib Hosain
          </div>
          <div style={{ display: "flex", fontSize: 44, fontWeight: 600, color: "#a5b4fc" }}>
            Full Stack Software Developer
          </div>
        </div>

        <div style={{ display: "flex", gap: 14 }}>
          {STACK.map((t) => (
            <div
              key={t}
              style={{
                display: "flex",
                padding: "10px 22px",
                borderRadius: 999,
                fontSize: 26,
                color: "#e0e7ff",
                background: "rgba(99,102,241,0.16)",
                border: "1px solid rgba(129,140,248,0.5)",
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
