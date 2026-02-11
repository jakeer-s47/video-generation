import { AbsoluteFill, Img, staticFile } from "remotion";

// Variant 5: Clean modern with wave pattern
export const BannerVariant5: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #0c0c12 0%, #12121a 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Wave pattern at bottom */}
      <svg
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 200,
        }}
        viewBox="0 0 4000 200"
        preserveAspectRatio="none"
      >
        <path
          d="M0,100 C500,180 1000,20 1500,100 C2000,180 2500,20 3000,100 C3500,180 4000,20 4000,100 L4000,200 L0,200 Z"
          fill="rgba(249, 115, 22, 0.08)"
        />
        <path
          d="M0,120 C500,180 1000,60 1500,120 C2000,180 2500,60 3000,120 C3500,180 4000,60 4000,120 L4000,200 L0,200 Z"
          fill="rgba(249, 115, 22, 0.05)"
        />
      </svg>

      {/* Main content */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 100,
          zIndex: 10,
        }}
      >
        {/* Left: Logo + Name */}
        <div style={{ display: "flex", alignItems: "center", gap: 45 }}>
          <div
            style={{
              borderRadius: 35,
              overflow: "hidden",
              boxShadow: "0 20px 80px rgba(249, 115, 22, 0.4)",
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

          <div>
            <h1
              style={{
                fontSize: 140,
                fontFamily: "system-ui, -apple-system, sans-serif",
                fontWeight: 800,
                color: "white",
                margin: 0,
                letterSpacing: -3,
                lineHeight: 1,
              }}
            >
              <span style={{ color: "#f97316" }}>Zingaro</span>
              <span style={{ fontWeight: 200, color: "#94a3b8" }}> AI</span>
            </h1>
            <div
              style={{
                display: "flex",
                gap: 25,
                marginTop: 20,
              }}
            >
              {["Voice AI", "Automation", "Enterprise"].map((tag, i) => (
                <span
                  key={i}
                  style={{
                    fontSize: 22,
                    fontFamily: "system-ui",
                    color: "#64748b",
                    textTransform: "uppercase",
                    letterSpacing: 3,
                  }}
                >
                  {tag}
                  {i < 2 && (
                    <span style={{ color: "#f97316", margin: "0 25px" }}>•</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Vertical divider */}
        <div
          style={{
            width: 2,
            height: 200,
            background: "linear-gradient(180deg, transparent, rgba(249,115,22,0.4), transparent)",
          }}
        />

        {/* Center: Key stats */}
        <div style={{ display: "flex", gap: 70 }}>
          {[
            { value: "<300", unit: "ms", label: "Latency" },
            { value: "30", unit: "+", label: "Languages" },
            { value: "99.9", unit: "%", label: "Uptime" },
          ].map((stat, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <div style={{ display: "flex", alignItems: "baseline", justifyContent: "center" }}>
                <span
                  style={{
                    fontSize: 64,
                    fontWeight: 800,
                    color: "white",
                    fontFamily: "system-ui",
                  }}
                >
                  {stat.value}
                </span>
                <span
                  style={{
                    fontSize: 36,
                    fontWeight: 600,
                    color: "#f97316",
                    fontFamily: "system-ui",
                  }}
                >
                  {stat.unit}
                </span>
              </div>
              <span
                style={{
                  fontSize: 18,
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

        {/* Vertical divider */}
        <div
          style={{
            width: 2,
            height: 200,
            background: "linear-gradient(180deg, transparent, rgba(249,115,22,0.4), transparent)",
          }}
        />

        {/* Right: CTA */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
          <div
            style={{
              padding: "28px 55px",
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
          <span
            style={{
              fontSize: 18,
              color: "#64748b",
              fontFamily: "system-ui",
            }}
          >
            Visit us today
          </span>
        </div>
      </div>

      {/* Top accent line */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 6,
          background: "linear-gradient(90deg, #f97316, #ea580c)",
        }}
      />
    </AbsoluteFill>
  );
};
