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
            "radial-gradient(900px 480px at 8% -5%, rgba(124,200,206,0.28), transparent 55%), radial-gradient(700px 420px at 92% 10%, rgba(197,168,110,0.28), transparent 50%), linear-gradient(145deg, #0B1F35 0%, #112E4D 65%, #1E4466 100%)",
          color: "#ffffff",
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
              background: "#7CC8CE",
              color: "#112E4D",
              fontSize: 38,
              fontWeight: 800,
            }}
          >
            S
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 34, fontWeight: 800 }}>Souq Point</div>
            <div style={{ fontSize: 22, opacity: 0.85, color: "#DEC795" }}>Multi-Store E-Commerce SaaS</div>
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
          {["AI Design Studio", "WhatsApp & Social", "Seasonal Offers", "Mada · Tabby · Tamara"].map((label) => (
            <div
              key={label}
              style={{
                padding: "10px 16px",
                borderRadius: 999,
                background: "rgba(255,255,255,0.12)",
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
