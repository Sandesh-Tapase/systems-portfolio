import { ImageResponse } from "next/og";

export const alt = "Systems Engineer — Banking IT & Production Support Portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#08090A",
          padding: "72px",
          color: "#F4F4F5",
          fontFamily: "sans-serif",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "12px",
                border: "1px solid rgba(255,255,255,0.18)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "18px",
                color: "#34D399",
              }}
            >
              SE
            </div>
            <span
              style={{
                fontSize: "16px",
                letterSpacing: "0.2em",
                color: "#A1A1AA",
              }}
            >
              CORE SYSTEMS PORTFOLIO
            </span>
          </div>
          <span
            style={{
              fontSize: "14px",
              color: "#34D399",
              border: "1px solid rgba(52,211,153,0.35)",
              borderRadius: "999px",
              padding: "8px 18px",
            }}
          >
            5+ Years MNC Experience
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 600,
              lineHeight: 1.05,
              letterSpacing: "-0.04em",
            }}
          >
            Keeping mission-critical banking systems calm under pressure.
          </div>
          <div style={{ fontSize: "24px", color: "#A1A1AA" }}>
            Finacle Core Banking Deployment · L1/L2 Production Support · Release Governance
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "16px",
            color: "#71717A",
            borderTop: "1px solid rgba(255,255,255,0.08)",
            paddingTop: "24px",
          }}
        >
          <span>Confidential Profile</span>
          <span>Remote · Contract · Full-Time</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
