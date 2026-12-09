import { ImageResponse } from "next/og";
import { PROFILE } from "@/data/profile";

export const OG_SIZE = {
  width: 1200,
  height: 630,
};

interface OgCardOptions {
  eyebrow: string;
  headline: string;
  subheadline: string;
  badgeText: string;
  footerLeft: string;
}

export function createSocialPreviewImage({
  eyebrow,
  headline,
  subheadline,
  badgeText,
  footerLeft,
}: OgCardOptions) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 68px",
          background:
            "radial-gradient(circle at 16% 14%, rgba(99, 102, 241, 0.36), transparent 46%), radial-gradient(circle at 86% 82%, rgba(6, 182, 212, 0.30), transparent 46%), radial-gradient(circle at 50% 100%, rgba(192, 132, 252, 0.16), transparent 45%), #090a14",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Brand + Status Pill */}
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
                width: "62px",
                height: "62px",
                borderRadius: "18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background:
                  "linear-gradient(135deg, #6366f1 0%, #06b6d4 100%)",
                fontSize: "27px",
                fontWeight: 800,
                color: "#ffffff",
                boxShadow: "0 10px 30px rgba(99, 102, 241, 0.35)",
              }}
            >
              {PROFILE.monogram}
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
              background: "rgba(99, 102, 241, 0.15)",
              fontSize: "16px",
              fontWeight: 600,
              color: "#c7d2fe",
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "999px",
                background: "#22d3ee",
              }}
            />
            <span>{badgeText}</span>
          </div>
        </div>

        {/* Main Hero Block */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            padding: "28px 34px",
            borderRadius: "24px",
            border: "1px solid rgba(255, 255, 255, 0.12)",
            background: "rgba(17, 19, 36, 0.68)",
          }}
        >
          <div
            style={{
              fontSize: "19px",
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#22d3ee",
            }}
          >
            {eyebrow}
          </div>
          <div
            style={{
              fontSize:
                headline.length > 48
                  ? "44px"
                  : headline.length > 26
                    ? "54px"
                    : "66px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#ffffff",
            }}
          >
            {headline}
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#cbd5e1",
              lineHeight: 1.35,
            }}
          >
            {subheadline}
          </div>
        </div>

        {/* Footer Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255, 255, 255, 0.12)",
            paddingTop: "20px",
            fontSize: "18px",
            color: "#94a3b8",
          }}
        >
          <span>{footerLeft}</span>
          <span style={{ color: "#22d3ee", fontWeight: 600 }}>
            {PROFILE.email}
          </span>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
    },
  );
}
