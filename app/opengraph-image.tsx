import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "LuxeHair — Premium Human Hair Wigs Nigeria";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "flex-end",
          background: "linear-gradient(135deg, #1C0A2E 0%, #4A1060 50%, #8B1A6B 100%)",
          padding: "60px 70px",
          fontFamily: "sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative circles */}
        <div
          style={{
            position: "absolute",
            top: -60,
            right: -60,
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: "rgba(214, 62, 143, 0.15)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -80,
            right: 200,
            width: 300,
            height: 300,
            borderRadius: "50%",
            background: "rgba(155, 39, 196, 0.2)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 80,
            right: 80,
            width: 200,
            height: 200,
            borderRadius: "50%",
            border: "2px solid rgba(214, 62, 143, 0.3)",
            display: "flex",
          }}
        />

        {/* Stars / sparkle dots */}
        {[
          { top: 60, left: 620, size: 8 },
          { top: 140, left: 900, size: 5 },
          { top: 300, left: 750, size: 6 },
          { top: 200, left: 1050, size: 9 },
          { top: 450, left: 850, size: 5 },
        ].map((dot, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              top: dot.top,
              left: dot.left,
              width: dot.size,
              height: dot.size,
              borderRadius: "50%",
              background: "#D63E8F",
              display: "flex",
              opacity: 0.7,
            }}
          />
        ))}

        {/* Nigeria badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            background: "rgba(255,255,255,0.1)",
            border: "1px solid rgba(255,255,255,0.2)",
            borderRadius: 999,
            padding: "8px 18px",
            marginBottom: 28,
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: "#D63E8F",
              display: "flex",
            }}
          />
          <span
            style={{
              color: "white",
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
            }}
          >
            Nigeria&apos;s #1 Premium Wig Store
          </span>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 4, marginBottom: 24 }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 900,
              color: "white",
              lineHeight: 1.0,
              display: "flex",
            }}
          >
            Wear Your Crown,
          </div>
          <div
            style={{
              fontSize: 72,
              fontWeight: 900,
              lineHeight: 1.0,
              background: "linear-gradient(90deg, #D63E8F, #C084FC)",
              backgroundClip: "text",
              color: "transparent",
              display: "flex",
            }}
          >
            Queen. ✦
          </div>
        </div>

        {/* Sub-text */}
        <div
          style={{
            fontSize: 22,
            color: "rgba(255,255,255,0.75)",
            marginBottom: 40,
            maxWidth: 680,
            lineHeight: 1.5,
            display: "flex",
          }}
        >
          100% Human Hair · HD Lace · Glueless Wigs · Free Delivery over ₦50,000
        </div>

        {/* Logo & CTA row */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "baseline", gap: 0 }}>
            <span
              style={{
                fontSize: 36,
                fontWeight: 900,
                background: "linear-gradient(90deg, #D63E8F, #C084FC)",
                backgroundClip: "text",
                color: "transparent",
                display: "flex",
              }}
            >
              LUXE
            </span>
            <span
              style={{
                fontSize: 36,
                fontWeight: 900,
                color: "white",
                display: "flex",
              }}
            >
              HAIR
            </span>
          </div>

          {/* CTA pill */}
          <div
            style={{
              background: "linear-gradient(135deg, #D63E8F, #9B27C4)",
              borderRadius: 999,
              padding: "14px 32px",
              color: "white",
              fontSize: 18,
              fontWeight: 700,
              display: "flex",
              boxShadow: "0 6px 24px rgba(214,62,143,0.5)",
            }}
          >
            Shop Now →
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
