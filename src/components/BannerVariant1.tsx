import { AbsoluteFill, Img, staticFile } from "remotion";

// Variant 1: Centered layout with logo above text
export const BannerVariant1: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #0a0a0f 0%, #1a1510 50%, #0a0a0f 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          width: 1200,
          height: 1200,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(249, 115, 22, 0.12) 0%, transparent 60%)",
        }}
      />

      {/* Decorative circles */}
      {[600, 800, 1000].map((size, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: size,
            height: size,
            borderRadius: "50%",
            border: `1px solid rgba(249, 115, 22, ${0.1 - i * 0.02})`,
          }}
        />
      ))}

      {/* Main content */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 60,
          zIndex: 10,
        }}
      >
        {/* Logo */}
        <div
          style={{
            borderRadius: 35,
            overflow: "hidden",
            boxShadow: "0 0 100px 40px rgba(249, 115, 22, 0.35)",
          }}
        >
          <Img
            src={staticFile("logo.png")}
            style={{
              width: 200,
              height: 200,
              objectFit: "contain",
            }}
          />
        </div>

        {/* Text */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <h1
            style={{
              fontSize: 160,
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontWeight: 800,
              color: "white",
              margin: 0,
              textShadow: "0 0 80px rgba(249, 115, 22, 0.5)",
              letterSpacing: -4,
              lineHeight: 1,
            }}
          >
            <span style={{ color: "#f97316" }}>Zingaro</span>{" "}
            <span style={{ fontWeight: 300, color: "#e2e8f0" }}>AI</span>
          </h1>

          <p
            style={{
              fontSize: 42,
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontWeight: 500,
              color: "#94a3b8",
              margin: 0,
              letterSpacing: 8,
              textTransform: "uppercase",
            }}
          >
            Conversational AI Platform
          </p>
        </div>

        {/* Divider */}
        <div
          style={{
            width: 3,
            height: 180,
            background: "linear-gradient(180deg, transparent, #f97316, transparent)",
            marginLeft: 40,
            marginRight: 40,
          }}
        />

        {/* Features */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {["Voice AI Agents", "30+ Languages", "<300ms Latency"].map((feature, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 15,
              }}
            >
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  backgroundColor: "#f97316",
                  boxShadow: "0 0 20px rgba(249, 115, 22, 0.6)",
                }}
              />
              <span
                style={{
                  fontSize: 32,
                  fontFamily: "system-ui, -apple-system, sans-serif",
                  fontWeight: 600,
                  color: "white",
                }}
              >
                {feature}
              </span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          style={{
            padding: "28px 55px",
            borderRadius: 60,
            background: "linear-gradient(135deg, #f97316 0%, #ea580c 100%)",
            boxShadow: "0 15px 60px rgba(249, 115, 22, 0.5)",
            marginLeft: 40,
          }}
        >
          <span
            style={{
              fontSize: 36,
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontWeight: 700,
              color: "white",
              letterSpacing: 1,
            }}
          >
            zingaro.ai
          </span>
        </div>
      </div>

      {/* Bottom accent */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 10,
          background: "linear-gradient(90deg, transparent, #f97316, transparent)",
        }}
      />
    </AbsoluteFill>
  );
};
