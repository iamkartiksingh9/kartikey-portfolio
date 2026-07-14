import { ImageResponse } from "next/og";
import { portfolioData } from "@/constants/data";

export const size = {
  width: 1200,
  height: 630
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
          backgroundColor: "#050505",
          backgroundImage:
            "radial-gradient(circle at top left, rgba(112,255,161,0.24), transparent 30%)",
          color: "#f5f7f5",
          padding: "72px",
          fontFamily: "sans-serif"
        }}
      >
        <div
          style={{
            display: "flex",
          gap: "12px",
          alignItems: "center",
          color: "#70ffa1",
          fontSize: 28
        }}
      >
          <span
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "999px",
              backgroundColor: "#70ffa1",
              display: "flex"
            }}
          />
          <span>{portfolioData.site.role}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: 72, lineHeight: 1.05, fontWeight: 700, maxWidth: 860 }}>
            {portfolioData.site.name}
          </div>
          <div style={{ fontSize: 32, color: "rgba(245,247,245,0.76)", maxWidth: 860 }}>
            {portfolioData.site.ogDescription}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 24,
            color: "rgba(245,247,245,0.72)"
          }}
        >
          <span>{portfolioData.site.location}</span>
          <span>{portfolioData.site.url.replace(/^https?:\/\//, "")}</span>
        </div>
      </div>
    ),
    size
  );
}
