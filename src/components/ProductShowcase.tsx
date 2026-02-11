import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  spring,
  useVideoConfig,
} from "remotion";

const features = [
  {
    icon: "🎙️",
    title: "Voice AI Platform",
    description: "Enterprise-grade conversational AI agents",
  },
  {
    icon: "🤖",
    title: "AI-Powered CRM",
    description: "Intelligent lead management & automation",
  },
  {
    icon: "⚡",
    title: "Workflow Automation",
    description: "Custom business processes in 24 hours",
  },
  {
    icon: "🔌",
    title: "Developer API",
    description: "REST API, SDK, WebRTC & SIP support",
  },
];

export const ProductShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  const titleY = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 80 },
  });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #0a0a0f 0%, #0f1729 100%)",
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
          marginBottom: 60,
          opacity: titleOpacity,
          transform: `translateY(${(1 - titleY) * -30}px)`,
        }}
      >
        Enterprise <span style={{ color: "#f97316" }}>Voice AI</span> Platform
      </h2>

      {/* Features Grid */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 40,
          maxWidth: 1400,
        }}
      >
        {features.map((feature, index) => {
          const delay = 30 + index * 20;
          const cardOpacity = interpolate(frame, [delay, delay + 20], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          const cardScale = spring({
            frame: frame - delay,
            fps,
            config: { damping: 12, stiffness: 100 },
          });
          const cardY = interpolate(frame, [delay, delay + 25], [40, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          return (
            <div
              key={index}
              style={{
                width: 320,
                padding: 40,
                borderRadius: 20,
                background:
                  "linear-gradient(145deg, rgba(249, 115, 22, 0.1) 0%, rgba(15, 23, 41, 0.8) 100%)",
                border: "1px solid rgba(249, 115, 22, 0.2)",
                opacity: cardOpacity,
                transform: `scale(${Math.min(cardScale, 1)}) translateY(${cardY}px)`,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontSize: 60,
                  marginBottom: 20,
                }}
              >
                {feature.icon}
              </div>
              <h3
                style={{
                  fontSize: 28,
                  fontFamily: "system-ui, -apple-system, sans-serif",
                  fontWeight: 600,
                  color: "#f97316",
                  margin: 0,
                  marginBottom: 12,
                }}
              >
                {feature.title}
              </h3>
              <p
                style={{
                  fontSize: 18,
                  fontFamily: "system-ui, -apple-system, sans-serif",
                  fontWeight: 400,
                  color: "#94a3b8",
                  margin: 0,
                  lineHeight: 1.5,
                }}
              >
                {feature.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Animated wave visualization */}
      <div
        style={{
          position: "absolute",
          bottom: 60,
          display: "flex",
          gap: 4,
          alignItems: "center",
        }}
      >
        {[...Array(40)].map((_, i) => (
          <div
            key={i}
            style={{
              width: 4,
              height:
                20 +
                Math.sin(frame * 0.15 + i * 0.3) * 15 +
                Math.sin(frame * 0.1 + i * 0.5) * 10,
              backgroundColor: "#f97316",
              borderRadius: 2,
              opacity: 0.6 + Math.sin(frame * 0.1 + i * 0.2) * 0.4,
            }}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};
