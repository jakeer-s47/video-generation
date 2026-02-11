import { AbsoluteFill, Img, staticFile } from "remotion";

// Variant 2: Left-aligned with large logo and stats on right
export const BannerVariant2: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: "#0a0a0f",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 100px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Orange gradient side accent */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: 15,
          background: "linear-gradient(180deg, #f97316, #ea580c)",
        }}
      />

      {/* Background pattern */}
      <div
        style={{
          position: "absolute",
          right: -100,
          top: "50%",
          transform: "translateY(-50%)",
          width: 800,
          height: 800,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(249, 115, 22, 0.08) 0%, transparent 70%)",
        }}
      />

      {/* Left Section */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 50,
          zIndex: 10,
        }}
      >
        {/* Logo with glow ring */}
        <div style={{ position: "relative" }}>
          <div
            style={{
              position: "absolute",
              inset: -20,
              borderRadius: 50,
              border: "2px solid rgba(249, 115, 22, 0.3)",
            }}
          />
          <div
            style={{
              borderRadius: 35,
              overflow: "hidden",
              boxShadow: "0 0 80px 30px rgba(249, 115, 22, 0.4)",
            }}
          >
            <Img
              src={staticFile("logo.png")}
              style={{
                width: 220,
                height: 220,
                objectFit: "contain",
              }}
            />
          </div>
        </div>

        {/* Company name */}
        <div>
          <h1
            style={{
              fontSize: 150,
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontWeight: 800,
              color: "white",
              margin: 0,
              textShadow: "0 0 60px rgba(249, 115, 22, 0.4)",
              letterSpacing: -3,
              lineHeight: 1.1,
            }}
          >
            <span style={{ color: "#f97316" }}>Zingaro</span>
            <span style={{ fontWeight: 300, color: "#e2e8f0" }}> AI</span>
          </h1>
          <p
            style={{
              fontSize: 32,
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontWeight: 400,
              color: "#64748b",
              margin: 0,
              marginTop: 10,
              letterSpacing: 6,
              textTransform: "uppercase",
            }}
          >
            Enterprise Voice AI Platform
          </p>
        </div>
      </div>

      {/* Right Section - Features & Stats */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 80,
          zIndex: 10,
        }}
      >
        {/* Stats */}
        <div style={{ display: "flex", gap: 60 }}>
          {[
            { value: "<300ms", label: "Latency" },
            { value: "30+", label: "Languages" },
            { value: "24hr", label: "Setup" },
          ].map((stat, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <span
                style={{
                  fontSize: 52,
                  fontWeight: 800,
                  color: "#f97316",
                  fontFamily: "system-ui",
                  display: "block",
                }}
              >
                {stat.value}
              </span>
              <span
                style={{
                  fontSize: 20,
                  color: "#64748b",
                  fontFamily: "system-ui",
                  textTransform: "uppercase",
                  letterSpacing: 2,
                }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          style={{
            padding: "30px 60px",
            borderRadius: 16,
            background: "linear-gradient(135deg, #f97316 0%, #ea580c 100%)",
            boxShadow: "0 20px 60px rgba(249, 115, 22, 0.4)",
          }}
        >
          <span
            style={{
              fontSize: 38,
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontWeight: 700,
              color: "white",
            }}
          >
            zingaro.ai
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
