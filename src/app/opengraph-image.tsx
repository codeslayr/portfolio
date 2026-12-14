import { ImageResponse } from "next/og";
import { portfolioData } from "@/data/portfolio";

export const alt = portfolioData.seo.title;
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
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0b1017",
          color: "#f1f5f9",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #222e3f",
            paddingBottom: "28px",
            fontSize: 26,
          }}
        >
          <span style={{ fontWeight: 600 }}>{portfolioData.profile.name}</span>
          <span style={{ color: "#94a3b8" }}>
            {portfolioData.profile.role} · {portfolioData.profile.location}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "24px",
            maxWidth: "980px",
          }}
        >
          <div
            style={{
              fontSize: 60,
              fontWeight: 600,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            {portfolioData.profile.headline}
          </div>
          <div
            style={{
              fontSize: 26,
              color: "#94a3b8",
              lineHeight: 1.45,
            }}
          >
            {portfolioData.profile.supportingCopy}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "28px",
            fontSize: 22,
            color: "#38bdf8",
          }}
        >
          <span>Python · FastAPI · Multi-Hop GraphRAG · Neo4j · Next.js</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
