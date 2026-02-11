import { AbsoluteFill, Img, staticFile } from "remotion";

export const BoothBanner: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #0a0a0f 0%, #1a1510 50%, #0a0a0f 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "80px 120px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background decorative elements */}
      <div
        style={{
          position: "absolute",
          top: -200,
          right: -200,
          width: 800,
          height: 800,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(249, 115, 22, 0.15) 0%, transparent 70%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -300,
          left: -200,
          width: 900,
          height: 900,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(249, 115, 22, 0.1) 0%, transparent 70%)",
        }}
      />

      {/* Animated dots pattern */}
      {[...Array(30)].map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `${(i * 3.5) % 100}%`,
            top: `${(i * 11) % 100}%`,
            width: 6,
            height: 6,
            borderRadius: "50%",
            backgroundColor: "#f97316",
            opacity: 0.15,
          }}
        />
      ))}

      {/* Left Section - Logo and Company Name */}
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

        {/* Company Name and Tagline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 15 }}>
          <h1
            style={{
              fontSize: 140,
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontWeight: 800,
              color: "white",
              margin: 0,
              textShadow: "0 0 60px rgba(249, 115, 22, 0.5)",
              letterSpacing: -3,
            }}
          >
            <span style={{ color: "#f97316" }}>Zingaro</span>{" "}
            <span style={{ fontWeight: 300, color: "#e2e8f0" }}>AI</span>
          </h1>
          <p
            style={{
              fontSize: 36,
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontWeight: 500,
              color: "#94a3b8",
              margin: 0,
              letterSpacing: 4,
              textTransform: "uppercase",
            }}
          >
            India's Leading Conversational AI Platform
          </p>
        </div>
      </div>

      {/* Right Section - Key Features */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 30,
          zIndex: 10,
          alignItems: "flex-end",
        }}
      >
        {/* Feature Pills */}
        <div style={{ display: "flex", gap: 25, flexWrap: "wrap", justifyContent: "flex-end" }}>
          {["Voice AI Agents", "30+ Languages", "<300ms Latency", "Enterprise Ready"].map(
            (feature, i) => (
              <div
                key={i}
                style={{
                  padding: "18px 35px",
                  borderRadius: 50,
                  background: "rgba(249, 115, 22, 0.15)",
                  border: "2px solid rgba(249, 115, 22, 0.4)",
                  backdropFilter: "blur(10px)",
                }}
              >
                <span
                  style={{
                    fontSize: 24,
                    fontFamily: "system-ui, -apple-system, sans-serif",
                    fontWeight: 600,
                    color: "#f97316",
                  }}
                >
                  {feature}
                </span>
              </div>
            )
          )}
        </div>

        {/* CTA */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 30,
            marginTop: 20,
          }}
        >
          <div
            style={{
              padding: "25px 50px",
              borderRadius: 60,
              background: "linear-gradient(135deg, #f97316 0%, #ea580c 100%)",
              boxShadow: "0 10px 50px rgba(249, 115, 22, 0.5)",
            }}
          >
            <span
              style={{
                fontSize: 32,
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

        {/* Stats Row */}
        <div style={{ display: "flex", gap: 50, marginTop: 10 }}>
          {[
            { value: "4.8★", label: "Rating" },
            { value: "500+", label: "Clients" },
            { value: "10M+", label: "Conversations" },
          ].map((stat, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <span
                style={{
                  fontSize: 36,
                  fontWeight: 800,
                  color: "#f97316",
                  fontFamily: "system-ui",
                }}
              >
                {stat.value}
              </span>
              <p
                style={{
                  fontSize: 18,
                  color: "#64748b",
                  margin: 0,
                  marginTop: 5,
                  fontFamily: "system-ui",
                }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom accent line */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 8,
          background: "linear-gradient(90deg, #f97316, #ea580c, #f97316)",
        }}
      />

      {/* Top accent line */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 8,
          background: "linear-gradient(90deg, #f97316, #ea580c, #f97316)",
        }}
      />
    </AbsoluteFill>
  );
};
