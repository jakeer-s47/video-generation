import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  spring,
  useVideoConfig,
  Img,
  staticFile,
} from "remotion";

export const OutroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoScale = spring({
    frame,
    fps,
    config: { damping: 10, stiffness: 80 },
  });

  const contentOpacity = interpolate(frame, [20, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ctaOpacity = interpolate(frame, [60, 90], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const glowPulse = Math.sin(frame * 0.1) * 0.4 + 0.6;
  const floatY = Math.sin(frame * 0.06) * 6;

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse at center, #1a1510 0%, #0a0a0f 70%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Animated ring background */}
      {[...Array(4)].map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: 300 + i * 150,
            height: 300 + i * 150,
            borderRadius: "50%",
            border: `1px solid rgba(249, 115, 22, ${0.15 - i * 0.03})`,
            transform: `scale(${1 + Math.sin(frame * 0.02 + i) * 0.05})`,
          }}
        />
      ))}

      {/* Logo */}
      <div
        style={{
          transform: `scale(${logoScale}) translateY(${floatY}px)`,
          marginBottom: 35,
        }}
      >
        <div
          style={{
            borderRadius: 25,
            overflow: "hidden",
            boxShadow: `0 0 ${100 * glowPulse}px ${40 * glowPulse}px rgba(249, 115, 22, 0.5)`,
          }}
        >
          <Img
            src={staticFile("logo.png")}
            style={{
              width: 140,
              height: 140,
              objectFit: "contain",
            }}
          />
        </div>
      </div>

      {/* Company Name */}
      <h1
        style={{
          fontSize: 110,
          fontFamily: "system-ui, -apple-system, sans-serif",
          fontWeight: 800,
          color: "white",
          margin: 0,
          opacity: contentOpacity,
          textShadow: "0 0 60px rgba(249, 115, 22, 0.6)",
          letterSpacing: -2,
        }}
      >
        <span style={{ color: "#f97316" }}>Zingaro</span>{" "}
        <span style={{ fontWeight: 300, color: "#e2e8f0" }}>AI</span>
      </h1>

      {/* Tagline */}
      <p
        style={{
          fontSize: 32,
          fontFamily: "system-ui, -apple-system, sans-serif",
          fontWeight: 500,
          color: "#94a3b8",
          margin: 0,
          marginTop: 18,
          opacity: contentOpacity,
          letterSpacing: 3,
        }}
      >
        The Future of Voice AI is Here
      </p>

      {/* CTA */}
      <div
        style={{
          marginTop: 55,
          opacity: ctaOpacity,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 25,
        }}
      >
        <div
          style={{
            padding: "20px 60px",
            borderRadius: 50,
            background: "linear-gradient(135deg, #f97316 0%, #ea580c 100%)",
            boxShadow: `0 10px 50px rgba(249, 115, 22, ${glowPulse * 0.6})`,
          }}
        >
          <span
            style={{
              fontSize: 28,
              fontFamily: "system-ui, -apple-system, sans-serif",
              fontWeight: 600,
              color: "white",
              letterSpacing: 2,
            }}
          >
            zingaro.ai
          </span>
        </div>

        {/* Contact Info */}
        <p
          style={{
            fontSize: 20,
            fontFamily: "system-ui, -apple-system, sans-serif",
            color: "#64748b",
            margin: 0,
          }}
        >
          Mumbai, India • contact@zingaro.ai
        </p>

        {/* Social proof */}
        <div
          style={{
            display: "flex",
            gap: 40,
            marginTop: 15,
            opacity: interpolate(frame, [100, 130], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div style={{ textAlign: "center" }}>
            <span
              style={{
                fontSize: 28,
                fontWeight: 700,
                color: "#f97316",
                fontFamily: "system-ui",
              }}
            >
              4.8★
            </span>
            <p
              style={{
                fontSize: 14,
                color: "#64748b",
                margin: 0,
                marginTop: 4,
              }}
            >
              Rating
            </p>
          </div>
          <div style={{ textAlign: "center" }}>
            <span
              style={{
                fontSize: 28,
                fontWeight: 700,
                color: "#f97316",
                fontFamily: "system-ui",
              }}
            >
              500+
            </span>
            <p
              style={{
                fontSize: 14,
                color: "#64748b",
                margin: 0,
                marginTop: 4,
              }}
            >
              Clients
            </p>
          </div>
          <div style={{ textAlign: "center" }}>
            <span
              style={{
                fontSize: 28,
                fontWeight: 700,
                color: "#f97316",
                fontFamily: "system-ui",
              }}
            >
              30+
            </span>
            <p
              style={{
                fontSize: 14,
                color: "#64748b",
                margin: 0,
                marginTop: 4,
              }}
            >
              Languages
            </p>
          </div>
        </div>
      </div>

      {/* Bottom accent */}
      <div
        style={{
          position: "absolute",
          bottom: 50,
          width: interpolate(frame, [80, 140], [0, 700], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          height: 3,
          background:
            "linear-gradient(90deg, transparent, #f97316, transparent)",
          borderRadius: 2,
        }}
      />
    </AbsoluteFill>
  );
};
