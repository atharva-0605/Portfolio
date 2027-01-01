import { ImageResponse } from "next/og";
import { PERSONAL_INFO } from "@/data/portfolio";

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
          padding: "72px",
          background:
            "radial-gradient(circle at 82% 20%, #E0F2FE 0%, #EEF2FF 36%, #F8FAFC 76%)",
          color: "#0F172A",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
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
                borderRadius: "20px",
                background: "linear-gradient(135deg, #4F46E5 0%, #8B5CF6 100%)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#FFFFFF",
                fontSize: "26px",
                fontWeight: 800,
                letterSpacing: "-0.04em",
              }}
            >
              AP
            </div>
            <div
              style={{
                fontSize: "20px",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#4F46E5",
                fontWeight: 600,
              }}
            >
              {PERSONAL_INFO.concept}
            </div>
          </div>
          <div
            style={{
              padding: "10px 20px",
              borderRadius: "999px",
              background: "rgba(255,255,255,0.88)",
              border: "1px solid #E2E8F0",
              fontSize: "18px",
              color: "#475569",
            }}
          >
            {PERSONAL_INFO.location}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "76px",
              fontWeight: 800,
              letterSpacing: "-0.04em",
              lineHeight: 1.04,
              color: "#0F172A",
            }}
          >
            {PERSONAL_INFO.name}
          </div>
          <div
            style={{
              fontSize: "38px",
              fontWeight: 600,
              letterSpacing: "-0.02em",
              color: "#4F46E5",
            }}
          >
            Building Intelligent Software Systems.
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#475569",
              maxWidth: "880px",
              lineHeight: 1.45,
            }}
          >
            Applied AI, cited RAG pipelines, real-time computer vision, and
            full-stack engineering — DocuMind · Datalyze · DriveGuard · SUVIDHA
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #CBD5E1",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#334155",
          }}
        >
          <div>B.Tech. AI &amp; Data Science · CGPA 9.1/10.0</div>
          <div>github.com/atharva-0605</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
