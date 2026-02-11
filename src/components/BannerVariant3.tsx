import { AbsoluteFill, Img, staticFile } from "remotion";

// Variant 3: Centered minimal with feature icons below
export const BannerVariant3: React.FC = () => {
  const features = [
    { icon: "🎙️", text: "Voice AI" },
    { icon: "🌍", text: "30+ Languages" },
    { icon: "⚡", text: "<300ms" },
    { icon: "🔒", text: "Enterprise" },
    { icon: "🔌", text: "Easy API" },
  ];

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, #0f0f14 0%, #0a0a0f 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        gap: 50,
      }}
    >
      {/* Subtle grid pattern */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(249, 115, 22, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(249, 115, 22, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Top glow */}
      <div
        style={{
          position: "absolute",
          top: -200,
          width: 1000,
          height: 400,
          background: "radial-gradient(ellipse, rgba(249, 115, 22, 0.15) 0%, transparent 70%)",
        }}
      />

      {/* Main content row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 50,
          zIndex: 10,
        }}
      >
        {/* Logo */}
        <div
          style={{
            borderRadius: 40,
            overflow: "hidden",
            boxShadow: "0 0 100px 40px rgba(249, 115, 22, 0.3)",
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

        {/* Company name */}
        <h1
          style={{
            fontSize: 180,
            fontFamily: "system-ui, -apple-system, sans-serif",
            fontWeight: 800,
            color: "white",
            margin: 0,
            textShadow: "0 0 80px rgba(249, 115, 22, 0.4)",
            letterSpacing: -5,
          }}
        >
          <span style={{ color: "#f97316" }}>Zingaro</span>
          <span style={{ fontWeight: 200, color: "#94a3b8" }}> AI</span>
        </h1>

        {/* Website pill */}
        <div
          style={{
            padding: "25px 50px",
            borderRadius: 100,
            background: "linear-gradient(135deg, #f97316 0%, #ea580c 100%)",
            boxShadow: "0 15px 50px rgba(249, 115, 22, 0.5)",
            marginLeft: 30,
          }}
        >
          <span
            style={{
              fontSize: 36,
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontWeight: 700,
              color: "white",
            }}
          >
            zingaro.ai
          </span>
        </div>
      </div>

      {/* Feature row */}
      <div
        style={{
          display: "flex",
          gap: 50,
          zIndex: 10,
        }}
      >
        {features.map((feature, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 15,
              padding: "20px 35px",
              borderRadius: 100,
              background: "rgba(249, 115, 22, 0.08)",
              border: "1px solid rgba(249, 115, 22, 0.2)",
            }}
          >
            <span style={{ fontSize: 32 }}>{feature.icon}</span>
            <span
              style={{
                fontSize: 26,
                fontFamily: "system-ui",
                fontWeight: 600,
                color: "white",
              }}
            >
              {feature.text}
            </span>
          </div>
        ))}
      </div>

      {/* Bottom accent */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "60%",
          height: 6,
          background: "linear-gradient(90deg, transparent, #f97316, transparent)",
          borderRadius: 3,
        }}
      />
    </AbsoluteFill>
  );
};
