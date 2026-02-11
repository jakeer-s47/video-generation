import { AbsoluteFill, Img, staticFile } from "remotion";

// Variant 4: Bold split design with orange accent panel
export const BannerVariant4: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: "#0a0a0f",
        display: "flex",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Left dark section */}
      <div
        style={{
          flex: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 80px",
          position: "relative",
        }}
      >
        {/* Background dots */}
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${(i * 7) % 80}%`,
              top: `${(i * 13) % 100}%`,
              width: 4,
              height: 4,
              borderRadius: "50%",
              backgroundColor: "#f97316",
              opacity: 0.2,
            }}
          />
        ))}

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
              borderRadius: 40,
              overflow: "hidden",
              boxShadow: "0 0 100px 40px rgba(249, 115, 22, 0.35)",
            }}
          >
            <Img
              src={staticFile("logo.png")}
              style={{
                width: 240,
                height: 240,
                objectFit: "contain",
              }}
            />
          </div>

          {/* Text content */}
          <div style={{ display: "flex", flexDirection: "column", gap: 15 }}>
            <h1
              style={{
                fontSize: 160,
                fontFamily: "system-ui, -apple-system, sans-serif",
                fontWeight: 800,
                color: "white",
                margin: 0,
                textShadow: "0 0 60px rgba(249, 115, 22, 0.3)",
                letterSpacing: -4,
                lineHeight: 1,
              }}
            >
              <span style={{ color: "#f97316" }}>Zingaro</span>
              <span style={{ fontWeight: 200, color: "#cbd5e1" }}> AI</span>
            </h1>
            <p
              style={{
                fontSize: 38,
                fontFamily: "system-ui, -apple-system, sans-serif",
                fontWeight: 500,
                color: "#64748b",
                margin: 0,
                letterSpacing: 3,
              }}
            >
              Enterprise Voice AI Platform
            </p>
          </div>
        </div>
      </div>

      {/* Right orange accent panel */}
      <div
        style={{
          flex: 1,
          background: "linear-gradient(135deg, #f97316 0%, #ea580c 100%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: 60,
          position: "relative",
        }}
      >
        {/* Decorative circles */}
        <div
          style={{
            position: "absolute",
            top: -100,
            right: -100,
            width: 300,
            height: 300,
            borderRadius: "50%",
            background: "rgba(255, 255, 255, 0.1)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -50,
            left: -50,
            width: 200,
            height: 200,
            borderRadius: "50%",
            background: "rgba(255, 255, 255, 0.05)",
          }}
        />

        {/* Stats */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 40,
            zIndex: 10,
            width: "100%",
          }}
        >
          {[
            { value: "<300ms", label: "Latency" },
            { value: "30+", label: "Languages" },
            { value: "24hr", label: "Setup Time" },
          ].map((stat, i) => (
            <div
              key={i}
              style={{
                textAlign: "center",
                padding: "25px 0",
                borderBottom: i < 2 ? "1px solid rgba(255,255,255,0.2)" : "none",
              }}
            >
              <span
                style={{
                  fontSize: 56,
                  fontWeight: 800,
                  color: "white",
                  fontFamily: "system-ui",
                  display: "block",
                }}
              >
                {stat.value}
              </span>
              <span
                style={{
                  fontSize: 22,
                  color: "rgba(255,255,255,0.8)",
                  fontFamily: "system-ui",
                  textTransform: "uppercase",
                  letterSpacing: 3,
                }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Website */}
        <div
          style={{
            marginTop: 40,
            padding: "20px 40px",
            borderRadius: 100,
            background: "rgba(0,0,0,0.2)",
            border: "2px solid rgba(255,255,255,0.3)",
          }}
        >
          <span
            style={{
              fontSize: 32,
              fontFamily: "system-ui",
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
