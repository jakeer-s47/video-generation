import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  spring,
  useVideoConfig,
  Img,
  staticFile,
} from "remotion";

export const IntroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Animations
  const logoScale = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 100 },
  });

  const logoRotateY = interpolate(frame, [0, 60], [0, 360], {
    extrapolateRight: "clamp",
  });

  const titleOpacity = interpolate(frame, [40, 80], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleY = interpolate(frame, [40, 80], [50, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const taglineOpacity = interpolate(frame, [80, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const glowPulse = Math.sin(frame * 0.08) * 0.3 + 0.7;

  // Secondary animations for extended duration
  const subtextOpacity = interpolate(frame, [150, 180], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const floatY = Math.sin(frame * 0.05) * 8;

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
      {/* Animated background particles - orange themed */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          overflow: "hidden",
        }}
      >
        {[...Array(25)].map((_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${(i * 4) % 100}%`,
              top: `${(i * 7) % 100}%`,
              width: 5,
              height: 5,
              borderRadius: "50%",
              backgroundColor: "#f97316",
              opacity: 0.2 + Math.sin(frame * 0.04 + i) * 0.15,
              transform: `translateY(${Math.sin(frame * 0.025 + i * 0.5) * 25}px)`,
            }}
          />
        ))}
      </div>

      {/* Large glowing backdrop */}
      <div
        style={{
          position: "absolute",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(249, 115, 22, ${0.15 * glowPulse}) 0%, transparent 70%)`,
        }}
      />

      {/* Logo */}
      <div
        style={{
          transform: `scale(${logoScale}) translateY(${floatY}px)`,
          marginBottom: 50,
          perspective: 1000,
        }}
      >
        <div
          style={{
            borderRadius: 30,
            overflow: "hidden",
            boxShadow: `0 0 ${80 * glowPulse}px ${30 * glowPulse}px rgba(249, 115, 22, 0.4)`,
            transform: `rotateY(${logoRotateY > 180 ? 360 - logoRotateY : 0}deg)`,
          }}
        >
          <Img
            src={staticFile("logo.png")}
            style={{
              width: 180,
              height: 180,
              objectFit: "contain",
            }}
          />
        </div>
      </div>

      {/* Company Name */}
      <h1
        style={{
          fontSize: 130,
          fontFamily: "system-ui, -apple-system, sans-serif",
          fontWeight: 800,
          color: "white",
          margin: 0,
          opacity: titleOpacity,
          transform: `translateY(${titleY}px)`,
          textShadow: "0 0 60px rgba(249, 115, 22, 0.5)",
          letterSpacing: -3,
        }}
      >
        <span style={{ color: "#f97316" }}>Zingaro</span>{" "}
        <span style={{ fontWeight: 300, color: "#e2e8f0" }}>AI</span>
      </h1>

      {/* Tagline */}
      <p
        style={{
          fontSize: 38,
          fontFamily: "system-ui, -apple-system, sans-serif",
          fontWeight: 400,
          color: "#94a3b8",
          margin: 0,
          marginTop: 25,
          opacity: taglineOpacity,
          letterSpacing: 6,
          textTransform: "uppercase",
        }}
      >
        India's Leading Conversational AI Platform
      </p>

      {/* Accent line */}
      <div
        style={{
          width: interpolate(frame, [120, 160], [0, 500], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          height: 4,
          background: "linear-gradient(90deg, transparent, #f97316, transparent)",
          marginTop: 45,
          borderRadius: 2,
        }}
      />

      {/* Subtext */}
      <p
        style={{
          fontSize: 26,
          fontFamily: "system-ui, -apple-system, sans-serif",
          fontWeight: 500,
          color: "#64748b",
          margin: 0,
          marginTop: 40,
          opacity: subtextOpacity,
          letterSpacing: 1,
        }}
      >
        Voice AI that transforms customer conversations
      </p>
    </AbsoluteFill>
  );
};
