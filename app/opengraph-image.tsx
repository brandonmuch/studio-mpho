import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "Studio Mpho. Residential and commercial interior design in Harare, Zimbabwe.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: "64px 72px", background: "#11100f", color: "#ffffff" }}>
        <div style={{ display: "flex", fontSize: 58, fontWeight: 650, letterSpacing: "-0.05em" }}>Studio Mpho</div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: "850px" }}>
          <div style={{ display: "flex", fontSize: 82, fontWeight: 500, lineHeight: 0.98, letterSpacing: "-0.06em" }}>Interiors with depth. Designed to feel distinctly yours.</div>
          <div style={{ display: "flex", marginTop: "26px", color: "#ffffff", fontSize: 26, lineHeight: 1.4 }}>Residential and commercial interior design · Harare, Zimbabwe</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div style={{ width: "48px", height: "4px", backgroundColor: "#80664f" }} />
          <div style={{ display: "flex", fontSize: 14, fontWeight: 600, letterSpacing: "0.16em" }}>STUDIO MPHO</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
