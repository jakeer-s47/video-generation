import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  spring,
  useVideoConfig,
} from "remotion";

const innovations = [
  {
    metric: "<300ms",
    label: "Ultra-Low Latency",
    description: "Real-time conversation flow",
  },
  {
    metric: "30+",
    label: "Languages Supported",
    description: "Global reach & accessibility",
  },
  {
    metric: "24hr",
    label: "Deployment Time",
    description: "Rapid workflow automation",
  },
  {
    metric: "99.9%",
    label: "Uptime SLA",
    description: "Enterprise reliability",
  },
];

export const InnovationScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(ellipse at top, #0f1729 0%, #0a0a0f 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 80,
      }}
    >
      {/* Animated circuit lines background */}
      <svg
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          opacity: 0.1,
        }}
      >
        {[...Array(10)].map((_, i) => (
          <line
            key={i}
            x1={`${i * 10}%`}
            y1="0%"
            x2={`${i * 10 + 20}%`}
            y2="100%"
            stroke="#f97316"
            strokeWidth="1"
            strokeDasharray="10,10"
            strokeDashoffset={-frame * 2 + i * 50}
          />
        ))}
      </svg>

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
        What Makes Us <span style={{ color: "#f97316" }}>Different</span>
      </h2>

      <p
        style={{
          fontSize: 24,
          fontFamily: "system-ui, -apple-system, sans-serif",
          color: "#64748b",
          marginBottom: 60,
          opacity: titleOpacity,
        }}
      >
        Industry-leading performance metrics
      </p>

      {/* Metrics Grid */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 60,
          flexWrap: "wrap",
        }}
      >
        {innovations.map((item, index) => {
          const delay = 20 + index * 25;
          const progress = spring({
            frame: frame - delay,
            fps,
            config: { damping: 15, stiffness: 80 },
          });

          const glowIntensity = 0.5 + Math.sin(frame * 0.08 + index) * 0.3;

          return (
            <div
              key={index}
              style={{
                textAlign: "center",
                opacity: interpolate(frame, [delay, delay + 15], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                transform: `scale(${Math.min(progress, 1)})`,
              }}
            >
              {/* Metric Circle */}
              <div
                style={{
                  width: 180,
                  height: 180,
                  borderRadius: "50%",
                  background:
                    "linear-gradient(145deg, rgba(249, 115, 22, 0.15) 0%, rgba(249, 115, 22, 0.05) 100%)",
                  border: "2px solid rgba(249, 115, 22, 0.4)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 20,
                  boxShadow: `0 0 ${40 * glowIntensity}px rgba(249, 115, 22, ${glowIntensity * 0.3})`,
                }}
              >
                <span
                  style={{
                    fontSize: 48,
                    fontFamily: "system-ui, -apple-system, sans-serif",
                    fontWeight: 800,
                    color: "#f97316",
                    lineHeight: 1,
                  }}
                >
                  {item.metric}
                </span>
              </div>

              <h3
                style={{
                  fontSize: 22,
                  fontFamily: "system-ui, -apple-system, sans-serif",
                  fontWeight: 600,
                  color: "white",
                  margin: 0,
                  marginBottom: 8,
                }}
              >
                {item.label}
              </h3>

              <p
                style={{
                  fontSize: 16,
                  fontFamily: "system-ui, -apple-system, sans-serif",
                  color: "#64748b",
                  margin: 0,
                }}
              >
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
