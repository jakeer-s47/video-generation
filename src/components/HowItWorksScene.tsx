import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  spring,
  useVideoConfig,
} from "remotion";

const steps = [
  {
    number: "01",
    title: "Connect",
    description: "Integrate with your existing systems via API or dashboard",
    icon: "🔗",
  },
  {
    number: "02",
    title: "Configure",
    description: "Train AI agents with your business logic & workflows",
    icon: "⚙️",
  },
  {
    number: "03",
    title: "Deploy",
    description: "Go live in 24 hours with enterprise-grade infrastructure",
    icon: "🚀",
  },
  {
    number: "04",
    title: "Scale",
    description: "Handle unlimited concurrent conversations automatically",
    icon: "📈",
  },
];

export const HowItWorksScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 25], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Animated connection line progress
  const lineProgress = interpolate(frame, [80, 280], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(ellipse at bottom, #0f1729 0%, #0a0a0f 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 80,
      }}
    >
      {/* Section Title */}
      <h2
        style={{
          fontSize: 64,
          fontFamily: "system-ui, -apple-system, sans-serif",
          fontWeight: 700,
          color: "white",
          margin: 0,
          marginBottom: 20,
          opacity: titleOpacity,
          textAlign: "center",
        }}
      >
        How It <span style={{ color: "#f97316" }}>Works</span>
      </h2>

      <p
        style={{
          fontSize: 26,
          fontFamily: "system-ui, -apple-system, sans-serif",
          color: "#64748b",
          marginBottom: 80,
          opacity: titleOpacity,
        }}
      >
        Simple setup, powerful results
      </p>

      {/* Steps Container */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 60,
          position: "relative",
        }}
      >
        {/* Connection Line */}
        <div
          style={{
            position: "absolute",
            top: 80,
            left: 140,
            right: 140,
            height: 3,
            background: "rgba(249, 115, 22, 0.2)",
            zIndex: 0,
          }}
        >
          <div
            style={{
              width: `${lineProgress}%`,
              height: "100%",
              background: "linear-gradient(90deg, #f97316, #0891b2)",
              boxShadow: "0 0 10px rgba(249, 115, 22, 0.5)",
            }}
          />
        </div>

        {steps.map((step, index) => {
          const delay = 40 + index * 50;
          const cardOpacity = interpolate(frame, [delay, delay + 25], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const cardScale = spring({
            frame: frame - delay,
            fps,
            config: { damping: 12, stiffness: 80 },
          });
          const cardY = interpolate(frame, [delay, delay + 30], [50, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          const isActive = lineProgress >= (index / (steps.length - 1)) * 100;
          const pulseScale = isActive ? 1 + Math.sin(frame * 0.1) * 0.05 : 1;

          return (
            <div
              key={index}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                width: 220,
                opacity: cardOpacity,
                transform: `scale(${Math.min(cardScale, 1)}) translateY(${cardY}px)`,
                zIndex: 10,
              }}
            >
              {/* Step Circle */}
              <div
                style={{
                  width: 100,
                  height: 100,
                  borderRadius: "50%",
                  background: isActive
                    ? "linear-gradient(135deg, #f97316 0%, #0891b2 100%)"
                    : "rgba(15, 23, 41, 0.8)",
                  border: `3px solid ${isActive ? "#f97316" : "rgba(249, 115, 22, 0.3)"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 25,
                  boxShadow: isActive
                    ? "0 0 30px rgba(249, 115, 22, 0.5)"
                    : "none",
                  transform: `scale(${pulseScale})`,
                }}
              >
                <span style={{ fontSize: 40 }}>{step.icon}</span>
              </div>

              {/* Step Number */}
              <span
                style={{
                  fontSize: 16,
                  fontFamily: "system-ui, -apple-system, sans-serif",
                  fontWeight: 700,
                  color: "#f97316",
                  letterSpacing: 2,
                  marginBottom: 8,
                }}
              >
                STEP {step.number}
              </span>

              {/* Step Title */}
              <h3
                style={{
                  fontSize: 26,
                  fontFamily: "system-ui, -apple-system, sans-serif",
                  fontWeight: 600,
                  color: "white",
                  margin: 0,
                  marginBottom: 10,
                }}
              >
                {step.title}
              </h3>

              {/* Step Description */}
              <p
                style={{
                  fontSize: 15,
                  fontFamily: "system-ui, -apple-system, sans-serif",
                  color: "#64748b",
                  margin: 0,
                  textAlign: "center",
                  lineHeight: 1.5,
                }}
              >
                {step.description}
              </p>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
