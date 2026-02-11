import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  spring,
  useVideoConfig,
} from "remotion";

const stats = [
  { value: "4.8", suffix: "/5", label: "Customer Rating", subtext: "523+ Reviews" },
  { value: "10M", suffix: "+", label: "Conversations", subtext: "Handled Monthly" },
  { value: "500", suffix: "+", label: "Enterprise Clients", subtext: "Across India" },
  { value: "95", suffix: "%", label: "Resolution Rate", subtext: "First Contact" },
];

export const StatsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [0, 25], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #0a0a0f 0%, #0f1729 50%, #0a0a0f 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 80,
      }}
    >
      {/* Animated background dots */}
      {[...Array(30)].map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: `${(i * 3.3) % 100}%`,
            top: `${(i * 7) % 100}%`,
            width: 6,
            height: 6,
            borderRadius: "50%",
            backgroundColor: "#f97316",
            opacity: 0.1 + Math.sin(frame * 0.03 + i) * 0.1,
          }}
        />
      ))}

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
        Trusted by <span style={{ color: "#f97316" }}>Industry Leaders</span>
      </h2>

      <p
        style={{
          fontSize: 26,
          fontFamily: "system-ui, -apple-system, sans-serif",
          color: "#64748b",
          marginBottom: 70,
          opacity: titleOpacity,
        }}
      >
        Powering conversations that matter
      </p>

      {/* Stats Grid */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 80,
          flexWrap: "wrap",
        }}
      >
        {stats.map((stat, index) => {
          const delay = 30 + index * 25;
          const progress = spring({
            frame: frame - delay,
            fps,
            config: { damping: 12, stiffness: 60 },
          });

          const countUp = interpolate(
            frame,
            [delay, delay + 40],
            [0, parseFloat(stat.value.replace(/[^0-9.]/g, ""))],
            {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }
          );

          const displayValue = stat.value.includes("M")
            ? `${countUp.toFixed(0)}M`
            : stat.value.includes(".")
              ? countUp.toFixed(1)
              : Math.floor(countUp).toString();

          const glowIntensity = 0.4 + Math.sin(frame * 0.08 + index) * 0.2;

          return (
            <div
              key={index}
              style={{
                textAlign: "center",
                opacity: interpolate(frame, [delay, delay + 20], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                transform: `scale(${Math.min(progress, 1)})`,
              }}
            >
              {/* Stat Container */}
              <div
                style={{
                  width: 200,
                  height: 200,
                  borderRadius: 20,
                  background:
                    "linear-gradient(145deg, rgba(249, 115, 22, 0.1) 0%, rgba(15, 23, 41, 0.8) 100%)",
                  border: "1px solid rgba(249, 115, 22, 0.3)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 20,
                  boxShadow: `0 0 ${30 * glowIntensity}px rgba(249, 115, 22, ${glowIntensity * 0.3})`,
                }}
              >
                <div style={{ display: "flex", alignItems: "baseline" }}>
                  <span
                    style={{
                      fontSize: 56,
                      fontFamily: "system-ui, -apple-system, sans-serif",
                      fontWeight: 800,
                      color: "#f97316",
                      lineHeight: 1,
                    }}
                  >
                    {displayValue}
                  </span>
                  <span
                    style={{
                      fontSize: 32,
                      fontFamily: "system-ui, -apple-system, sans-serif",
                      fontWeight: 600,
                      color: "#f97316",
                      opacity: 0.8,
                    }}
                  >
                    {stat.suffix}
                  </span>
                </div>
              </div>

              <h3
                style={{
                  fontSize: 22,
                  fontFamily: "system-ui, -apple-system, sans-serif",
                  fontWeight: 600,
                  color: "white",
                  margin: 0,
                  marginBottom: 6,
                }}
              >
                {stat.label}
              </h3>

              <p
                style={{
                  fontSize: 16,
                  fontFamily: "system-ui, -apple-system, sans-serif",
                  color: "#64748b",
                  margin: 0,
                }}
              >
                {stat.subtext}
              </p>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
