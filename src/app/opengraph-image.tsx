import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Souq Platform | منصة سوق";
export const size = { width: 1200, height: 630 };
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
          padding: "56px 64px",
          background:
            "radial-gradient(900px 480px at 8% -5%, rgba(62,196,190,0.35), transparent 55%), radial-gradient(700px 420px at 92% 10%, rgba(232,201,106,0.28), transparent 50%), linear-gradient(145deg, #063540 0%, #0a4a58 48%, #14808c 100%)",
          color: "#f3fbf9",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 20,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "linear-gradient(135deg, #1a9aa3, #3ec4be)",
              color: "#063540",
              fontSize: 36,
              fontWeight: 800,
            }}
          >
            س
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 34, fontWeight: 800 }}>منصة سوق</div>
            <div style={{ fontSize: 22, opacity: 0.85 }}>Souq Platform</div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14, maxWidth: 920 }}>
          <div style={{ fontSize: 54, fontWeight: 800, lineHeight: 1.15 }}>
            AI media · Social commerce · Seasonal offers
          </div>
          <div style={{ fontSize: 26, opacity: 0.9, lineHeight: 1.4 }}>
            Multi-store SaaS — Master Admin, isolated merchants, payments, shipping, WhatsApp & Design Studio
          </div>
        </div>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {["استوديو الذكاء الاصطناعي", "واتساب واجتماعي", "عروض موسمية", "مدى · تابي · تمارا"].map((label) => (
            <div
              key={label}
              style={{
                padding: "10px 16px",
                borderRadius: 999,
                background: "rgba(255,255,255,0.12)",
                border: "1px solid rgba(232,201,106,0.35)",
                fontSize: 18,
                fontWeight: 700,
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
