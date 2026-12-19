import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#08090A",
          borderRadius: "8px",
          border: "1px solid rgba(52,211,153,0.45)",
          color: "#34D399",
          fontSize: "14px",
          fontWeight: 700,
        }}
      >
        SE
      </div>
    ),
    { ...size }
  );
}
