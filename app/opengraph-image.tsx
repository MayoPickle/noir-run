import { ImageResponse } from "next/og";

export const contentType = "image/png";
export const size = {
  width: 1200,
  height: 630,
};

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
            "radial-gradient(circle at 82% 12%, rgba(157,178,194,0.18), transparent 26%), linear-gradient(180deg, #070707 0%, #050505 100%)",
          color: "#F4EFE6",
          fontFamily:
            'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 28,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: "rgba(244, 239, 230, 0.72)",
          }}
        >
          <span>noir.run</span>
          <span>Integrated product studio</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 116,
              fontWeight: 700,
              lineHeight: 0.9,
              letterSpacing: "-0.06em",
            }}
          >
            One sharp idea.
            <br />
            One finished product.
          </div>
          <div
            style={{
              width: 760,
              fontSize: 34,
              lineHeight: 1.35,
              color: "rgba(244, 239, 230, 0.76)",
            }}
          >
            Scope, design, engineering, AI, deployment, and delivery handled in
            one build loop from start to finish.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            gap: 28,
            fontSize: 24,
            color: "#9DB2C2",
          }}
        >
          <span>Define</span>
          <span>Shape</span>
          <span>Build</span>
          <span>Deliver</span>
        </div>
      </div>
    ),
    size,
  );
}
