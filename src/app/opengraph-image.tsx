import { ImageResponse } from "next/og";
import { PROFILE } from "@/data/profile";

export const alt = `${PROFILE.name} — ${PROFILE.title}`;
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
          background:
            "radial-gradient(circle at 18% 15%, rgba(99, 102, 241, 0.34), transparent 46%), radial-gradient(circle at 86% 80%, rgba(6, 182, 212, 0.28), transparent 45%), #090a14",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "64px",
                height: "64px",
                borderRadius: "18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "linear-gradient(135deg, #6366f1 0%, #06b6d4 100%)",
                fontSize: "28px",
                fontWeight: 800,
                color: "#ffffff",
              }}
            >
              KS
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "24px", fontWeight: 700 }}>
                {PROFILE.name}
              </span>
              <span style={{ fontSize: "16px", color: "#94a3b8" }}>
                @{PROFILE.handle} · {PROFILE.location}
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 20px",
              borderRadius: "999px",
              border: "1px solid rgba(99, 102, 241, 0.45)",
              background: "rgba(99, 102, 241, 0.14)",
              fontSize: "16px",
              color: "#a5b4fc",
            }}
          >
            <span>{PROFILE.availability}</span>
          </div>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "22px",
              fontWeight: 600,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#22d3ee",
            }}
          >
            {PROFILE.title}
          </div>
          <div
            style={{
              fontSize: "72px",
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              background: "linear-gradient(120deg, #ffffff 30%, #818cf8 72%, #22d3ee 100%)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            {PROFILE.name}
          </div>
          <div
            style={{
              fontSize: "26px",
              color: "#cbd5e1",
              maxWidth: "900px",
              lineHeight: 1.35,
            }}
          >
            Crafting scalable, user-centric web products from pixel to production.
          </div>
        </div>

        {/* Bottom Skills Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255, 255, 255, 0.12)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "#94a3b8",
          }}
        >
          <span>Next.js · React · TypeScript · NestJS · Spring Boot · PostgreSQL</span>
          <span style={{ color: "#22d3ee", fontWeight: 600 }}>{PROFILE.email}</span>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
