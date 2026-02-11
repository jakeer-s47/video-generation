import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { SceneHeader } from "./SceneHeader";

const metrics = [
  { value: "<300ms", label: "Response Time" },
  { value: "30+", label: "Languages" },
  { value: "24hrs", label: "Setup Time" },
  { value: "1000+", label: "Concurrent Calls" },
  { value: "99.9%", label: "Uptime SLA" },
];

export const MetricsScene: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg, #ffffff 0%, #fafafa 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 80,
      }}
    >
      {/* Persistent Header */}
      <SceneHeader />

      {/* Title */}
      <h2
        style={{
          fontSize: 160,
          fontFamily: "'Satoshi', 'Inter', system-ui, sans-serif",
          fontWeight: 800,
          color: "#1a1a2e",
          margin: 0,
          marginBottom: 120,
          marginTop: 80,
          opacity: titleOpacity,
        }}
      >
        Why <span style={{ color: "#ff8c00" }}>Zingaro</span> Voice AI?
      </h2>

      {/* Metrics with divider lines */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 0,
        }}
      >
        {metrics.map((metric, i) => {
          const delay = 25 + i * 25;

          const cardOpacity = interpolate(frame, [delay, delay + 20], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });

          return (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
              }}
            >
              {/* Metric item */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  opacity: cardOpacity,
                  padding: "0 60px",
                }}
              >
                {/* Metric value - large and bold */}
                <span
                  style={{
                    fontSize: 140,
                    fontFamily: "'Satoshi', 'Inter', system-ui, sans-serif",
                    fontWeight: 900,
                    color: "#ff8c00",
                    marginBottom: 20,
                  }}
                >
                  {metric.value}
                </span>

                {/* Label */}
                <span
                  style={{
                    fontSize: 52,
                    fontFamily: "'Satoshi', 'Inter', system-ui, sans-serif",
                    fontWeight: 700,
                    color: "#1a1a2e",
                    textAlign: "center",
                  }}
                >
                  {metric.label}
                </span>
              </div>

              {/* Divider line (not after last item) */}
              {i < metrics.length - 1 && (
                <div
                  style={{
                    width: 4,
                    height: 180,
                    background: "linear-gradient(180deg, transparent, #ff8c00, transparent)",
                    opacity: cardOpacity,
                  }}
                />
              )}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
